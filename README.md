# Echo Interactive Demo

An interactive iPhone 16 Pro simulation built with HTML, CSS, and JavaScript. This project is PWA-ready and can be installed on mobile devices.

## 📂 Project Structure

```
demo/
├── index.html          # Main entry point
├── manifest.json       # PWA configuration
├── sw.js               # Service Worker for offline support
└── assets/
    ├── css/
    │   └── style.css   # All styles and animations
    ├── js/
    │   └── script.js   # Logic and interactivity
    └── images/         # Icons, logos, and wallpapers
```

## 🚀 How to Deploy

To host this project online so you can install it on your iPhone, you can use any static site hosting service. Here are a few recommended options:

### Option 1: Vercel (Recommended)
1. Upload this folder to a GitHub repository.
2. Go to [Vercel](https://vercel.com) and sign up.
3. Import your GitHub repository.
4. Vercel will automatically detect the project. Click **Deploy**.
5. Once deployed, you will get a URL (e.g., `https://echo-demo.vercel.app`).

### Option 2: Netlify
1. Drag and drop the `demo` folder into [Netlify Drop](https://app.netlify.com/drop).
2. Wait for the upload to finish.
3. You will get a live link immediately.

### Option 3: GitHub Pages
1. Push this code to a GitHub repository.
2. Go to **Settings** > **Pages**.
3. Select the `main` branch and `/root` (or `/demo` if inside a subfolder) as the source.
4. Click **Save**.

## 📱 How to Install on iPhone

1. Open the deployed website URL in **Safari**.
2. Tap the **Share** button (box with an arrow pointing up).
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add**.
5. The app will appear on your home screen and open in full-screen mode.
