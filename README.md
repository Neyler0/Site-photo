# Aurel Photo — Editorial Portfolio

Minimalist editorial photography portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Getting Started

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open `http://localhost:3000`.

### Build

```bash
npm run build
```

## Content management

Projects are stored in `content/projects.json`. Each project follows this schema:

```json
{
  "slug": "project-slug",
  "title": "Project Title",
  "subtitle": "Category / Editorial",
  "year": "2024",
  "coverImage": "/images/projects/project-slug/cover.jpg",
  "heroImage": "/images/projects/project-slug/hero.jpg",
  "description": "Short description.",
  "tags": ["editorial", "architecture"],
  "credits": "Camera / Lens (optional)",
  "images": [
    {
      "src": "/images/projects/project-slug/01.jpg",
      "alt": "Alt text description",
      "caption": "Optional caption",
      "layout": "full"
    }
  ]
}
```

### Add a new project

1. Duplicate an existing project entry in `content/projects.json`.
2. Create a new folder in `public/images/projects/<project-slug>/`.
3. Add your image files and update the paths in the JSON.
4. Provide descriptive alt text for every image.

## Image optimization guidelines

To keep performance high:

- Recommended format: `.jpg` or `.webp` (or `.avif` if you can).
- Recommended width: 2000–3000px for hero/full images.
- Recommended width: 1400–1800px for paired images.
- Keep file sizes under ~500KB when possible.

The site uses `next/image` for responsive sizing and lazy loading.

## Replace sample content

- Replace placeholder images in `public/images/projects/`.
- Update project text in `content/projects.json`.
- Update bio, contact links, and availability in `app/about/page.tsx` and `app/contact/page.tsx`.

