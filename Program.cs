// =============================================================
//  Program.cs — minimal ASP.NET Core 8 host (Razor Pages)
//  Run with:  dotnet run
// =============================================================

var builder = WebApplication.CreateBuilder(args);
// Thai draft pages: English pages listed in Data/thai-drafts.json also answer at /th/<route>.
HanaSite.Services.ThaiDrafts.Init(builder.Environment.ContentRootPath);
// Plant certificate register (Data/certifications.json) for the plant certification pages.
HanaSite.Services.Certifications.Init(builder.Environment.ContentRootPath);
HanaSite.Services.CareersJobs.Init(builder.Environment.ContentRootPath);
// Permanent (301) redirects from old addresses (Data/redirects.json).
HanaSite.Services.Redirects.Init(builder.Environment.ContentRootPath);
builder.Services.AddRazorPages(o => o.Conventions.Add(new HanaSite.Services.ThaiDraftRoutes()));

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/error");
    app.UseHsts();
}
// Error pages (23 Nov 2026): any error response without a body (missing page, missing file,
// wrong method) shows Pages/Error.cshtml with its status code kept; /th/ addresses get the Thai text.
app.UseStatusCodePagesWithReExecute("/error", "?code={0}");
// Missing files (images, scripts, styles, fonts, video) keep the plain empty response: a browser
// asking for an image has no use for an HTML page. Old-site .html addresses still get the page.
app.Use(async (context, next) =>
{
    var ext = Path.GetExtension(context.Request.Path.Value ?? "");
    if (ext.Length > 0 && !ext.Equals(".html", StringComparison.OrdinalIgnoreCase) && !ext.Equals(".htm", StringComparison.OrdinalIgnoreCase)
        && context.Features.Get<Microsoft.AspNetCore.Diagnostics.IStatusCodePagesFeature>() is { } pages)
        pages.Enabled = false;
    await next();
});

app.UseHttpsRedirection();

// Standard security headers on every response (30 Dec 2026): no MIME-type guessing, the site cannot be
// shown inside another site's frame, and only the site address (not the full page URL) is passed
// to other sites a visitor clicks through to.
app.Use(async (context, next) =>
{
    var headers = context.Response.Headers;
    headers["X-Content-Type-Options"] = "nosniff";
    headers["X-Frame-Options"] = "SAMEORIGIN";
    headers["Referrer-Policy"] = "strict-origin-when-cross-origin";
    await next();
});

