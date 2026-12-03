// =============================================================
//  Services/SiteFlags.cs — site-wide on/off switches
//
//  InsightsLive (3 Dec 2026, Rupert): Insights launches as a "coming soon" section
//  because no articles are ready. While it is false:
//    - /insights (and /th/insights) shows the coming-soon panel instead of the
//      article cards and filters (Pages/Insights/Index.cshtml)
//    - every /insights/<article> address redirects to /insights with a temporary
//      302 (Program.cs), so no unfinished article can be opened
//    - /insights, /th/insights and the articles carry noindex and are left out of
//      sitemap.xml (Seo.IsNoIndex)
//  The header link and the /sitemap page entry stay and lead to the coming-soon page.
//
//  To switch Insights back on:
//    1. Set InsightsLive to true and restart the server (C# change: hot reload skips it).
//    2. Re-add the Insights line to wwwroot/llms.txt under "## Company":
//       - [Insights](https://www.hanagroup.com/insights): process explainers and industry commentary.
//    3. Check the ARTICLES list in wwwroot/js/insights-hub.js and the <noscript> list in
//       Pages/Insights/Index.cshtml hold only finished articles. Drafts that should stay
//       hidden go in Seo.NoIndex or are deleted.
// =============================================================

namespace HanaSite.Services;

public static class SiteFlags
{
    // static readonly rather than const, so the compiler does not flag the "off" branches as unreachable.
    public static readonly bool InsightsLive = false;

    /// True for /insights, /th/insights and every page below them.
    public static bool IsInsightsPath(string path) =>
        path.Equals("/insights", StringComparison.OrdinalIgnoreCase)
        || path.Equals("/th/insights", StringComparison.OrdinalIgnoreCase)
        || path.StartsWith("/insights/", StringComparison.OrdinalIgnoreCase)
        || path.StartsWith("/th/insights/", StringComparison.OrdinalIgnoreCase);

    /// True for an article address (below /insights), which redirects while Insights is off.
    public static bool IsInsightsArticle(string path) =>
        path.StartsWith("/insights/", StringComparison.OrdinalIgnoreCase)
        || path.StartsWith("/th/insights/", StringComparison.OrdinalIgnoreCase);
}
