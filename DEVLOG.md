# Development Log

## Day 1: Setup and Git (11 Dec 2026)

**Built**
- Vite + React project, folder structure, React Router with 4 placeholder pages
- CSS design tokens (variables.css) and global styles, mobile-first
- Sample store and 8 products with local images
- Git repository with small commits, pushed to GitHub

**Problems I hit**
1. `npm create vite` was cancelled because I typed a command at the "Ok to proceed?" prompt. Fix: answer prompts with only the answer (`y`), and type commands after setup finishes.
2. Two terminals ran the dev server at once. Fix: keep one terminal for `npm run dev` and open a second for other commands.
3. `git push` failed with "Repository not found" because I had not created the repository on GitHub yet. Fix: create an empty repo first (no README), then push.
4. PowerShell crashed (PSReadLine error) when I pasted many lines. Fix: paste commands one or two lines at a time.

**What I learned**
- How Vite scaffolds a project and what each generated file does
- How client-side routing works (`BrowserRouter`, `Routes`, `Link`)
- Why CSS variables make themes easy
- Why small, descriptive commits matter
- The difference between `public/` and `src/assets/`