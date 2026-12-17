/*
 * Launcher downloads.
 *
 * The builds are too big to keep in this repo (about 47 MB each), so they are
 * attached to GitHub releases of this repo, tagged launcher-v<version>.
 * The links below always serve the newest release, so a new version needs no
 * change here: make the release and attach the files under the same names.
 *
 *   gh release create launcher-v0.3.0 ZetsukaeLauncherSetup.exe SHA256SUMS.txt --repo Zetsukae/zetsukae.com
 *
 * Leave a `url` empty and its button says "Not available yet".
 * `note` is optional: one line shown under the button.
 */
window.ZETSUKAE = {
  launcher: {
    // Where the page reads the newest version number from (the release's tag).
    latest: 'https://api.github.com/repos/Zetsukae/zetsukae.com/releases/latest',
    version: '', // only to show a fixed number instead
    windows: {
      url: 'https://github.com/Zetsukae/zetsukae.com/releases/latest/download/ZetsukaeLauncherSetup.exe',
      note: 'Windows may say the publisher is unknown. Choose "More info", then "Run anyway".',
    },
    linux: {
      // Ready when the Linux build has been tried on a real Linux system:
      // 'https://github.com/Zetsukae/zetsukae.com/releases/latest/download/ZetsukaeLauncher-linux-x64'
      url: '',
      note: '',
    },
  },
};
