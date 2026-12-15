# CUMI Bearing Industry pages (prototype)

Static pages built from the revised CUMI bearing wireframe (Dec 2026), filled with content from the Bearing marketing slides, and set up for SEO.

- `index.html`: Bearing industry landing page (sections 01–12)
- One page per product: `face-grinding-wheels.html`, `centerless-grinding-wheels.html`, `ir-track-grinding-wheels.html`, `internal-grinding-wheels.html`, `flange-grinding-wheels.html`, `cup-grinding-wheels.html`, `honing-superfinishing-stones.html`, `roller-face-grinding-wheels.html`, `roller-centerless-grinding-wheels.html`
- `case-studies.html`: Case studies page with filters

Industry page features: secondary menu, grinding-process step picker (each product links to its page), component filter beside Bearing Products, site footer.
- `sitemap.xml`: planned live URLs on cumiabrasive.in
- `assets/`: shared CSS and JavaScript

Yellow "Content required" tags mark text, images and links CUMI still has to supply. Image placeholders show suggested alt text.

## SEO setup
- Unique title, meta description, one H1 and keyword-led headings on every page
- Canonical tags point to the planned cumiabrasive.in URLs, so this GitHub preview is not indexed as duplicate content
- Structured data: BreadcrumbList and Organization on every page, Product on product pages
- Open Graph tags for LinkedIn sharing; descriptive internal links between process steps, products and case studies
- Before go-live: confirm the live URLs, add real images with the suggested alt text, answer the FAQs and add FAQPage structured data

The enquiry form has no backend on GitHub Pages. Set the form's `action` to a CRM or form-service URL before going live.
