# Tata Azkia Azzahra portfolio (Next.js)

Next.js port of the Laravel portfolio (`tata-web`). No database: every page is static.

    npm install
    npm run dev                     # http://localhost:3000
    npm run build && npm start
    npm test                        # checks that content points to existing images and slides

- `data/portfolio.json`: site links, projects and app showcase, exported from Laravel's `config/portfolio.php`.
  Project order sets the home page order and the previous/next links: the first two and the last two show as large
  cards, the rest in the grid between them. `role`, `type`, `intro`, `about`, `process` and `dribbble` are optional.
- `app/page.jsx`: experience, design process, skills and credentials.
- `app/globals.css`: Tailwind v4 theme and scroll-reveal styles, same as Laravel's `resources/css/app.css`.
