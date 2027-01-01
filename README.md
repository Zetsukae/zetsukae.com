# zetsukae.com

The source of [zetsukae.com](https://zetsukae.com): a small hub that points to
[Underfang](https://underfang.com) and to the Zetsukae Launcher downloads.

The home page also lists my other projects.

Plain HTML, CSS and JavaScript. No framework, no build step, nothing to install.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page |
| `hourgate.html` | Hourgate's own page, with `css/hourgate.css`, `js/hourgate.js` and `img/hourgate/` |
| `launcher.html` | Launcher download page (Windows, Linux and Android) |
| `404.html` | Page shown for unknown addresses |
| `css/style.css` | All styles; colours and fonts are variables at the top |
| `js/config.js` | **Launcher download links** |
| `js/main.js` | Chalk animation and download buttons |
| `downloads/` | Optional place for launcher builds |
| `flatpak/` | The Linux Flatpak and its updates, made by the launcher's `flatpak\build.ps1`; never edit by hand. `zetsukae-hourgate.flatpakref` is Hourgate's: its files are too big for GitHub Pages and are on launcher.zetsukae.com |

## Publishing a launcher build

Open `js/config.js` and fill in the `url` of each system. While a `url`
is empty, its button says "Not available yet".

## Adding a project

Projects are in two folders, Games and Apps. Each shows two; from the third on they go in
its `<details class="more">` ("Show more :]"), copied from the Games folder.

Copy one `<li class="project">` in `index.html` and put its icon in `img/projects/`.
With `data-repo="owner/name"`, the download buttons come from that repo's newest
GitHub release by themselves, one for each system found in the file names
(`...windows...zip`, `.exe`, `.AppImage`, `.apk`). Without a release, the button
stays as written in the page. The button to fill has `data-release`; a project with
its own page (Hourgate) has a "See more" link instead and only gets its version number.

## Preview locally

```bash
python preview.py
```

Then open http://localhost:4321.

Pages have no `.html` in their address: GitHub Pages serves `hourgate.html` at
`/hourgate`, and `preview.py` does the same here. Link to `/hourgate`, not `hourgate.html`.

## Deploy

Pushing to `main` publishes the repository to GitHub Pages
(`.github/workflows/deploy.yml`).
