# PHANTOM VISION AI

**Intelligent visual discovery — frontend prototype**

A responsive, browser-based frontend for exploring non-person images such as objects, products, landmarks, artwork, plants, animals and documents.

## Current frontend

- Responsive dark interface with optional light theme
- Drag-and-drop image upload and file picker
- Local image preview with file type and 10 MB validation
- Search category and optional context input
- Workspace navigation: Visual Search, History, Collections, How it works and Privacy Center
- Local session history and clear-session controls
- Mobile navigation and accessible upload keyboard controls

## Important current limitation

This repository currently contains a **frontend prototype only**. Upload and preview run locally in the browser. The Start Visual Search action records a locally prepared search; it does not contact the internet or return real matches.

A backend and a permitted visual-search provider must be connected before live reverse-image search can work. Never put provider secrets or API keys in browser JavaScript.

This project is designed for non-person visual discovery. It does not provide face recognition, identify private individuals, or track people across social platforms.

## Run locally

No build step or package installation is required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local web server, run:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Files

```
PhantomVisionAI/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Next engineering milestones

1. Build a backend API for safe image processing and search orchestration.
2. Select a visual-search provider whose terms permit the intended use.
3. Add server-side upload validation, rate limits, file-size limits and retention controls.
4. Connect search results to the frontend with loading, error and empty states.
5. Add optional accounts and persistent collections only after privacy and security review.

## Deploy with GitHub Pages

The site is static and can be hosted using GitHub Pages. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.

Repository: https://github.com/phantom1-pro/PhantomVisionAI
