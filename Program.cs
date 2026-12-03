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

// Permanent redirects for retired pages (old address -> page that replaced it).
// RFID merge, 22 Oct 2026: one RFID capability page; tire tags have one page under Markets.
var redirects = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
{
    ["/capabilities/rfid-smart-tags/rfid-tire-tags"] = "/markets/rfid/rfid-tire-tags",
    ["/capabilities/rfid-smart-tags/rfid-inlays"]    = "/markets/rfid/rfid-tags-inlays",
    ["/markets/automotive/rfid-tire-tags"]           = "/markets/rfid/rfid-tire-tags",
    // Power merge, 23 Oct 2026: the two Power Management sub-pages fold into Power Packages;
    // the Power Management hub stays as the market page.
    ["/markets/power-management/igbt-sic-modules"]   = "/capabilities/osat/power-packages#power-modules",
    ["/markets/power-management/power-discrete"]     = "/capabilities/osat/power-packages#power-discretes",
    // Sensor merge, 23 Oct 2026: MEMS & Optical Sensor Packages folds into the MEMS & Sensor
    // Assembly capability page; the Optical & Sensors hub stays as the market page.
    ["/markets/optical-sensors/mems-sensors"]        = "/capabilities/microelectronic-assembly/mems-sensor-assembly",
    // RFID review, 26 Oct 2026: industrial asset-tracking tags fold into RFID Tags & Inlays.
    ["/markets/industrial-iot/rfid-asset-tracking"]  = "/markets/rfid/rfid-tags-inlays#asset-tracking",
    // Flip chip review, 26 Oct 2026: precision flip chip renamed to match its page title.
    ["/capabilities/microelectronic-assembly/flip-chip-micro"] = "/capabilities/microelectronic-assembly/precision-flip-chip",
    // Power review, 26 Oct 2026: industrial power modules fold into the Power Management hub.
    ["/markets/industrial-iot/power-modules"]       = "/markets/power-management#industrial",
    // Sweep, 26 Oct 2026: old-site and retired URLs that still collect links.
    ["/index"]                                      = "/",
    ["/insights/commentary"]                        = "/insights",
    // Contact redesign, 4 Nov 2026: sales inquiries go by email, so the RFQ page is retired.
    ["/contact/rfq"]                                = "/contact#sales",
};
app.Use(async (context, next) =>
{
    var path = context.Request.Path.Value?.TrimEnd('/') ?? "";
    if (redirects.TryGetValue(path, out var target))
    {
        // Any query string goes before the #section, not after it.
        var hash = target.IndexOf('#');
        var location = hash < 0 ? target + context.Request.QueryString
            : target[..hash] + context.Request.QueryString + target[hash..];
        context.Response.Redirect(location, permanent: true);
        return;
    }
    // Insights coming soon (3 Dec 2026): while SiteFlags.InsightsLive is false, article
    // addresses go to the coming-soon page. 302, not 301, so nothing caches it once Insights is on.
    if (!HanaSite.Services.SiteFlags.InsightsLive && HanaSite.Services.SiteFlags.IsInsightsArticle(path))
    {
        context.Response.Redirect(path.StartsWith("/th/", StringComparison.OrdinalIgnoreCase) ? "/th/insights" : "/insights", permanent: false);
        return;
    }
    await next();
});
app.UseStaticFiles();   // serves /wwwroot (css, js, fonts, images, robots.txt, llms.txt)
app.UseRouting();
app.MapRazorPages();

// sitemap.xml lists every public page with its Thai twin, built from the Razor Pages routes
// (Services/Seo.cs keeps noindex pages such as /search and dormant Cheongju out of it).
app.MapGet("/sitemap.xml", (IEnumerable<EndpointDataSource> sources) =>
    Results.Content(HanaSite.Services.Seo.SitemapXml(sources), "application/xml; charset=utf-8"));

app.Run();
