# SPC Practice Pad — by Yash Arora

A Testpad-style C practice site: 20 pattern questions, in-browser C compiler (Run / Submit with hidden testcases) and step-by-step animated explainers.

> For logic development only. These exact questions will not come in the exam.

## Files (keep them all in the same folder)

| File | What it is |
|---|---|
| `index.html` | The website |
| `viz.js` | Step-by-step animations |
| `worker.js` | Runs the C compiler in the background |
| `sysroot.json` | The C compiler (xcc) + headers + C library |
| `questions.json` | The 20 questions and their hidden testcases |
| `XCC-LICENSE.txt` | Licence of the xcc compiler (MIT), keep it with the files |

## Important

Do **not** open `index.html` by double-clicking. Browsers block the compiler on `file://`.
It must be served from a web address (`https://...` or `http://localhost`).

## Option A: Netlify Drop (easiest, 2 minutes, free)

1. Unzip this zip. You get a folder `spc-practice-pad`.
2. Open https://app.netlify.com/drop in your browser.
3. Drag the whole `spc-practice-pad` folder onto the page.
4. Wait a few seconds. Netlify gives you a link like `https://random-name.netlify.app`. Done!
5. Create a free Netlify account when it asks, otherwise the site is deleted after some time.
6. To get a nicer link: Site configuration → Change site name → e.g. `spc-yash-arora` → `https://spc-yash-arora.netlify.app`.
7. To update later: Deploys tab → drag the new folder again.

## Option B: GitHub Pages (free, link stays forever)

1. Create a GitHub account at https://github.com (if you don't have one).
2. Click **+** (top right) → **New repository** → name it `spc-practice-pad` → **Public** → **Create repository**.
3. On the new repo page click **uploading an existing file**.
4. Drag all 6 files (not the folder, the files inside it) → **Commit changes**.
5. Go to **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: **main**, folder **/ (root)** → **Save**.
6. Wait 1–2 minutes and refresh. The link appears at the top: `https://<your-username>.github.io/spc-practice-pad/`.

## Test on your own computer (optional)

Open a terminal inside the folder and run:

```
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Notes

- Everyone's progress and code are saved in their own browser (localStorage). Nothing is uploaded.
- The first Run downloads the compiler (~630 KB), after that it is cached.
