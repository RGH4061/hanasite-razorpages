using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Security.Cryptography;
using Microsoft.AspNetCore.Http;

namespace HanaSite.Models.Ir
{
    /// <summary>
    /// One row per uploaded file. The ID is generated on upload and never
    /// chosen by IR staff, so two files with the same name can never be
    /// confused. The public link is always /File/ViewDoc/{Id}.
    /// </summary>
    public class IrFile
    {
        public int Id { get; set; }
        public string OriginalName { get; set; } = "";
        public string ContentType { get; set; } = "application/pdf";
        public long SizeBytes { get; set; }
        public string Sha256 { get; set; } = "";
        public DateTime UploadedAt { get; set; } = DateTime.UtcNow;
    }

    /// <summary>
    /// In-memory stand-in for the Files table in the document storage spec
    /// (21 Sep 2026). On merge, replace with a table whose Id is an identity
    /// column seeded above the highest old-site document ID, so existing
    /// /File/ViewDoc/{id} links keep working and IDs are never reused.
    /// Files are never overwritten: a replacement upload gets a new ID.
    /// </summary>
    public static class IrFileStore
    {
        // Highest document ID on the old site at 14 Dec 2026 (TH Q3/2026 press release).
        // New uploads continue from here. The real table takes this from the import.
        public const int LastOldSiteId = 6158;

        static readonly object Gate = new();
        static readonly List<IrFile> Files = new();
        static int _lastId = LastOldSiteId;

        public static IrFile? Find(int id) => Files.FirstOrDefault(f => f.Id == id);

        /// <summary>Stores an upload and returns its file row with a new ID.
        /// Identical bytes already on file return the existing row instead of a copy;
        /// <paramref name="duplicate"/> tells the form to say so.</summary>
        public static IrFile Add(IFormFile upload, out bool duplicate)
        {
            string hash;
            using (var s = upload.OpenReadStream())
                hash = Convert.ToHexString(SHA256.HashData(s));

            lock (Gate)
            {
                var existing = Files.FirstOrDefault(f => f.Sha256 == hash);
                duplicate = existing != null;
                if (existing != null) return existing;

                var file = new IrFile
                {
                    Id = ++_lastId,
                    OriginalName = Path.GetFileName(upload.FileName),
                    ContentType = string.IsNullOrEmpty(upload.ContentType) ? "application/octet-stream" : upload.ContentType,
                    SizeBytes = upload.Length,
                    Sha256 = hash
                };
                Files.Add(file);
                // On merge: write the bytes to file storage under file.Id here.
                return file;
            }
        }

        /// <summary>Gives a seed attachment an ID as if it had been uploaded.</summary>
        internal static void RegisterSeed(Attachment a)
        {
            if (string.IsNullOrEmpty(a.FileName) || a.FileId.HasValue) return;
            lock (Gate)
            {
                var file = new IrFile { Id = ++_lastId, OriginalName = a.FileName, Sha256 = "seed-" + _lastId };
                Files.Add(file);
                a.FileId = file.Id;
            }
        }

        /// <summary>
        /// Runs on every IR form post. Each row with a new upload gets a file ID;
        /// rows without one keep the ID posted back from the hidden field, so
        /// editing a record never loses or renumbers its files.
        /// Returns a note per row whose upload matched a file already stored.
        /// </summary>
        public static List<string> AttachUploads(List<Attachment> rows)
        {
            var notes = new List<string>();
            foreach (var a in rows)
            {
                if (a.Upload == null || a.Upload.Length == 0)
                {
                    // Restore the stored name from the ID so a tampered hidden field can't rename a file.
                    if (a.FileId is int id && Find(id) is IrFile known) a.FileName = known.OriginalName;
                    else { a.FileId = null; a.FileName = ""; }
                    continue;
                }
                var file = Add(a.Upload, out var duplicate);
                a.FileId = file.Id;
                a.FileName = file.OriginalName;
                a.Meta = MetaFor(file);
                if (duplicate)
                    notes.Add($"\"{a.Upload.FileName}\" is the same file as ID {file.Id} ({file.OriginalName}), so that file is linked instead of a second copy.");
            }
            return notes;
        }

        public static string MetaFor(IrFile f)
        {
            var ext = Path.GetExtension(f.OriginalName).TrimStart('.').ToUpperInvariant();
            if (ext.Length == 0) ext = "FILE";
            var size = f.SizeBytes >= 1024 * 1024
                ? $"{f.SizeBytes / 1024d / 1024d:0.0} MB"
                : $"{Math.Max(1, f.SizeBytes / 1024)} KB";
            return $"{ext} · {size}";
        }
    }
}
