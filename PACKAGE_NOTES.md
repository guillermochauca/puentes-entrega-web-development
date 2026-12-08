# Package notes

The source ZIP contained the seven pages, shared CSS and JavaScript, nine JPEG assets, project notes, and a duplicate copy of `index.html`. It did not preserve the `assets/` folder expected by the HTML paths, and it did not contain the WAV referenced by Stories.

This handoff copy:
- keeps one copy of the identical top-level `index.html`;
- places the shared CSS, JavaScript, images, logo, and WAV under `assets/`;
- renames the supplied JPEGs to clear page-purpose names and updates the HTML paths;
- creates a synthetic WAV from the fictional Stories transcript so the media player has its referenced local file;
- omits macOS `__MACOSX` metadata.

The `VERIFICATION.md` document is retained as the contributor's notes. It describes checks they reported for their own build; those checks were not rerun for this repackaging.
