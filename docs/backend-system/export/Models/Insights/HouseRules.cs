using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;

namespace HanaSite.Models.Insights
{
    /// <summary>
    /// The word lists behind the Hana house-rule checks.
    ///
    /// In-memory seed for the export. On merge, replace with a database table
    /// (one row per term: list key, term, is-pattern flag, added by, added at)
    /// editable at a SuperAdmin-only screen. Other Insights accounts, including
    /// the agency login, never see a list: a failed check names only the words
    /// found in their own text.
    ///
    /// The customer and competitor lists are deliberately empty here because
    /// this repository is public. The real names are entered in the live
    /// database, never in code.
    /// </summary>
    public static class HouseRuleLists
    {
        /// <summary>Hana customers. Never named on the site. Supplied by the commercial team.</summary>
        public static List<string> CustomerNames { get; } = new();

        /// <summary>Competing EMS / OSAT / contract manufacturers. Never named or featured.</summary>
        public static List<string> CompetitorNames { get; } = new();

        /// <summary>Products Hana no longer offers.</summary>
        public static List<string> RemovedProducts { get; } = new() { "LCOS", "HTPS", "microdisplay", "microdisplays", "micro-display", "micro-displays" };

        /// <summary>The Korean operation runs under a different company name and is off the site.</summary>
        public static List<string> KoreaTerms { get; } = new() { "Korea", "Korean", "Cheongju", "Power Master" };

        /// <summary>Terms matched case-sensitively, because the lower-case form is an ordinary word or another abbreviation.</summary>
        public static List<string> KoreaTermsCaseSensitive { get; } = new() { "PMS" };

        /// <summary>
        /// Wording that suggests moving production between plants. Hana's
        /// framing is dual-sourcing from several countries within one company.
        /// </summary>
        public static List<string> PlantMigrationPatterns { get; } = new()
        {
            @"\b(move[sd]?|moving|transfer(s|red|ring)?|switch(es|ed|ing)?|shift(s|ed|ing)?|relocat(e[sd]?|ing))\s+(your\s+|the\s+|their\s+|its\s+|our\s+)?(production|manufacturing|volumes?|lines?|assembly)\b",
            @"\bChina\s*(\+|plus)\s*(1|one)\b"
        };

        /// <summary>
        /// Throughput and capacity figures: cycle times, units per hour or
        /// month, monthly capacity. Equipment makes and models are allowed
        /// (16 Oct 2026); these negotiation figures are not (3 Nov 2026).
        /// Per-year market figures ("vehicles per year") are not matched, so
        /// industry updates can quote market forecasts.
        /// </summary>
        public static List<string> ThroughputPatterns { get; } = new()
        {
            @"\bcycle\s+times?\b",
            @"\bUPH\b",
            @"\bunits\s+per\s+hour\b",
            @"\b(monthly|weekly|daily)\s+(production\s+)?(capacity|output|volume)\b",
            @"\bcapacity\s+(of|per|is|reaches|at)\s+(about\s+|around\s+|~\s*)?\d",
            @"\d[\d,.]*\s*(s|sec|secs|seconds?|ms)\s*(per|/)\s*(shot|unit|part|piece|cycle|die|board|panel)\b",
            @"\d[\d,.]*\s*(k|m|million|thousand)?\s*(pcs|pieces|units|parts|boards|panels|wafers|dies?|modules)\s*(per|/|a|an|each)\s*(hour|hr|minute|min|day|shift|week|month)\b",
            @"\d[\d,.]*\s*(kpcs|mpcs)\b"
        };
    }

    /// <summary>
    /// The Hana house rules from the Insights editor checklist (18 Sep 2026,
    /// section 9). All six block Publish. They scan every public text field:
    /// headline, search title and description, key takeaways, the whole body
    /// (including FAQ and Sources zones), FAQ pairs and image description.
    /// </summary>
    public static class HouseRules
    {
        private static CheckItem C(string label, string ruleText, List<string> found) => new()
        {
            Label = label,
            Detail = found.Count == 0 ? ruleText : "Found: " + string.Join(", ", found.Distinct(StringComparer.OrdinalIgnoreCase)),
            Level = CheckLevel.Block,
            Pass = found.Count == 0
        };

        /// <summary>Everything a reader can see, as plain text.</summary>
        public static string PublicText(Article a) => string.Join(" \n ", new[]
        {
            a.Title, a.MetaTitle, a.MetaDescription, a.Summary, a.HeroAlt ?? "",
            Body.Strip(a.BodyHtml ?? "")
        }.Concat(a.Faq.SelectMany(f => new[] { f.Question, f.Answer })));

        /// <summary>Whole-word, case-insensitive term matches. Returns the text as written.</summary>
        public static List<string> FindTerms(string text, IEnumerable<string> terms, bool caseSensitive = false)
        {
            var opts = caseSensitive ? RegexOptions.None : RegexOptions.IgnoreCase;
            return terms.Where(t => !string.IsNullOrWhiteSpace(t))
                        .SelectMany(t => Regex.Matches(text, @"(?<![\w-])" + Regex.Escape(t.Trim()) + @"(?![\w-])", opts)
                                              .Select(m => m.Value))
                        .ToList();
        }

        public static List<string> FindPatterns(string text, IEnumerable<string> patterns) =>
            patterns.SelectMany(p => Regex.Matches(text, p, RegexOptions.IgnoreCase).Select(m => m.Value.Trim()))
                    .ToList();

        public static CheckGroup Run(Article a)
        {
            var text = PublicText(a);
            var comments = Regex.Matches(a.BodyHtml ?? "", @"<!--(.*?)-->", RegexOptions.Singleline)
                                .Select(m => Regex.IsMatch(m.Groups[1].Value, @"^\s*VERIFY", RegexOptions.IgnoreCase) ? "VERIFY note" : "HTML comment")
                                .ToList();
            var names = FindTerms(text, HouseRuleLists.CustomerNames)
                        .Concat(FindTerms(text, HouseRuleLists.CompetitorNames)).ToList();

            return new CheckGroup
            {
                Key = "house",
                Label = "Hana house rules",
                Items = new()
                {
                    C("Customer and competitor names",
                      HouseRuleLists.CustomerNames.Count == 0 ? "None found · customer list is empty" : "None found",
                      names),
                    C("Throughput and capacity figures", "No cycle times, units per hour or month, or monthly capacity",
                      FindPatterns(text, HouseRuleLists.ThroughputPatterns)),
                    C("Plant-migration wording", "No moving or switching production; frame as dual-sourcing",
                      FindPatterns(text, HouseRuleLists.PlantMigrationPatterns)),
                    C("Removed products", "No LCOS, HTPS or microdisplay",
                      FindTerms(text, HouseRuleLists.RemovedProducts)),
                    C("Korea", "No Korea, Cheongju, Power Master or PMS",
                      FindTerms(text, HouseRuleLists.KoreaTerms)
                          .Concat(FindTerms(text, HouseRuleLists.KoreaTermsCaseSensitive, caseSensitive: true)).ToList()),
                    C("Unresolved notes", "No VERIFY notes or other HTML comments in the body", comments)
                }
            };
        }
    }
}
