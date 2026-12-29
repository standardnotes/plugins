# Standard Notes Community Plugins

**Note**: This is an experimental repository.

## Installing a plugin

In Standard Notes desktop or web:

1. Open Preferences > General > Advanced Options
2. Scroll down to "Install External Package"
3. Copy and paste an install link from the directory below.

## Submitting your plugin to the directory

1. Add plugin to `packages` directory with valid `yarn build` command that generates either a `dist` or `build` directory with your compiled plugin files.
2. Add entry to `cdn/plugins.json`, ensuring the identifier matches the folder name of your plugin in `packages`.
3. Submit pull request.

## Localizing an editor

- Mark strings with `ttag` as usual. `yarn i18n:extract` extracts the strings; shared runtime catalogs live in `packages/locales`.
- Use `localeCatalogCopyPattern()` from `scripts/localeCatalogs.js` in your build's `CopyWebpackPlugin` config. It puts the catalogs in `locales/` under the build output.
- Pass the editor's `ttag` instance in the `localization` option of Component Relay or Editor Kit. Set `catalogsBaseUrl` relative to the editor HTML: Code uses `dist/locales` (the default), and Advanced Checklist uses `locales`. Use `onLocaleApplied` to refresh translated UI without remounting your editor.

For release builds, update Component Relay first, then rebuild Editor Kit against that version, then update the plugins' dependency pins and remove the root `resolutions` block.

For local testing, keep `resolutions` pointing `@standardnotes/component-relay` and `@standardnotes/editor-kit` at the sibling checkouts, build both libraries, then run `yarn install` here.

## Directory

| Name               | Publisher                | Install Link                                                                                             |
| ------------------ | ------------------------ | -------------------------------------------------------------------------------------------------------- |
| Minimal Markdown   | Standard Notes Community | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.minimal-markdown.json           |
| Bold Editor        | Standard Notes Retired   | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.bold-editor.json                |
| Advanced Checklist | Standard Notes Community | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.advanced-checklist.json         |
| Basic Markdown     | Standard Notes Community | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.markdown-basic.json             |
| Markdown Math      | Standard Notes Community | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.markdown-math.json              |
| Dracula            | Standard Notes           | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.dracula-theme.json              |
| Markdown Visual    | Standard Notes Community | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.markdown-visual.json            |
| FileSafe Legacy    | Standard Notes Retired   | https://standardnotes.github.io/plugins/cdn/dist/entries/org.standardnotes.legacy.file-safe.json         |
| Markdown           | Standard Notes Community | https://standardnotes.github.io/plugins/cdn/dist/entries/org.standardnotes.advanced-markdown-editor.json |
| Rich Text          | Standard Notes Community | https://standardnotes.github.io/plugins/cdn/dist/entries/org.standardnotes.plus-editor.json              |
| Checklist          | Standard Notes Community | https://standardnotes.github.io/plugins/cdn/dist/entries/org.standardnotes.simple-task-editor.json       |
| Code               | Standard Notes Community | https://standardnotes.github.io/plugins/cdn/dist/entries/org.standardnotes.code-editor.json              |
| Standard Blue Dark | Passkeys                 | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.standard-blue-dark-theme.json   |
| Markdown Monospace | DanielNetoP              | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.markdown-monospace.json         |
| Excalidraw         | Matthew Nienow           | https://standardnotes.github.io/plugins/cdn/dist/entries/dev.randombits.excalidraw.json                  |
| Standard Blue      | Passkeys                 | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.standard-blue-theme.json        |
| Dark Mint Theme    | Passkeys                 | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.dark-mint-theme.json            |
| Coffee Theme       | Passkeys                 | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.coffee-theme.json               |
| Lights Out         | Passkeys                 | https://standardnotes.github.io/plugins/cdn/dist/entries/com.sncommunity.lights-out-theme.json           |
