# 📸 How to Add Your Photos and Audio

## 🎵 Adding Your Background Music

**Location:** `index.html` - Line 32-34

Replace this line:
```html
<source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg">
```

With your audio file:
```html
<source src="your-audio-file.mp3" type="audio/mpeg">
```

**Options:**
1. **Local file:** Put your audio file in the `valentine-proposal` folder and use:
   ```html
   <source src="romantic-song.mp3" type="audio/mpeg">
   ```

2. **Online URL:** If your audio is hosted online:
   ```html
   <source src="https://your-website.com/audio/romantic-song.mp3" type="audio/mpeg">
   ```

**Supported formats:** MP3, OGG, WAV

---

## 📷 Adding Your Photos

**Location:** `index.html` - Lines 44, 52, 60, 68, 76, 84

There are **6 photo slides**. Replace each `src` attribute with your photo.

### Option 1: Local Files (Recommended)

1. Create a folder called `images` inside `valentine-proposal`:
   ```
   valentine-proposal/
   ├── images/
   │   ├── photo1.jpg
   │   ├── photo2.jpg
   │   ├── photo3.jpg
   │   ├── photo4.jpg
   │   ├── photo5.jpg
   │   └── photo6.jpg
   ├── index.html
   ├── styles.css
   └── script.js
   ```

2. Replace the image sources in `index.html`:

   **Slide 1 (Line 44):**
   ```html
   <img src="images/photo1.jpg" alt="Romantic couple moment" loading="lazy">
   ```

   **Slide 2 (Line 52):**
   ```html
   <img src="images/photo2.jpg" alt="Romantic sunset" loading="lazy">
   ```

   **Slide 3 (Line 60):**
   ```html
   <img src="images/photo3.jpg" alt="Romantic couple" loading="lazy">
   ```

   **Slide 4 (Line 68):**
   ```html
   <img src="images/photo4.jpg" alt="Romantic hearts" loading="lazy">
   ```

   **Slide 5 (Line 76):**
   ```html
   <img src="images/photo5.jpg" alt="Romantic couple holding hands" loading="lazy">
   ```

   **Slide 6 (Line 84):**
   ```html
   <img src="images/photo6.jpg" alt="Romantic moment" loading="lazy">
   ```

### Option 2: Online URLs

If your photos are hosted online (Google Drive, Dropbox, etc.), use the full URL:

```html
<img src="https://your-photo-url.com/photo1.jpg" alt="Romantic couple moment" loading="lazy">
```

---

## ✏️ Customizing Captions (Optional)

You can also change the text that appears over each photo:

**Location:** `index.html` - Lines 46, 54, 62, 70, 78, 86

Example - Change "That perfect moment" to your own text:
```html
<span class="caption-line">Your custom caption here</span>
```

You can also change the emoji/heart next to each caption (lines 47, 55, 63, 71, 79, 87).

---

## 📝 Quick Summary

1. **Audio:** Replace line 33 in `index.html` with your audio file path
2. **Photos:** Replace lines 44, 52, 60, 68, 76, 84 with your photo paths
3. **Captions (optional):** Edit lines 46, 54, 62, 70, 78, 86 for custom text

---

## 💡 Tips

- **Photo size:** For best quality, use photos that are at least 1920px wide
- **File formats:** JPG, PNG, or WebP work best
- **File size:** Keep images under 2MB each for faster loading
- **Audio:** MP3 format is most compatible across browsers
- **Testing:** Open `index.html` in your browser to see your changes

---

## 🎯 Example File Structure

```
valentine-proposal/
├── images/
│   ├── couple-photo-1.jpg
│   ├── couple-photo-2.jpg
│   ├── couple-photo-3.jpg
│   ├── couple-photo-4.jpg
│   ├── couple-photo-5.jpg
│   └── couple-photo-6.jpg
├── romantic-music.mp3
├── index.html
├── styles.css
├── script.js
└── README.md
```

Then in `index.html`, use:
- `src="images/couple-photo-1.jpg"` for photos
- `src="romantic-music.mp3"` for audio

