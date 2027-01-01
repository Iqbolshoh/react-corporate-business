# 🏢 React Corporate Business

A polished, responsive **corporate consulting website** built with **React 19**, **Vite** and **Tailwind CSS v4**. 🚀 It has a bold landing page with services and metrics, an About page with the company story, values and leadership team, a sticky navbar, a rich footer and a friendly 404 page, all routed on the client with React Router.

<p align="left">
  <img src="https://img.shields.io/badge/React-19-61DAFB.svg?style=for-the-badge&logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-8-646CFF.svg?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/React_Router-7-CA4245.svg?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router 7">
  <img src="https://img.shields.io/badge/Icons-Lucide-F56565.svg?style=for-the-badge" alt="Lucide icons">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🧭 Pages](#-pages)
- [🚀 Getting Started](#-getting-started)
- [📦 Deployment](#-deployment)
- [🎨 Customizing](#-customizing)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🏠 **Landing page** with a gradient hero, trust metrics, floating stat cards and two call-to-action buttons.
- 💼 **Services grid**: three image cards (Strategic Planning, Market Expansion, Corporate Finance) with a key figure on each.
- 👥 **About page** with a stats row, a CEO quote, a milestone timeline, four core values and the leadership team.
- 🧭 **Sticky navbar** that turns solid with a shadow once you scroll, and highlights the active page.
- 📱 **Mobile menu** with an animated open/close toggle, down to 390 px wide.
- 🦶 **Rich footer** with expertise and firm links, the headquarters address, a phone link, an e-mail link and legal links.
- 🔀 **Client-side routing** with React Router: every page change starts at the top.
- 🚫 **404 page** for unknown addresses, with a way back home.
- ✨ **Subtle motion**: an animated gradient headline and a gently floating card, switched off for users who prefer reduced motion.
- ⚡ **Fast build**: Vite with the official Tailwind CSS v4 plugin, no extra CSS files to maintain.

## 📸 Screenshots

### 🏠 Home

| Hero | Services |
| :---: | :---: |
| ![Home hero](./screenshots/01-home-hero.webp) | ![Services](./screenshots/02-home-services.webp) |

| Call to action | Navbar after scrolling |
| :---: | :---: |
| ![Home call to action](./screenshots/03-home-cta.webp) | ![Scrolled navbar](./screenshots/04-navbar-scrolled.webp) |

![Footer](./screenshots/05-footer.webp)

### 👥 About

| Hero and stats | Story and milestones |
| :---: | :---: |
| ![About hero](./screenshots/06-about-hero.webp) | ![Story and milestones](./screenshots/07-about-story.webp) |

| Leadership team | Call to action |
| :---: | :---: |
| ![Leadership team](./screenshots/08-about-leadership.webp) | ![About call to action](./screenshots/09-about-cta.webp) |

### 🚫 404 and 📱 other screens

| 404 page | Tablet (768 px) |
| :---: | :---: |
| ![404 page](./screenshots/10-not-found.webp) | ![Tablet home](./screenshots/11-tablet-home.webp) |

| Mobile home | Mobile menu | Mobile about | Mobile 404 |
| :---: | :---: | :---: | :---: |
| ![Mobile home](./screenshots/12-mobile-home.webp) | ![Mobile menu](./screenshots/13-mobile-menu.webp) | ![Mobile about](./screenshots/14-mobile-about.webp) | ![Mobile 404](./screenshots/15-mobile-not-found.webp) |

<details>
<summary>🖼 Full-page captures (desktop and mobile)</summary>

#### Home, desktop

![Home full page, part 1](./screenshots/16-home-full-1.webp)
![Home full page, part 2](./screenshots/16-home-full-2.webp)

#### About, desktop

![About full page, part 1](./screenshots/17-about-full-1.webp)
![About full page, part 2](./screenshots/17-about-full-2.webp)

#### Home, mobile

| Part 1 | Part 2 | Part 3 |
| :---: | :---: | :---: |
| ![Mobile home, part 1](./screenshots/18-mobile-home-full-1.webp) | ![Mobile home, part 2](./screenshots/18-mobile-home-full-2.webp) | ![Mobile home, part 3](./screenshots/18-mobile-home-full-3.webp) |

#### About, mobile

| Part 1 | Part 2 | Part 3 | Part 4 |
| :---: | :---: | :---: | :---: |
| ![Mobile about, part 1](./screenshots/19-mobile-about-full-1.webp) | ![Mobile about, part 2](./screenshots/19-mobile-about-full-2.webp) | ![Mobile about, part 3](./screenshots/19-mobile-about-full-3.webp) | ![Mobile about, part 4](./screenshots/19-mobile-about-full-4.webp) |

</details>

## 🧭 Pages

| Path | Page | What is on it |
| --- | --- | --- |
| `/` | 🏠 Home | Hero, trust metrics, services grid, call to action |
| `/about` | 👥 About Us | Stats, CEO quote, milestones, core values, leadership team, call to action |
| anything else | 🚫 Not found | 404 message and a "Back to Home" link |

## 🚀 Getting Started

### ✅ Requirements

- 🟢 **Node.js 20.19+ or 22.12+** (required by Vite 8)
- 📦 **npm**

### 🛠 Run it locally

```bash
git clone https://github.com/Iqbolshoh/react-corporate-business.git
cd react-corporate-business
npm ci
npm run dev
```

Then open the address Vite prints (usually `http://localhost:5173`).

### 📜 Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | ⚡ Start the Vite dev server with hot reload |
| `npm run build` | 📦 Build the production bundle into `dist/` |
| `npm run preview` | 👀 Serve the built `dist/` folder locally |
| `npm run lint` | 🧹 Run ESLint over the project |

## 📦 Deployment

`npm run build` writes a static site to `dist/`. Because routing happens in the browser, the server must send `index.html` for every path that is not a real file, otherwise opening `/about` directly returns a server 404:

- 🌐 **Nginx:** `try_files $uri $uri/ /index.html;`
- ▲ **Vercel / Netlify:** add a rewrite of `/*` to `/index.html`.
- 👀 **Local check:** `npm run preview` already does this.

## 🎨 Customizing

- 📝 **Content** lives in plain arrays at the top of each page (`services`, `metrics`, `team`, `values`, `milestones`), so you can change text, figures and images without touching the layout.
- 🧭 **Navigation links** are in the `navigationLinks` array in `src/components/Navbar.jsx`. Add a `<Route>` in `src/App.jsx` for every new page.
- 🖼 **Images** are loaded from Unsplash URLs. Swap them for your own files in `public/` for production use.
- 🎞 **Animations** (`animate-gradient`, `animate-bounce-gentle`) are defined in `src/index.css`.

## 🗂 Structure

```
react-corporate-business/
├── public/
│   └── favicon.ico
├── screenshots/            # README images (WebP)
├── src/
│   ├── components/
│   │   ├── Footer.jsx      # brand, link columns, contact block, legal strip
│   │   ├── Navbar.jsx      # sticky navbar + mobile menu
│   │   └── ScrollToTop.jsx # resets the scroll position on route change
│   ├── pages/
│   │   ├── Home.jsx        # hero, metrics, services, call to action
│   │   ├── About.jsx       # stats, story, values, leadership, call to action
│   │   └── NotFound.jsx    # 404 page
│   ├── App.jsx             # router + layout
│   ├── index.css           # Tailwind import + custom animations
│   └── main.jsx            # React entry point
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

## 🛠 Tech Stack

- ⚛️ **React 19**: components and hooks
- ⚡ **Vite 8**: dev server and production build
- 🎨 **Tailwind CSS 4** via `@tailwindcss/vite`: utility-first styling
- 🔀 **React Router 7**: client-side routing
- 🖌 **Lucide React**: icons
- 🧹 **ESLint 10** with the React Hooks and React Refresh plugins

## 🤝 Contributing

Contributions are welcome! 🎯 Some ideas:

- 📨 A contact page with a form, wired to the "Get in Touch" buttons
- 🗂 Dedicated service and case-study pages
- 🌍 Multi-language support
- 🌙 A dark mode

Fork the repo, create a branch, commit your change and open a pull request.

## 📄 License

This project is released under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
