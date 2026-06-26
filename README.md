# Zane Prall Portfolio Website

A modern dark-mode portfolio website that is ready to run on a VPS with Docker. The site includes top navigation tabs for hiring information, an about section, current personal projects, a Godot project area, and contact details.

## Run locally with Docker Compose

```bash
docker compose up --build -d
```

Then open <http://localhost:8080>.

## Stop the container

```bash
docker compose down
```

## Customize

Edit files in `site/`:

- `index.html` controls page content.
- `styles.css` controls the dark visual theme and responsive layout.
- `script.js` controls mobile navigation and active tab highlighting.
