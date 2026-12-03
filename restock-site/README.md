# Restock

Backstock restock checklist for the shop. Count the shelves, then take the pull list to the storage room.

## Put it on GitHub Pages

1. Create a new **public** repository on GitHub (for example `restock`).
2. Upload everything in this folder to the repository: `index.html`, `manifest.webmanifest`, `sw.js`, and the `fonts` and `icons` folders. Keep the folder structure as is.
3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, and save.
4. After a minute or two, the page shows your link, something like `https://your-username.github.io/restock/`.

## Add it to the iPad or a phone

Open the link in Safari, tap **Share → Add to Home Screen**. It opens full screen with its own icon, and works without Wi-Fi once it has been opened once.

## Making changes later

- Edit `index.html` (pars and items are in the `SECS` list near the top of the script).
- Open `sw.js` and change `VERSION` (for example `restock-v1` → `restock-v2`) so devices pick up the new version.
- Counts are saved on each device separately. Reset clears only the device it's tapped on.

Fonts: Martel and Assistant, under the SIL Open Font License (see `fonts/`).
