# zetsukae.com

The source of [zetsukae.com](https://zetsukae.com): a small hub that points to
[Underfang](https://underfang.com) and to the Zetsukae Launcher downloads.

Plain HTML, CSS and JavaScript. No framework, no build step, nothing to install.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page |
| `launcher.html` | Launcher download page (Windows and Linux) |
| `404.html` | Page shown for unknown addresses |
| `css/style.css` | All styles; colours and fonts are variables at the top |
| `js/config.js` | **Launcher download links** |
| `js/main.js` | Chalk animation and download buttons |
| `downloads/` | Optional place for launcher builds |
| `flatpak/` | The Linux Flatpak and its updates, made by the launcher's `flatpak\build.ps1`; never edit by hand |

## Publishing a launcher build

Open `js/config.js` and fill in the `url` for Windows and/or Linux. While a `url`
is empty, its button says "Not available yet".

## Preview locally

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

## Deploy

Pushing to `main` publishes the repository to GitHub Pages
(`.github/workflows/deploy.yml`).
