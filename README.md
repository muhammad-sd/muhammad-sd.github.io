# Md Shahadat Hossain — Personal Portfolio Website


## 📁 File Structure

```
├── index.html          ← Main page (edit content here)
├── css/
│   └── style.css       ← All styles (colours, fonts, layout)
├── js/
│   └── main.js         ← Scroll effects, animations
├── images/
│   ├── shahadat.jpg    ←  PHOTO HERE (portrait, ~600×750px)
│   └── hero-bg.jpg     ← HERO BACKGROUND HERE (ocean/fieldwork, landscape)
└── README.md           ← This file
```

---

### `images/shahadat.jpg` — portrait photo
- **Recommended size:** 600 × 750 px (portrait/vertical)
- **Format:** JPG or PNG
- Used in the About section

### `images/hero-bg.jpg` — Hero background
- **Recommended size:** 1920 × 1080 px or wider (landscape)
- **Format:** JPG (keep under 500 KB for performance)
- Best options: ocean photo, research vessel shot, satellite imagery
- Free ocean photos: [Unsplash – ocean](https://unsplash.com/s/photos/ocean)

---

## 🎨 Customising Colours

All colours are defined as CSS variables at the top of `css/style.css`:

```css
:root {
  --deep:    #0a1628;   /* Page background */
  --navy:    #0d2244;   /* Alternate section background */
  --ocean:   #0e4d78;
  --teal:    #1a7a8a;   /* Accent / timeline dots */
  --seafoam: #4db8c8;   /* Primary accent (links, headings) */
  --sand:    #e8dcc8;   /* Warm highlight */
  --mist:    #c8dde6;   /* Body text on dark backgrounds */
}
```

---

## ✏️ Editing Content

All research, publications, awards, and experience are in `index.html`.
Each section is clearly commented — search for section names like `<!-- ============ Publications ============ -->`.

---
---

Built with HTML, CSS, and vanilla JavaScript. No frameworks required.

## Acknowledgments

The initial foundation of this website was generated with Claude Opus 5. From there, I extensively redesigned, expanded, and customized it to reflect my own vision, content, and style. Many features, layouts, and refinements were developed through iterative collaboration with ChatGPT and the free version of Gemini, followed by substantial manual editing and implementation