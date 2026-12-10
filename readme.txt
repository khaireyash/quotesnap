=== QuoteSnap ===
Contributors: yashkhaire
Donate link: https://paypal.me/yash2k
Tags: blockquote, quote share, quote image, social share, gutenberg block
Requires at least: 6.0
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.3.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Upgrade WordPress blockquotes into shareable, copyable, and downloadable PNG quote cards with an interactive preview studio. 100% free, zero jQuery.

== Description ==

QuoteSnap transforms ordinary WordPress blockquotes into editorial-grade quote cards that readers can copy, share on social media, or customize and download as branded PNG images in one click.

Crafted by [YashK.Design](https://yashk.design) — 100% free, no upsell nags, and zero bloat.

**Key Features:**

* **Native Gutenberg Block + Auto-Enhance:** Insert a dedicated **QuoteSnap Card** block directly in the Block Editor with live style controls, or automatically upgrade every existing `<blockquote>` across your blog.
* **6 Curated Visual Presets:** Minimal Editorial, Soft Elevated Card, Dark Obsidian, Soft Frost Glass, Creative Studio (dot-grid & offset shadow), and Retro Typewriter (archival ledger paper & monospace ink).
* **Smart Card Width & Alignment:** Keep quote cards crisp and boxy on wide layouts with Compact (540px), Balanced (680px), Wide (840px), or Full (100%) widths and Center/Left alignment.
* **Interactive Quote Card Studio:** Live PNG preview modal with 3 aspect ratios (1:1 Square, 9:16 Story, 16:9 Wide), 7 card themes, Copy Image, and custom website watermark.
* **Zero Bloat:** Pure Vanilla JavaScript (no jQuery, no external clipboard libraries) with conditional asset loading.

== Installation ==

1. Install QuoteSnap directly from the WordPress Plugin Directory, or upload the `quotesnap` folder to `/wp-content/plugins/`.
2. Activate the plugin through the **Plugins** menu in WordPress.
3. Configure presets, card width, accent color, and watermark under **Settings > QuoteSnap**.

== Frequently Asked Questions ==

= Does QuoteSnap slow down my website? =
No. QuoteSnap uses zero jQuery and conditionally loads its lightweight CSS/JS only on pages that contain a QuoteSnap block, shortcode, or blockquote.

= Can I skip QuoteSnap on a specific blockquote? =
Yes. Add the CSS class `no-quotesnap` to any `<blockquote>` element and QuoteSnap will leave it untouched.

= Is there a paid Pro version? =
No. All features—including all 6 presets and the Quote Card PNG Studio—are 100% free.

== Screenshots ==

1. Editorial & Creative Studio quote cards on the frontend.
2. Interactive Quote Card Studio modal with live PNG preview.
3. Clean Admin Settings with Visual Preset Picker and real-time preview.

== Changelog ==

= 1.3.0 =
* Added Native Gutenberg Block (`QuoteSnap Card`) with live editor preview and sidebar controls for preset, width, and alignment.
* Replaced Pro placeholder with YashK.Design maker & support card.
* Prepared full WordPress.org compliance and FAQ documentation.

= 1.2.1 =
* Added Card Width (Compact, Balanced, Wide, Full) and Alignment controls with per-quote shortcode overrides.

= 1.2.0 =
* Added Creative Studio and Retro Typewriter presets with matching PNG Studio renderers and Visual Thumbnail Card Picker.

= 1.1.0 =
* Added Interactive Quote Card Studio modal, theme-safe CSS overrides, editorial typography controls, and hover tooltips.

= 1.0.0 =
* Initial release.
