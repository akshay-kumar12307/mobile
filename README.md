# 📱 Mobile Service Shop Website

A modern and responsive **Mobile Service Shop website** built using **Nunjucks templating engine** and **Vite**. This project provides a clean UI for showcasing mobile repair services, client feedback, and contact details.

---

## 🚀 Features

* 📱 Mobile service-based UI (Screen, Battery, Accessories)
* 🎨 Clean and responsive design
* ⚡ Fast development using Vite
* 🧩 Templating with Nunjucks (reusable components)
* 📄 Multiple pages:

  * Home
  * About
  * Contact
* 🖼️ Image carousel
* 📩 Contact form UI

---

## 🛠️ Tech Stack

* HTML5
* CSS3
* JavaScript
* Nunjucks (Template Engine)
* Vite (Build Tool)

---

## 📂 Project Structure

```
mobile_service_shop/
│
├── src/
│   ├── assets/
│   │   ├── css/
│   │   └── images/
│   │
│   ├── templates/
│   │   ├── base.njk
│   │   ├── index.njk
│   │   ├── about.njk
│   │   ├── contact.njk
│   │   └── partials/
│   │       ├── navbar.njk
│   │       └── footer.njk
│
├── dist/                # Generated HTML files
├── render.cjs           # Nunjucks render script
├── vite.config.js
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone https://akshay-kumar12307.github.io/mobile/
cd mobile-service-shop
```

### 2. Install dependencies

```
npm install
```

---

## ▶️ Run the Project

```
npm run dev
```

Then open:

```
http://localhost:5173/dist/index.html
```

---

## 🏗️ Build for Production

```
npm run build
```

---

## 🌐 Deployment

### Vercel (Recommended)

* Build Command: `npm run build`
* Output Directory: `dist`

### GitHub Pages

* Upload contents of `dist` folder

---

## 📌 Notes

* `.njk` files are compiled into `.html` using `render.cjs`
* Vite does not natively support Nunjucks, so a render step is required
* Always run the build before deployment

---

## 👨‍💻 Author

Akshay Kumar  
Email: akshaykumartammisetti@gmail.com
---

## ⭐ Acknowledgment

This project was created as part of a **web development / cloud computing task** to demonstrate templating and deployment skills.

---

## 📬 Contact

For any queries or collaboration:

📧 Email: [akshaykumartammisetti@gmail.com](mailto:your-email@gmail.com)

---
