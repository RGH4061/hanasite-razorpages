using System.Text;
using System.Text.RegularExpressions;

namespace HanaSite.Services;

/// <summary>
/// Image loading hints, applied by _Layout.cshtml to the rendered page body (30 Dec 2026).
///
/// A browser downloads every &lt;img&gt; on a page as soon as it reads the tag unless the tag says
/// loading="lazy". Before this pass two thirds of the site's images were fetched on arrival
/// although they sit below the first screen, where they compete with the hero image and the fonts.
///
/// The rule:
///   - the first two images in the page body load at once, as before. A measurement of every
///     page at 1440px and 375px wide found the first screen never needs more than that, apart
///     from rows of small logos and thumbnails.
///   - the first image is never lazy, even where a page marked it so: it is usually the
///     largest thing on the first screen, and a lazy image there starts downloading late.
///   - every later image without its own loading attribute gets loading="lazy".
///   - every image gets decoding="async", so decoding a large photo does not hold up text.
///
/// A page overrides the rule for one image by writing loading="eager" or loading="lazy" on it.
/// Inline scripts are skipped, so image tags built inside JavaScript strings are left alone.
/// </summary>
public static class Images
{
    const int EagerCount = 2;

    static readonly Regex ScriptBlock = new(@"<script\b[^>]*>.*?</script>", RegexOptions.IgnoreCase | RegexOptions.Singleline | RegexOptions.Compiled);
    static readonly Regex ImgTag = new(@"<img\b[^>]*>", RegexOptions.IgnoreCase | RegexOptions.Compiled);
    static readonly Regex LoadingAttr = new(@"\sloading\s*=\s*(""[^""]*""|'[^']*'|[^\s>]+)", RegexOptions.IgnoreCase | RegexOptions.Compiled);
    static readonly Regex DecodingAttr = new(@"\sdecoding\s*=", RegexOptions.IgnoreCase | RegexOptions.Compiled);

    public static string Hints(string html)
    {
        if (string.IsNullOrEmpty(html) || html.IndexOf("<img", StringComparison.OrdinalIgnoreCase) < 0) return html;
        var index = 0;
        var result = new StringBuilder(html.Length + 1024);
        var position = 0;
        foreach (Match script in ScriptBlock.Matches(html))
        {
            result.Append(Apply(html[position..script.Index], ref index));
            result.Append(script.Value);
            position = script.Index + script.Length;
        }
        result.Append(Apply(html[position..], ref index));
        return result.ToString();
    }

    static string Apply(string html, ref int index)
    {
        var i = index;
        var output = ImgTag.Replace(html, match =>
        {
            var tag = match.Value;
            var position = i++;
            var loading = LoadingAttr.Match(tag);
            if (position == 0 && loading.Success && loading.Value.Contains("lazy", StringComparison.OrdinalIgnoreCase))
            {
                tag = tag.Remove(loading.Index, loading.Length);
                loading = Match.Empty;
            }
            var add = "";
            if (position >= EagerCount && !loading.Success) add += " loading=\"lazy\"";
            if (!DecodingAttr.IsMatch(tag)) add += " decoding=\"async\"";
            if (add.Length == 0) return tag;
            var end = tag.EndsWith("/>", StringComparison.Ordinal) ? tag.Length - 2 : tag.Length - 1;
            return tag[..end].TrimEnd() + add + (tag.EndsWith("/>", StringComparison.Ordinal) ? " />" : ">");
        });
        index = i;
        return output;
    }
}
