# QuoteSnap

Turn WordPress blockquotes into shareable cards readers can copy, share, or download as PNGs.

[Install on WordPress.org](https://wordpress.org/plugins/quotesnap/) · [Live demo](https://yashk.design/quotesnap) · [Report an issue](https://github.com/khaireyash/quotesnap/issues)

![QuoteSnap banner](https://ps.w.org/quotesnap/assets/banner-1544x500.png)

## Features

- A native QuoteSnap Card block, plus optional automatic styling for existing blockquotes.
- Six visual presets with adjustable width and alignment.
- A browser-based PNG Card Studio with square, story, and wide exports, plus an optional site watermark.
- Copy, social sharing, and native sharing where supported. No jQuery dependency.

## Install

In WordPress, go to **Plugins → Add New**, search for **QuoteSnap**, and activate it. Configure the defaults under **Settings → QuoteSnap**. Requires WordPress 6.0+ and PHP 7.4+.

Insert the **QuoteSnap Card** block, or use the shortcode:

```text
[quotesnap author="Your Name" preset="editorial"]Your quote goes here.[/quotesnap]
```

Add the `no-quotesnap` class to a blockquote you want auto-enhance to skip.

## Contribute

Issues and pull requests are welcome. For a bug report, include the WordPress and PHP versions, browser, and steps to reproduce. For a change, test the block editor, frontend card, and PNG export in a local WordPress install before opening a PR.

## License

GPL-2.0-or-later. See [LICENSE](LICENSE). Maintained by [Yash Khaire](https://yashk.design/).

