const fs = require("fs");
const path = require("path");
const nunjucks = require("nunjucks");

// Configure Nunjucks
nunjucks.configure("src/templates", {
  autoescape: true,
});

// Pages to render
const pages = [
  { template: "index.njk", output: "dist/index.html", title: "Home" },
  { template: "about.njk", output: "dist/about.html", title: "About" },
  { template: "contact.njk", output: "dist/contact.html", title: "Contact" },
];

// Ensure dist folder exists
if (!fs.existsSync("dist")) {
  fs.mkdirSync("dist");
}

// Render each page
pages.forEach((page) => {
  const html = nunjucks.render(page.template, {
    title: page.title,
  });

  fs.writeFileSync(page.output, html);
  console.log(`✅ Generated: ${page.output}`);
});

// Copy assets (CSS, images)
const copyFolder = (src, dest) => {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  fs.readdirSync(src).forEach((file) => {
    const srcPath = path.join(src, file);
    const destPath = path.join(dest, file);

    if (fs.lstatSync(srcPath).isDirectory()) {
      copyFolder(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  });
};

// Copy assets
copyFolder("src/assets", "dist/assets");

console.log("🚀 Build completed successfully!");