# webApps

[Open the app directory](https://peterkuo.github.io/webApps/)

Search 17 browser tools for iPhone, iPad, Android phones and tablets, and desktop browsers. Tap a row to open its public GitHub Pages site. The directory and all destination links work independently of the developer’s computer.

- Search by name or URL. Choose your language in the header or follow a link such as [繁體中文](https://peterkuo.github.io/webApps/?lang=zh-TW). Automatic mode follows the primary browser language and falls back to English.
- **Check versions** reads published files without installing any app. The initial labels are a dated snapshot. A leading # identifies content on sites without version numbers. An em dash indicates a failed check. A previously cached app on your device may have an older version.
- Use **? → Check for updates and install** to update this directory. Cached copies stay on the installed release until you request an update. If a search is active, the new version takes effect the next time you open the app. Clearing site data may load a newer release.
- On iPhone or iPad, open in Safari and choose Share → Add to Home Screen. On Android phones and tablets, use Chrome → ⋮ → Install or Add to Home screen. Launch once online to cache the directory.
- Use **Ctrl+S**, **⌘S** or **? → Download offline HTML** to keep a standalone copy before updating. Search and browse it offline in a browser with JavaScript enabled. Download a new file to get a newer release. Opening linked sites and checking versions require connectivity.

Only language preferences are saved by the directory. Searches stay on the device. There are no analytics scripts. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) logs IP addresses for security. Linked sites have their own privacy practices.

## Development

Use Node.js 22.15+ or 24+ and Git from the project root.

```sh
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs 4173
```

Open the preview on port 4173. Only regenerate icons after changing their design. After release authorization, use `node tools/publish.mjs` from clean main with the verified origin. Check the GitHub Pages deployment separately.

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Rights](docs/RIGHTS.md) · [Handoff](docs/HANDOFF.md)
