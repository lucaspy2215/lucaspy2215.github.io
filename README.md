# Lucas Rocha — Portfolio

Personal portfolio built with **React + Vite**. Features dark/light theme and PT/EN translation.

## Getting started

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

The output goes into `dist/`. Upload its contents to GitHub Pages.

## Deploy to GitHub Pages

1. Create a repo named `lucaspy2215.github.io`
2. Run `npm run build`
3. Push the contents of the `dist/` folder to the `main` branch
4. Go to **Settings → Pages → Source → Deploy from branch → main → / (root)**
5. Your site will be live at `https://lucaspy2215.github.io`

> Tip: use the [gh-pages](https://www.npmjs.com/package/gh-pages) package to automate deployment.

## Project structure

```
src/
├── components/
│   ├── Navbar.jsx / .module.css
│   ├── Hero.jsx / .module.css
│   ├── Skills.jsx / .module.css
│   ├── Projects.jsx / .module.css
│   ├── Timeline.jsx / .module.css   ← reused for Experience & Education
│   └── Contact.jsx / .module.css
├── data/
│   └── content.js   ← all text content and project data
├── App.jsx
├── main.jsx
└── index.css
```

## Customizing

- **Add a project:** edit `src/data/content.js` → `projects` array
- **Change text:** edit `src/data/content.js` → `content.en` or `content.pt`
- **Add a social link:** edit `src/data/content.js` → `socialLinks`
