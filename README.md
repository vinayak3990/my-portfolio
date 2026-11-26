# Vinayak Maskar — Portfolio

A responsive React + Vite portfolio for a Java Full Stack Developer. Includes animated section reveals, smooth scrolling, a responsive navigation menu, project slider, theme toggle, skill filters, and contact links.

## Run locally (Windows PowerShell)

```powershell
cd D:\vinayak-portfolio
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```powershell
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Deploy on Vercel

1. Create a GitHub repository named `vinayak-portfolio`.
2. From this folder run:

```powershell
git init
git add .
git commit -m "Create portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/vinayak-portfolio.git
git push -u origin main
```

3. Sign in at https://vercel.com/ using GitHub and import the repository.
4. Use framework preset **Vite**, build command `npm run build`, output directory `dist`.
5. Deploy.

## Personalization checklist

- Replace `YOUR_LINKEDIN_URL` and `YOUR_GITHUB_URL` in `src/data.js`.
- Add your real portrait as `public/profile.jpg` if desired; current hero uses a designed initials avatar.
- Add your actual resume PDF as `public/resume.pdf` to activate the Download Resume link.
- Add real repository/demo URLs to each project in `src/data.js`.
- Verify course names, dates, and all project claims before publishing.
- The contact button uses a prefilled email draft; no backend or third-party form service is required.

## Accuracy notes

This portfolio only uses details supplied in the conversation. No project deployment URLs, repository URLs, certificate IDs, or unverified achievements have been invented. Skills such as Angular are not included because practical experience was not established.
