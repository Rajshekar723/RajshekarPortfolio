# Rajshekar — Personal Portfolio

Personal portfolio website built with Next.js, showcasing my work as a Software Engineer at Thomson Reuters.

**Live site:** [rajshekar723.com](https://rajshekar723.com)

---

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js (App Router) |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion v12 |
| Icons | Lucide React |
| Language | TypeScript |
| Deployment | Vercel |

---

## Sections

- **Hero** — Intro with animated tagline and role
- **About** — Background, philosophy, and metrics
- **Experience** — Work history at Thomson Reuters & SafeSend
- **Skills** — Tech stack by category
- **Projects** — Kryptozon, NeuralDocs, SolidAuth API, CloudPulse
- **Contact** — Email, GitHub, LinkedIn

---

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
app/          → Next.js App Router (layout, page, globals)
components/
  layout/     → Navbar, Footer
  sections/   → Hero, About, Experience, Skills, Projects, Contact, ...
  ui/         → Reveal, Cursor, Noise, ThemeProvider, SocialIcons
lib/
  data.ts     → All content (personal info, experience, projects, skills)
  motion.ts   → Shared animation constants
public/       → Resume PDF, static assets
```

All site content lives in `lib/data.ts` — edit there to update text, links, or projects.

---

## Contact

- Email: raj18p1723@gmail.com
- GitHub: [github.com/Rajshekar723](https://github.com/Rajshekar723)
- LinkedIn: [linkedin.com/in/rajshekar-870a92223](https://www.linkedin.com/in/rajshekar-870a92223/)
