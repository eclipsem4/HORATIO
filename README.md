# Horatio

A photo studio for Windows: looks, curves, masks, layers (photos, text, shapes), frames and export.

## Get the .exe
Every push builds it automatically on GitHub:
1. Open the **Actions** tab, click the latest "Build Windows app" run.
2. Download from the bottom of the page, for your PC:
   - **Horatio-Windows-ARM64**: Snapdragon / ARM laptops (Surface Pro X, Copilot+ PCs and similar)
   - **Horatio-Windows-x64**: normal Intel and AMD laptops
   
   Each has `Horatio-Setup-1.3.3-<arch>.exe` (installer) and `Horatio-Portable-1.3.3-<arch>.exe` (one file, no install).

Tag a version (`git tag v1.3.3 && git push --tags`) and the same files are attached to a GitHub Release.

## Run it from source
```
npm install
npm start
```

## Storage
Library > Storage > Choose folder. Exported photos are then saved straight into that folder.
