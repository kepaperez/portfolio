import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  base: '/portfolio/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    {
      name: 'github-pages-seo-pages',
      apply: 'build',
      async closeBundle() {
        const [indexTemplate, translationsModule, projectsModule] = await Promise.all([
          readFile('dist/index.html', 'utf8'),
          import('./src/data/translations.js'),
          import('./src/data/projects.json', { with: { type: 'json' } }),
        ])

        const translations = translationsModule.default
        const projects = projectsModule.default
        const escapeHtml = (value) => String(value)
          .replaceAll('&', '&amp;')
          .replaceAll('<', '&lt;')
          .replaceAll('>', '&gt;')
          .replaceAll('"', '&quot;')

        const pages = { es: 'es_ES', en: 'en_US' }

        for (const [language, locale] of Object.entries(pages)) {
          const content = translations[language]
          const projectMarkup = projects.map((project) => `
            <article>
              <h3>${escapeHtml(project.title)}</h3>
              <a href="${escapeHtml(project.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.title)}</a>
              <p>${escapeHtml(project.description[language])}</p>
              <p><strong>${escapeHtml(content.role)}</strong> ${escapeHtml(project.role[language])}</p>
              <ul>${project.tech.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
            </article>`).join('')

          const staticMarkup = `
            <main>
              <h1><span>${escapeHtml(content.hero.name)}</span><span>${escapeHtml(content.hero.role)}</span></h1>
              <p>${escapeHtml(content.hero.tagline)}</p>
              <p>${escapeHtml(content.hero.description)}</p>
              <section><h2>${escapeHtml(content.about.title)}</h2><p>${escapeHtml(content.about.description)}</p></section>
              <section><h2>${escapeHtml(content.projects)}</h2>${projectMarkup}</section>
            </main>`

          const url = `https://kepaperez.github.io/portfolio/${language}`
          let page = indexTemplate
            .replace('<html lang="es">', `<html lang="${language}">`)
            .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(content.pageTitle)}</title>`)
            .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(content.pageDescription)}" />`)
            .replace(/<meta\s+property="og:locale"\s+content="[^"]*"\s*\/>/, `<meta property="og:locale" content="${locale}" />`)
            .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(content.pageTitle)}" />`)
            .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeHtml(content.pageDescription)}" />`)
            .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/, `<meta property="og:url" content="${url}" />`)
            .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeHtml(content.pageTitle)}" />`)
            .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeHtml(content.pageDescription)}" />`)
            .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
            .replace(/<div id="root"><\/div>/, `<div id="root">${staticMarkup}</div>`)

          await mkdir(`dist/${language}`, { recursive: true })
          await writeFile(`dist/${language}/index.html`, page)
        }

        await copyFile('dist/index.html', 'dist/404.html')
      },
    },
  ],
})
