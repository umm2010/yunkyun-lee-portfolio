# Yunkyun Lee - Sculpture Portfolio

A responsive portfolio website built with React and Vite.

## Live website

https://umm2010.github.io/yunkyun-lee-portfolio/

## Run it on your computer

Open this folder in Visual Studio Code, open the terminal, and run:

```bash
npm ci
npm run dev
```

Then open the local address shown in the terminal (usually `http://localhost:5173`).

## Update the portfolio

The artwork and portfolio text are in `src/App.jsx`. The sculpture photo is in
`src/assets/`. The public GitHub Pages site is rebuilt automatically whenever
changes are pushed to the `main` branch.

## Main files

- Page content: `src/App.jsx`
- Colors and layout: `src/App.css` and `src/index.css`
- Automatic publishing: `.github/workflows/deploy.yml`
