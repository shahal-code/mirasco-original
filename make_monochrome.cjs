const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'src', 'index.css');
let css = fs.readFileSync(cssPath, 'utf8');

// Replace dark mode (default :root) variables
css = css.replace(/--primary: 42 55% 58%;/g, '--primary: 0 0% 100%;');
css = css.replace(/--primary-foreground: 240 12% 4%;/g, '--primary-foreground: 0 0% 0%;');
css = css.replace(/--accent: 42 55% 58%;/g, '--accent: 0 0% 100%;');
css = css.replace(/--accent-foreground: 240 12% 4%;/g, '--accent-foreground: 0 0% 0%;');
css = css.replace(/--ring: 42 55% 58%;/g, '--ring: 0 0% 100%;');
css = css.replace(/--gold: 42 55% 58%;/g, '--gold: 0 0% 100%;');
css = css.replace(/--gold-light: 42 65% 75%;/g, '--gold-light: 0 0% 80%;');
css = css.replace(/--gold-dark: 42 45% 40%;/g, '--gold-dark: 0 0% 60%;');
css = css.replace(/--glow-gold: 42 55% 58% \/ 0\.15;/g, '--glow-gold: 0 0% 100% / 0.15;');

css = css.replace(/--sidebar-primary: 42 55% 58%;/g, '--sidebar-primary: 0 0% 100%;');
css = css.replace(/--sidebar-ring: 42 55% 58%;/g, '--sidebar-ring: 0 0% 100%;');

// Replace light mode (.light) variables
css = css.replace(/--primary: 42 55% 45%;/g, '--primary: 240 12% 6%;');
css = css.replace(/--primary-foreground: 45 40% 98%;/g, '--primary-foreground: 0 0% 100%;');
css = css.replace(/--accent: 42 55% 45%;/g, '--accent: 240 12% 6%;');
css = css.replace(/--accent-foreground: 45 40% 98%;/g, '--accent-foreground: 0 0% 100%;');
css = css.replace(/--ring: 42 55% 45%;/g, '--ring: 240 12% 6%;');
css = css.replace(/--gold: 42 55% 45%;/g, '--gold: 240 12% 6%;');
css = css.replace(/--gold-light: 42 65% 65%;/g, '--gold-light: 240 12% 20%;');
css = css.replace(/--gold-dark: 42 45% 30%;/g, '--gold-dark: 240 12% 2%;');
css = css.replace(/--glow-gold: 42 55% 45% \/ 0\.1;/g, '--glow-gold: 240 12% 6% / 0.1;');

css = css.replace(/--sidebar-primary: 42 55% 45%;/g, '--sidebar-primary: 240 12% 6%;');
css = css.replace(/--sidebar-ring: 42 55% 45%;/g, '--sidebar-ring: 240 12% 6%;');

fs.writeFileSync(cssPath, css, 'utf8');
console.log("Monochrome theme applied.");
