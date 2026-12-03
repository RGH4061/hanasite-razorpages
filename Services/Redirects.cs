// =============================================================
//  Services/Redirects.cs — permanent (301) redirects
//
//  Reads Data/redirects.json: old hanagroup.com addresses and pages retired during
//  the rebuild, each with the page that replaced it. The list is generated from the
//  Redirect Map tab of Hana's SEO master workbook; the file can also be edited by hand.
//  It is re-read when it changes, so an edit works on the next request without a restart.
//
//  Matching: the path ignores case and a trailing slash. An entry whose "from" carries a
//  query (/Career/Plant?name=bkk) also needs each of those query values (case ignored);
//  those entries are tried before a plain-path entry. Program.cs does the redirecting.
// =============================================================
using System.Text.Json;
using Microsoft.AspNetCore.WebUtilities;

namespace HanaSite.Services;

public static class Redirects
{
    sealed record Entry(string From, string To);
    sealed record FileData(List<Entry>? Redirects);
    sealed record QueryRule(Dictionary<string, string> Query, string To);
    sealed record Table(Dictionary<string, string> ByPath, Dictionary<string, List<QueryRule>> ByQuery);

    static readonly JsonSerializerOptions Options = new()
    {
        PropertyNameCaseInsensitive = true,
        ReadCommentHandling = JsonCommentHandling.Skip,
        AllowTrailingCommas = true,
    };

    /// Tracking parameters carried over to the new address; every other old query parameter is dropped.
    static readonly string[] Tracking = { "gclid", "fbclid", "msclkid" };

    static string _file = "";
    static DateTime _stamp;
    static Table _table = Empty();
    static readonly object Gate = new();

    static Table Empty() => new(new(StringComparer.OrdinalIgnoreCase), new(StringComparer.OrdinalIgnoreCase));

    public static void Init(string contentRoot)
    {
        _file = Path.Combine(contentRoot, "Data", "redirects.json");
        Current();
    }

    static Table Current()
    {
        lock (Gate)
        {
            var stamp = File.Exists(_file) ? File.GetLastWriteTimeUtc(_file) : DateTime.MinValue;
            if (stamp == _stamp) return _table;
            _stamp = stamp;
            _table = Empty();
            if (stamp == DateTime.MinValue) return _table;
            var data = JsonSerializer.Deserialize<FileData>(File.ReadAllText(_file), Options);
            foreach (var e in data?.Redirects ?? new())
            {
                if (string.IsNullOrWhiteSpace(e.From) || string.IsNullOrWhiteSpace(e.To)) continue;
                var q = e.From.IndexOf('?');
                var path = Trim(q < 0 ? e.From : e.From[..q]);
                if (q < 0)
                {
                    _table.ByPath[path] = e.To;
                    continue;
                }
                var query = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
                foreach (var (k, v) in QueryHelpers.ParseQuery(e.From[q..])) query[k] = v.ToString();
                if (!_table.ByQuery.TryGetValue(path, out var rules)) _table.ByQuery[path] = rules = new();
                rules.Add(new(query, e.To));
            }
            return _table;
        }
    }

    /// The path without a trailing slash ("/" stays "/").
    public static string Trim(string path)
    {
        var t = path.TrimEnd('/');
        return t.Length == 0 ? "/" : t;
    }

    /// The new address for a request, or null when the path is not on the list.
    public static string? Find(string path, IQueryCollection query)
    {
        var t = Current();
        var key = Trim(path);
        if (t.ByQuery.TryGetValue(key, out var rules))
            foreach (var r in rules)
                if (r.Query.All(kv => query.TryGetValue(kv.Key, out var v)
                                      && string.Equals(v.ToString(), kv.Value, StringComparison.OrdinalIgnoreCase)))
                    return r.To;
        return t.ByPath.TryGetValue(key, out var to) ? to : null;
    }

    /// The tracking parameters of a request (utm_*, gclid, fbclid, msclkid) as "?a=b", or "".
    public static string TrackingQuery(IQueryCollection query)
    {
        var keep = query.Where(kv => kv.Key.StartsWith("utm_", StringComparison.OrdinalIgnoreCase)
                                     || Tracking.Contains(kv.Key, StringComparer.OrdinalIgnoreCase)).ToList();
        return keep.Count == 0 ? "" : QueryString.Create(keep).ToUriComponent();
    }
}
