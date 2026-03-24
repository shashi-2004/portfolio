# My Portfolio

A modern, responsive developer portfolio built as a pure static website using HTML, CSS, and vanilla JavaScript.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- tsParticles (CDN)

## Features

- Responsive dark-themed portfolio UI
- Animated particle background
- About, Skills, Projects, Certificates, Coding Profiles, Achievements, Education, Resume, and Contact sections
- Smooth scrolling navigation
- Dark and light mode toggle with localStorage
- Downloadable resume
- External links for projects, coding profiles, and certificates

## Project Structure

```text
project-root/
+-- index.html
+-- assets/
¦   +-- images/
¦   ¦   +-- certificates/
¦   ¦   +-- codingicons/
¦   ¦   +-- projects/
¦   ¦   +-- skills/
¦   ¦   +-- profile.jpg
¦   +-- resume/
¦   ¦   +-- resume.pdf
¦   +-- icons/
+-- css/
¦   +-- style.css
+-- js/
¦   +-- script.js
+-- README.md
```

## Run Locally

1. Download or clone the repository.
2. Open `index.html` directly in a browser.

## Deployment

### GitHub Pages

1. Push the project to a GitHub repository.
2. Keep `index.html` in the repository root.
3. Enable GitHub Pages from the repository settings.
4. Select the main branch and root folder as the source.

### Vercel

1. Import the repository into Vercel.
2. Use the default static site settings.
3. Deploy with `index.html` as the root entry point.

### Netlify

1. Import the repository into Netlify or drag and drop the project folder.
2. No build command is required.
3. Publish the root folder containing `index.html`.

## Notes

- All asset paths are relative for local and hosted compatibility.
- This project has no backend dependencies and is ready for static deployment.
