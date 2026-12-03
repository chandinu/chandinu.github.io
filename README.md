# ISUM CHANDINU — Portfolio (`chandinu.github.io`)

Static personal portfolio website for **Isum Chandinu** (Independent Creator | Business & Operations Professional), designed under the **Monarch of Moon** visual system.

## Structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── favicon.svg
│   └── og-image.svg
├── robots.txt
├── sitemap.xml
├── .nojekyll
└── README.md
```

## Technical Stack

- HTML5 (semantic landmarks, skip link, Open Graph metadata)
- CSS3 (custom properties, CSS Grid/Flexbox, `prefers-reduced-motion`, zero external font or framework dependencies)
- Vanilla JavaScript (mobile menu toggle, Escape key handling, auto-close on link selection and desktop resize)

## Deploying to GitHub Pages

1. Extract the deliverable archive and open the `portfolio/` directory.
2. Clone or open your `chandinu/chandinu.github.io` repository locally (or use the GitHub web upload interface).
3. Copy **all files and folders inside `portfolio/`** (including the hidden `.nojekyll` file) into the **root** of the `chandinu.github.io` repository:
   - `index.html`
   - `css/style.css`
   - `js/main.js`
   - `assets/favicon.svg`
   - `assets/og-image.svg`
   - `robots.txt`
   - `sitemap.xml`
   - `.nojekyll`
   - `README.md`
4. Commit and push to the `main` branch (or the configured GitHub Pages source branch).
5. In the repository **Settings → Pages**, confirm the source is set to **Deploy from a branch** (`main` / `/(root)`).
6. Visit `https://chandinu.github.io/` after deployment completes.

## Manual Testing Checklist

Because automated headless browser rendering was not executed in the build environment, verify the following in a live browser (Chrome, Firefox, Safari, or Edge) before or immediately after publishing:

### Responsive Viewports
- [ ] `360px` (compact mobile): no horizontal overflow, readable text, moon graphic scales cleanly.
- [ ] `390px` (standard mobile): project cards and buttons fit comfortably without clipping.
- [ ] `430px` (large mobile): footer links and contact cards wrap cleanly.
- [ ] `768px` (tablet): desktop navigation appears, two-column grids align cleanly.
- [ ] `1024px` (small desktop): 3-column interests grid and asymmetric section rails align.
- [ ] `1440px` (standard desktop): balanced whitespace and `1120px` max container width.
- [ ] `1920px` (large desktop): centered layout with no excessive empty gaps.

### Navigation & Accessibility
- [ ] Tabbing from the top of the page reveals the **Skip to main content** link and jumps to `#main-content`.
- [ ] All header, hero, and footer anchor links scroll to their matching sections (`#profile`, `#projects`, `#experience`, `#interests`, `#approach`, `#about`, `#contact`, `#top`).
- [ ] On mobile (`< 768px`), the **Menu** button opens and closes the mobile navigation drawer.
- [ ] Selecting any mobile navigation link closes the drawer and navigates to the target section.
- [ ] Pressing `Escape` while the mobile drawer is open closes the drawer and returns focus to the Menu button.
- [ ] External links (LinkedIn, GitHub, Spendwise prototype, Office Communication repository) open in a new tab with `rel="noopener noreferrer"`.
- [ ] Browser DevTools Console shows zero errors or missing asset 404s.
- [ ] Enabling `prefers-reduced-motion: reduce` in OS/DevTools disables smooth scrolling and transitions.
