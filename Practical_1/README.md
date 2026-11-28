# Practical 1 – GreenLeaf Organics

**Aim:** Create a semantic HTML5 homepage and prepare it for Git/GitHub version control.

## Files
- `index.html` – semantic webpage (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), metadata, form and table.
- `style.css` – page styling and mobile layout.
- `favicon.svg` – browser icon.

## Run
Open `index.html` in Chrome/Firefox or use VS Code Live Server.

## W3C validation
Open https://validator.w3.org/ and upload `index.html`. Correct any reported errors.

## Git and GitHub
```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
cd Practical-1_GreenLeaf-Organics
git init
git add .
git commit -m "Create semantic GreenLeaf homepage"
```
Create an empty repository on GitHub, then run (replace URL):
```bash
git branch -M main
git remote add origin https://github.com/USERNAME/greenleaf-organics.git
git push -u origin main
```
Verify files and commit history on GitHub.

## Viva / analysis answers
1. **Semantic vs non-semantic:** Semantic elements such as `header`, `nav`, `main` and `article` describe the meaning of content and help accessibility, search engines and maintenance. `div` and `span` have no meaning by themselves; use them as generic wrappers when no semantic element fits or when grouping is only for styling.
2. **Git collaboration:** Git records snapshots as commits, branches let developers work independently, and merges combine work. If edits overlap, Git reports a conflict; developers inspect both versions, choose or combine the correct code, then commit the resolution.
3. **Without semantic HTML:** Screen-reader navigation becomes less clear, code is harder to understand and maintain, and search engines receive fewer structural clues. Semantic markup does not guarantee ranking, but improves document structure and accessibility.
