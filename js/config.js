/*
 * Launcher downloads.
 *
 * The builds are too big to keep in this repo (about 47 MB each), so they are
 * attached to GitHub releases of this repo, tagged launcher-v<version>.
 * The links below always serve the newest release, so a new version needs no
 * change here: make the release and attach the files under the same names.
 *
 *   gh release create launcher-v0.3.0 ZetsukaeLauncherSetup.exe ZetsukaeLauncher-linux-x64 ZetsukaeLauncher.apk SHA256SUMS.txt --repo Zetsukae/zetsukae.com
 *
 * The Flatpak is the exception: it is in this repo's flatpak/ folder, which the
 * launcher's flatpak\build.ps1 fills. Push that folder to put a new version out.
 *
 * Leave a `url` empty and its button says "Not available yet".
 * Optional: `button` (its words), `note` (a line under it), `command` (something to
 * type, under the note) and `other` (a second, quieter download).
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
      url: 'flatpak/zetsukae-launcher.flatpakref',
      button: 'Download the Flatpak',
      note: 'Open it with your software centre, or run the line below. It updates along with your other apps.',
      command: 'flatpak install https://zetsukae.com/flatpak/zetsukae-launcher.flatpakref',
      other: {
        url: 'https://github.com/Zetsukae/zetsukae.com/releases/latest/download/ZetsukaeLauncher-linux-x64',
        text: 'No Flatpak? Get the plain program',
        note: 'Make it executable, then run it. This one updates itself.',
      },
    },
    android: {
      url: 'https://github.com/Zetsukae/zetsukae.com/releases/latest/download/ZetsukaeLauncher.apk',
      button: 'Download the .apk',
      note: 'Open the file and allow your browser to install apps when Android asks. Play Protect may warn you, because the launcher is not from the Play Store.',
    },
  },
};