// Permanent (301) redirects, 3 Dec 2026. The list (old hanagroup.com addresses and pages retired
// during the rebuild, each with the page that replaced it) is Data/redirects.json, generated from
// the Redirect Map tab of the SEO master workbook. Each redirect goes straight to the final page in
// one step: the list is checked before the trailing-slash rule, so /why-hana/ goes to /about directly.
app.Use(async (context, next) =>
{
    var request = context.Request;
    var raw = request.Path.Value ?? "/";
    var path = HanaSite.Services.Redirects.Trim(raw);
    var target = HanaSite.Services.Redirects.Find(path, request.Query);
    // Old document viewer links, /File/ViewPDF?filename=/Files/<name>.pdf (22 Dec 2026): handled as the address
    // /Files/<name>.pdf itself. A list row for that file wins, then the file if it exists, then the /Files fallback.
    if (target == null && HanaSite.Services.Redirects.OldViewerFile(path, request.Query) is { } oldFile)
        target = HanaSite.Services.Redirects.Find(oldFile, QueryCollection.Empty)
                 ?? (app.Environment.WebRootFileProvider.GetFileInfo(oldFile).Exists
                     ? new PathString(oldFile).ToUriComponent()
                     : HanaSite.Services.Redirects.Fallback(oldFile));
    // Old addresses not on the list (/Files/*.pdf, *.php, /en/...): fallbacks, used only when no
    // file exists at the address, so a real file or page is never redirected (18 Dec 2026).
    if (target == null && HanaSite.Services.Redirects.Fallback(path) is { } fallback
        && !app.Environment.WebRootFileProvider.GetFileInfo(path).Exists)
        target = fallback;
    if (target != null)
    {
        var hash = target.IndexOf('#');
        var targetPath = hash < 0 ? target : target[..hash];
        // The lookup ignores case, so /Contact -> /contact also matches /contact itself.
        // Redirect only when the address asked for differs from the target.
        if (!string.Equals(targetPath, raw, StringComparison.Ordinal))
        {
            // Old query parameters (?id=, ?itemNo=, ?name=) mean nothing on the new site and are
            // dropped; tracking parameters are kept and go before the #section.
            var query = HanaSite.Services.Redirects.TrackingQuery(request.Query);
            context.Response.Redirect(targetPath + query + (hash < 0 ? "" : target[hash..]), permanent: true);
            return;
        }
    }
    // Insights coming soon (3 Dec 2026): while SiteFlags.InsightsLive is false, article
    // addresses go to the coming-soon page. 302, not 301, so nothing caches it once Insights is on.
    if (!HanaSite.Services.SiteFlags.InsightsLive && HanaSite.Services.SiteFlags.IsInsightsArticle(path))
    {
        context.Response.Redirect(path.StartsWith("/th/", StringComparison.OrdinalIgnoreCase) ? "/th/insights" : "/insights", permanent: false);
        return;
    }
    // Trailing slash (Rupert, 20 Aug 2026): /path/ -> /path, query kept. The homepage "/" is left
    // alone. GET and HEAD only, so a form post is never turned into an empty GET. An address that
    // would start with // or /\ is left alone too: as a Location header it would point to another site.
    if (raw.Length > 1 && raw.EndsWith('/') && (HttpMethods.IsGet(request.Method) || HttpMethods.IsHead(request.Method))
        && !(path.Length > 1 && (path[1] == '/' || path[1] == '\\')))
    {
        context.Response.Redirect(new PathString(path).ToUriComponent() + request.QueryString.ToUriComponent(), permanent: true);
        return;
    }
    await next();
});
// Browser caching for /wwwroot files (30 Dec 2026). Before this the files carried no Cache-Control
// header, so a returning visitor's browser asked the server about every file again.
//   - a URL with a ?v= stamp (asp-append-version) changes whenever the file changes: cache for a year
//   - fonts: 30 days. A changed font ships under a new file name.
//   - images and video without a stamp: 7 days. Replace a picture under a NEW file name when the
//     change must show at once (the same rule already used for the homepage video).
//   - everything else (unstamped CSS/JS, PDFs, robots.txt, llms.txt): 1 hour
app.UseStaticFiles(new StaticFileOptions
{
    OnPrepareResponse = ctx =>
    {
        var request = ctx.Context.Request;
        var ext = Path.GetExtension(ctx.File.Name).ToLowerInvariant();
        string cache;
        if (request.Query.ContainsKey("v")) cache = "public, max-age=31536000, immutable";
        else if (ext is ".woff2" or ".woff" or ".ttf") cache = "public, max-age=2592000";
        else if (ext is ".webp" or ".jpg" or ".jpeg" or ".png" or ".svg" or ".gif" or ".avif" or ".ico" or ".mp4" or ".webm")
            cache = "public, max-age=604800";
        else cache = "public, max-age=3600";
        ctx.Context.Response.Headers.CacheControl = cache;
    }
});
app.UseRouting();
app.MapRazorPages();

// sitemap.xml lists every public page with its Thai twin, built from the Razor Pages routes
// (Services/Seo.cs keeps noindex pages such as /search and dormant Cheongju out of it).
app.MapGet("/sitemap.xml", (IEnumerable<EndpointDataSource> sources) =>
    Results.Content(HanaSite.Services.Seo.SitemapXml(sources), "application/xml; charset=utf-8"));

app.Run();
