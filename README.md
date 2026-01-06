# Modern Portfolio / CV Website

A responsive, animated, and modern portfolio website template designed for developers. Built with pure HTML, CSS, and Vanilla JavaScript (ES6+).

## 🚀 Features

- **Modern UI**: Glassmorphism design with a clean, professional aesthetic.
- **Dark/Light Mode**: Persisted user preference using LocalStorage.
- **Animations**: Powered by **GSAP (GreenSock Animation Platform)** for high-performance scroll effects and sequencing.
- **Responsive**: Fully optimized for Mobile, Tablet, and Desktop.
- **Modular Code**: Clean separation of Logic (`main.js`), Theming (`theme.js`), and Animation (`animations.js`).
- **Dynamic Content**: Skills and Projects are injected via JavaScript, making it easy to upate data without touching HTML structure.

## 🛠 Tech Stack

- **HTML5**: Semantic structure.
- **CSS3**: CSS Variables, Flexbox, Grid, Glassmorphism utility classes.
- **JavaScript (ES6+)**: Modules for logic separation.
- **Libraries**:
    - [GSAP](https://greensock.com/gsap/) (Core + ScrollTrigger) for animations.
    - [Google Fonts](https://fonts.google.com/) (Outfit).
    - [Font Awesome](https://fontawesome.com/) for icons.

## 📂 Project Structure

```
/cv-website
│── index.html          # Main structure
│── css/
│   └── style.css       # All styles (Theming, Layout, Utilities)
│── js/
│   ├── main.js         # Data injection & UI interactions (Mobile menu)
│   ├── animations.js   # GSAP Animation logic
│   └── theme.js        # Dark/Light mode logic
│── assets/
│   └── images/         # Images directory
```

## 🎨 Customization

1. **Update Data**: Open `js/main.js` and modify the `skillsData` and `projectsData` objects.
2. **Update Content**: Edit text in `index.html` (Bio, Contact info).
3. **Change Colors**: Edit the CSS Variables in `:root` inside `css/style.css`.

## 📦 Deployment

### GitHub Pages
1. Initialize a git repository: `git init`.
2. Commit your files: `git add . && git commit -m "Initial commit"`.
3. Push to a GitHub repository.
4. Go to **Settings > Pages** and select the `main` branch as the source.

### Netlify
1. Drag and drop the `cv-website` folder onto the Netlify dashboard.
2. OR connect your GitHub repository for continuous deployment.
