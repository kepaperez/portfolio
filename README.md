# Kepa Pérez — Portfolio

A responsive personal portfolio for Kepa Pérez, showcasing projects and full-stack software development experience in Spanish and English.

**Live site:** https://kepaperez.github.io/portfolio/

## Features

- Spanish and English content with language switching
- Responsive portfolio layout
- Project showcase and professional profile
- GitHub and LinkedIn contact links
- GitHub Pages deployment

## Tech Stack

- React 19
- Vite 8
- JavaScript / JSX
- CSS
- ESLint
- React Compiler
- GitHub Actions
- GitHub Pages

## Getting Started

### Prerequisites

- Node.js 22.18 or later
- npm

### Installation

```bash
git clone https://github.com/kepaperez/portfolio.git
cd portfolio
npm ci
```

### Development

```bash
npm run dev
```

Vite starts a local development server and enables hot module replacement.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
.github/workflows/  GitHub Actions deployment workflow
public/             Static public assets
src/
├── assets/         Images and icons
├── components/     Reusable React components
├── data/           Projects and translations
├── App.jsx         Application layout
└── main.jsx        Application entry point
```

## CI/CD

The repository uses GitHub Actions to build and deploy the portfolio to GitHub Pages.

The workflow is defined in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and runs automatically when changes are pushed to the `main` branch.

### Deployment pipeline

1. Checks out the repository.
2. Uses Ubuntu and Node.js 22 with npm caching.
3. Installs the exact dependency versions from `package-lock.json` with `npm ci`.
4. Checks for dependency vulnerabilities with `npm audit`.
5. Runs ESLint with `npm run lint`.
6. Builds the production bundle with `npm run build`.
7. Uploads the `dist/` directory as a GitHub Pages artifact.
8. Deploys the artifact to the `github-pages` environment.

The workflow grants only the permissions required for Pages deployment and prevents concurrent deployments. Vite is configured with `/portfolio/` as the base path and copies `index.html` to `404.html` during builds so SPA routes also work through GitHub Pages.

## Author

**Kepa Pérez**

- GitHub: https://github.com/kepaperez
- Portfolio: https://kepaperez.github.io/portfolio/
