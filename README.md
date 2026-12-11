# Portfolio Website

A single-page portfolio site. No build step, no Jekyll, no Ruby. Plain HTML/CSS/JS.

## How to update the site (the important part)

**Edit one file: `js/content.js`.**

Everything on the page — your bio, projects, experience, skills, links, resume — is
pulled from that file. Open it in any text editor (VS Code is fine), change the text
between the quotes, save, and refresh the browser. You never touch the HTML or CSS.

- Add a project / job / skill → copy one `{ ... }` block and edit it.
- Change your name, links, availability → edit `profile` at the top.
- Keep the quotes `"` and the commas `,`. Lines starting with `//` are notes and are ignored.

## Your files to add (into the `assets/` folder)

| What | Where to put it |
|------|-----------------|
| Profile photo | `assets/profile.jpg` (square image) |
| Resume PDF | `assets/resume.pdf` |
| Project images | `assets/projects/` (match the paths in content.js) |
| Certificate images (optional) | `assets/certs/` |

If an image is missing, the site shows a clean placeholder instead of breaking.

## Preview locally

Just **double-click `index.html`** — it opens in your browser and works offline.
(No server needed, because content loads via a script tag, not a fetch.)

## Contact form

By default the Send button opens the visitor's email app addressed to you.
To receive messages automatically instead: make a free form at
[formspree.io](https://formspree.io), then put your form ID in `content.js`
under `contact.formspreeId`.

## Deploy to GitHub Pages (replace your old site)

1. Copy **all** of these files into your `your-username.github.io` repository
   (replace the old contents — your old site stays in git history if you ever want it).
2. Commit and push.
3. In the repo: **Settings → Pages** → Source: `main` branch, `/root` folder.
4. Wait ~1 minute. Your site is live at `https://your-username.github.io`.

The included `.nojekyll` file tells GitHub to serve the files as-is (no Jekyll processing).

## Change the accent color

In `css/styles.css`, edit `--accent:` near the top (currently a blue `#4a76ee`).
