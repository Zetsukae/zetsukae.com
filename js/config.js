/*
 * Launcher downloads — the only file to edit when a build is ready.
 *
 * Leave `url` empty and the button on /launcher.html says "Not available yet".
 * Fill it in and the button becomes a real download.
 *
 * The builds are too big to keep in this repo (about 47 MB each), so they are
 * attached to a GitHub release of this repo, one release per launcher version,
 * tagged launcher-v<version>. For a new version: make the release, attach the
 * files under the same names, then change `version` here and the tag in each url.
 *
 * `note` is optional: one line shown under the button.
 */
window.ZETSUKAE = {
  launcher: {
    version: '0.2.0', // shown above the buttons
    windows: {
      url: 'https://github.com/Zetsukae/zetsukae.com/releases/download/launcher-v0.2.0/ZetsukaeLauncherSetup.exe',
      note: 'Windows may say the publisher is unknown. Choose "More info", then "Run anyway".',
    },
    linux: {
      // Ready when the Linux build has been tried on a real Linux system:
      // 'https://github.com/Zetsukae/zetsukae.com/releases/download/launcher-v0.2.0/ZetsukaeLauncher-linux-x64'
      url: '',
      note: '',
    },
  },
};
