# Parasa Haritha — Portfolio

A code-editor-themed personal portfolio. Plain HTML, CSS, and JavaScript —
no build step, no dependencies to install.

## How to run in VS Code

1. Unzip this folder and open it in VS Code (`File > Open Folder`).
2. Install the **Live Server** extension (by Ritwick Dey) if you don't
   have it — search for "Live Server" in the Extensions panel.
3. Right-click `index.html` in the file explorer and choose
   **"Open with Live Server"**.
4. The site opens in your browser and auto-refreshes as you edit.

(Alternatively, just double-click `index.html` to open it directly in
a browser — everything will still work, only the auto-refresh won't.)

## Files

- `index.html` — page structure and content
- `styles.css` — all styling (colors, type, layout are defined as CSS
  variables at the top of the file, under `:root`)
- `script.js` — hero typing animation, tab navigation, scroll reveal,
  and the collapsible skills folders

## Editing your content

Everything is plain text inside `index.html` — search for the section
you want (`id="about"`, `id="projects"`, etc.) and edit directly.

To add your photo instead of the "PH" initials avatar:
1. Add your image file to this folder (e.g. `photo.jpg`).
2. In `index.html`, find `<span class="avatar-initials">PH</span>`
   inside the `.avatar-ring` div and replace it with:
   `<img src="photo.jpg" alt="Parasa Haritha" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`

## Deploying it live (optional)

Easiest option is **GitHub Pages**:
1. Push this folder to a GitHub repository.
2. Go to repo **Settings > Pages**, set source to your main branch.
3. Your site will be live at `https://<username>.github.io/<repo-name>/`
