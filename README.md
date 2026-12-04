# Hailemariam Agabzie — Dual & Minimalist Portfolio

A modern multi-experience portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4, showcasing both **Full-Stack Software Engineering** and **Content Creation / Social Media Strategy** across dedicated editorial views and an interactive Minimalist Engine.

## 🚀 Portfolio Experiences

- **Split-Screen Landing (`/`)**: Interactive dual-pane entry point connecting the Developer and Creator profiles alongside quick access to the Minimalist Portfolio.
- **Developer Portfolio (`/dev`)**: Editorial engineering showcase highlighting production systems, full-stack experience, technical skills, recognitions, testimonials, contact form, and direct Developer CV viewing (`/HAILEMARIAM_AGABZIE_HAILU_CV.pdf`).
- **Creator Portfolio (`/creator`)**: Creative & social media strategy showcase featuring services, selected creative work, experience timeline, testimonials, and direct Creator CV viewing (`/Hailemariam_Agabzie_Creator_CV.pdf`).
- **Minimalist Portfolio (`/minimalist`)**: High-contrast minimalist interface uniting both personas with power-user tooling and mobile-first navigation.

## ✨ Key Features

- **Persona & Theme Persistence**: Switch seamlessly between **Code** (Developer) and **Design** (Creator) personas and Dark/Light themes with `localStorage` persistence (`haile_persona`, `haile_theme`) and persona-specific CV links.
- **Minimalist Loader & Canvas**: Smooth text-free line loader (`MinimalistLoader`) paired with an interactive constellation background and toggleable Matrix digital rain mode (`ConstellationCanvas`).
- **Interactive CLI Mode**: Full in-browser terminal (`CliTerminal`) supporting `help`, `cat bio`, `ls projects`, `cat experience`, `cat cv`, `cat skills`, `contact`, `matrix`, `mode visual`, and `clear`.
- **Command Palette & Shortcuts**: Quick navigation via `Cmd/Ctrl + K` (`CommandPaletteModal`), desktop keyboard shortcuts (`KeyboardShortcutsBar`), and a floating mobile pill menu (`MobileVerticalNav`).
- **Interactive Code Sandbox & Project Inspector**: Live interactive sandbox (`CodeSandbox`) and detailed project inspection modal (`ProjectInspectorModal`).

## 🛠️ Technology Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Library:** [React 19](https://react.dev/) & [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/), `clsx`, `tailwind-merge`
- **Animations:** [Framer Motion](https://www.framer.com/motion/) & `react-type-animation`
- **Icons:** [Lucide React](https://lucide.dev/)
- **Containerization:** Docker & Docker Compose

## 📁 Project Structure

```text
src/
├── app/                   # Next.js App Router pages (/, /dev, /creator, /minimalist)
├── components/
│   ├── creator/           # Creator portfolio sections & navbar
│   ├── dev/               # Developer portfolio sections & contact form
│   ├── landing/           # Split-screen landing page & canvases
│   ├── layout/            # ThemeProvider, CustomCursor, PortfolioLogo
│   ├── minimalist/        # Minimalist view, CLI terminal, loader & mobile nav
│   └── ui/                # Shared UI primitives
├── data/                  # Structured profile data (dev.ts, creator.ts, landing.ts)
└── lib/                   # Utility helpers
public/                    # Static assets, profile portrait & downloadable CV PDFs
```

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Run ESLint
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## 🐳 Running with Docker

This project includes `Dockerfile` and `docker-compose.yml` for containerized builds and deployment:

```bash
# Build and start the container
docker-compose up -d --build

# Stop the container
docker-compose down
```

## 📄 License

This is a personal portfolio repository. All rights reserved.
