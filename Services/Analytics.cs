// =============================================================
//  Services/Analytics.cs — Google Tag Manager container (3 Dec 2026)
//
//  _Layout.cshtml calls Analytics.GtmIdFor() once per request and renders
//  the GTM snippet (head script + body noscript) when it returns an ID.
//
//  The container is the one the old www.hanagroup.com loads (GTM-W64VWS6N),
//  so Google Analytics history carries on after the switch. A container is
//  not tied to a domain; its tags and triggers are managed in GTM, not here.
//
//  The snippet loads only on the live hosts, so localhost, the HTML preview
//  on GitHub Pages and staging.hanagroup.com send no visits to the live
//  reports. Both values can be overridden in configuration (appsettings.json
//  or environment variables, e.g. Analytics__Hosts__0=staging.hanagroup.com):
//    Analytics:GtmContainerId   GTM-XXXXXXX; an empty value turns GTM off
//    Analytics:Hosts            extra host names that load it, on top of the two
//                               live hosts below; "*" = any host
//  If the server sits behind a proxy that rewrites the Host header, the live
//  site will not match: set Analytics:Hosts to "*" there.
// =============================================================

using System.Text.RegularExpressions;

namespace HanaSite.Services;

public static class Analytics
{
    public const string DefaultGtmContainerId = "GTM-W64VWS6N";
    static readonly string[] DefaultHosts = { "www.hanagroup.com", "hanagroup.com" };

    /// <summary>The GTM container ID to render on this request, or null when GTM should not load.</summary>
    public static string? GtmIdFor(HttpContext context, IConfiguration config)
    {
        var id = (config["Analytics:GtmContainerId"] ?? DefaultGtmContainerId).Trim();
        // The ID is written into a script, so only a well-formed container ID is accepted.
        if (!Regex.IsMatch(id, "^GTM-[A-Z0-9]+$")) return null;

        // Configured hosts are added to the live hosts, never in place of them.
        var section = config.GetSection("Analytics:Hosts");
        var extra = section.GetChildren().Select(c => c.Value ?? "").Where(v => v.Trim().Length > 0).ToArray();
        if (extra.Length == 0 && !string.IsNullOrWhiteSpace(section.Value))
            extra = section.Value.Split(',', StringSplitOptions.TrimEntries | StringSplitOptions.RemoveEmptyEntries);
        var hosts = DefaultHosts.Concat(extra);

        var host = context.Request.Host.Host;
        return hosts.Any(h => h.Trim() == "*" || string.Equals(h.Trim(), host, StringComparison.OrdinalIgnoreCase))
            ? id : null;
    }
}
