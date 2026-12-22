# Portfolio Case Studies Todo

## Goal

Create bilingual, shareable detail pages for Gongo and Wisel while keeping the project cards clear and accessible.

- Live direct URLs:
  - `/es/projects/gongo/`
  - `/en/projects/gongo/`
  - `/es/projects/wisel/`
  - `/en/projects/wisel/`
- Reuse the existing pre-rendered Spanish and English setup.
- Keep cards as summaries rather than making the whole card a link.

## Project card

- [ ] Make the project title a link to the matching language's detail page.
- [ ] Add a clear **Case study** link to the detail page.
- [ ] Keep a separate **Visit site** link opening the live product in a new tab.
- [ ] Add translated labels for "Case study" and "Visit site".
- [ ] Do not use the whole card as a link.
- [ ] Preserve the existing live-site link behavior with `target="_blank"` and `rel="noopener noreferrer"`.

## Detail page structure

Use this structure for each project. The page should be readable in about two minutes.

1. **Header**
   - Project name
   - One-line summary
   - Role
   - Dates
   - Tech tags
   - Links to the live product
2. **Hero media**
   - Best screenshot or short video
3. **Problem**
   - Who it is for
   - What was difficult for them before
   - 2–3 sentences
4. **Solution**
   - 3–4 main features
   - One screenshot or concise visual for each feature
5. **Your contribution**
   - What you built yourself
   - What other people or teams did
6. **Architecture**
   - Simple diagram
   - Short explanation of technology choices
7. **Challenges**
   - 1–2 real problems
   - Write each as problem → options → decision → outcome
8. **Results**
   - Real figures where publishable
   - Otherwise, say what shipped and where it is live
9. **What I'd do differently**
   - 2–3 honest sentences

## Gongo

- [ ] Add 2–3 screenshots or a short video.
- [ ] Add real, publishable results.
- [ ] Add one real technical challenge.
- [ ] Add App Store link.
- [ ] Add Google Play link.
- [ ] Confirm which parts of the payment, redemption, architecture, and app-store process can be published.
- [ ] Only document QR redemption prevention, payment handling, or app-store review if these are challenges you personally handled.
- [ ] Keep the solution focused on digital invitations and QR-based gifts for local businesses.

### Gongo content fields

- Live product URL
- App Store URL
- Google Play URL
- Role
- Dates
- One-line summary
- Hero media
- 3–4 solution features
- Screenshots
- Contribution boundaries
- Architecture diagram
- 1–2 technical challenges
- Real results
- What you would do differently

## Wisel

- [ ] Add 2–3 screenshots or a short video.
- [ ] Add real, publishable results.
- [ ] Explain clearly what the AI does.
- [ ] Add one real technical challenge.
- [ ] Confirm which screenshots, figures, architecture details, and course examples can be published.
- [ ] Only document PowerPoint conversion, SCORM packaging, AI validation, or another handled challenge if it reflects the actual implementation.
- [ ] Explain the human workflow: source documents go in, AI-assisted course content is generated, and the visual editor allows customization before SCORM publication.

### Wisel content fields

- Live product URL
- Role
- Dates
- One-line summary
- Hero media
- 3–4 solution features
- Screenshots
- AI behavior and limits
- Contribution boundaries
- Architecture diagram
- 1–2 technical challenges
- Real results
- What you would do differently

## Potential Wisel challenges

Choose only topics that were actually solved:

- Converting PowerPoint files into editable course content.
- Generating SCORM-compatible packages.
- Checking or improving AI-generated output.
- Handling document parsing, subscription limits, or async generation jobs.
- Maintaining course state in the visual editor.

## Potential Gongo challenges

Choose only topics that were actually solved:

- Payment handling and failure recovery.
- Preventing the same QR gift from being redeemed twice.
- App-store review.
- Keeping mobile and backend states synchronized.
- Managing real-business and merchant workflows.

## Routing and SEO

- [ ] Add direct routes for both project slugs in both languages.
- [ ] Generate or pre-render static detail pages without changing the existing `/es` and `/en` behavior.
- [ ] Make Spanish and English routes language-aware.
- [ ] Set the page title and meta description for each detail page.
- [ ] Set canonical and language alternate links where appropriate.
- [ ] Provide a fallback or 404 for unknown project slugs.
- [ ] Preserve browser back/forward behavior.

## Publishing review

Before adding assets or figures:

- [ ] Check whether Gongo and Wisel allow screenshots and product names to be published.
- [ ] Avoid confidential architecture details or unreleased features.
- [ ] Confirm that metrics are accurate and approved.
- [ ] Remove customer, merchant, payment, or account data from screenshots.
- [ ] Verify brand, logo, and app-store icon usage permissions.

## Validation

- [ ] Direct-load `/es/projects/gongo/`.
- [ ] Direct-load `/en/projects/gongo/`.
- [ ] Direct-load `/es/projects/wisel/`.
- [ ] Direct-load `/en/projects/wisel/`.
- [ ] Verify title and "Case study" links point to the correct detail route.
- [ ] Verify "Visit site" links point to the live product.
- [ ] Verify external links open safely in a new tab.
- [ ] Run the build.
- [ ] Run lint.
- [ ] Check the project cards and detail pages at mobile and desktop widths.
