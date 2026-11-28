# Start Your Journey — GitHub Pages site

## Files
- `index.html` — page structure and form
- `style.css` — responsive styling
- `script.js` — photo picker, menu, and demo form behavior
- `logo-placeholder.svg` — default top-left image

## Put it on GitHub Pages
1. Create or open a GitHub repository.
2. Upload all four files to the repository's root.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.

## Change the top-left photo
Open the published page and click the photo in the top-left corner, then choose an image. It previews immediately and is saved in that browser. To use a permanent shared image for every visitor, upload your image into the repository (for example `logo.png`) and change the `src` on the `img` with id `brandPhoto` in `index.html` to `logo.png`.

## Form note
The form is front-end only. It validates required fields and shows a demo confirmation, but it does not email or store submissions. Connect it to a form provider or backend before using it to collect real information.
