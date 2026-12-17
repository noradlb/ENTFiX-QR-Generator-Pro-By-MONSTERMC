# ENTFiX QR Generator Pro

A fast, privacy-friendly QR code generator with full design control. It runs entirely in the browser: no backend, no build step, no tracking. The interface is in Arabic (RTL).

![ENTFiX QR Generator Pro screenshot](screenshot.png)

## Features

### 9 content types
| Type | What the QR code does |
|---|---|
| **Website URL** | Opens a link (adds `https://` automatically if missing) |
| **WhatsApp** | Opens a chat with a number, optionally with a pre-filled message (`wa.me`) |
| **Wi-Fi** | Connects to a network (WPA/WPA2/WPA3, WEP or open, hidden networks supported) |
| **Contact card** | Saves a contact (vCard 3.0: name, company, job title, phone, email, website, address) |
| **SMS** | Opens a text message to a number with optional content |
| **Email** | Opens a new email with recipient, subject and body |
| **Location** | Opens a place in Google Maps (works on all phones) or as a `geo:` URI (Android) |
| **App download** | Links to Google Play, the Apple App Store or the Microsoft Store |
| **Calendar event** | Adds an event via a Google Calendar link or a direct iCal `VEVENT` |

### Design
- Colors for dots, corner frames, corner centers and background, plus a transparent background option
- 6 dot styles and 6 corner styles
- 4 ready-made themes, all checked for scan contrast
- Adjustable size (200–1000 px) and margin
- Caption text that is included in the downloaded PNG and SVG files
- **Live scannability warnings** when colors are too light, inverted or low-contrast

### Logos
- Upload your own logo (automatically resized to keep things fast)
- Built-in library of 83 icons (social media, messaging, payments, apps, places and more)
- Error correction switches to level **H** automatically when a logo is added, so codes stay readable

### Export & convenience
- Download as **PNG** or **SVG**
- Copy the image to the clipboard (falls back to download on unsupported browsers)
- Design settings are saved automatically and restored on the next visit
- One-click reset to defaults
- Full **UTF-8 support**: Arabic and other non-Latin text is encoded correctly
- Responsive layout for desktop, tablet and phone

## Getting started

No installation is needed. Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

For features that require a secure context (such as **"Use my current location"**), serve it over `localhost` or HTTPS:

```bash
# Python
python3 -m http.server 8000

# or Node.js
npx serve .
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. Push the files to your repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site will be live at `https://<your-username>.github.io/<your-repo>/` within a minute or two.

GitHub Pages serves over HTTPS, so every feature works out of the box.

## Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl/Cmd + D` | Download PNG |
| `Ctrl/Cmd + Shift + D` | Download SVG |
| `Ctrl/Cmd + S` | Save design settings |
| `Esc` | Leave the current field |

## Project structure

```
├── index.html            # Page layout and forms
├── styles.css            # Styles (RTL, responsive)
├── qr-content-types.js   # Builds the data for each content type (URL, Wi-Fi, vCard, ...)
├── qr-generator.js       # QR rendering, themes, logos, export, settings
├── app.js                # App startup and keyboard shortcuts
└── screenshot.png        # Screenshot used in this README
```

## Built with

- [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) `1.9.2` — QR code rendering
- [Font Awesome Free](https://fontawesome.com/) `6.7.2` — interface and logo icons

Both are loaded from the [jsDelivr](https://www.jsdelivr.com/) CDN with pinned versions, so an internet connection is required.

## Browser support

Latest versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. Copying images to the clipboard depends on browser support; when it is unavailable, the image is downloaded instead.

## Privacy

Everything happens in your browser. The data you enter (Wi-Fi passwords, contact details, messages) is never sent to a server. Only your design settings are stored, in your browser's local storage.

## Tips for reliable scanning

- Use **dark dots on a light background**. Inverted codes (light on dark) fail on many phone scanners.
- Keep the logo at **35% or less** of the code size.
- Leave some margin around the code when printing.
- Always test-scan your code with a phone before printing or publishing it.

## License

Add your license here (for example, MIT) and include a matching `LICENSE` file.

Third-party notices:
- qr-code-styling is released under the MIT License.
- Font Awesome Free icons are licensed under CC BY 4.0, and its fonts under the SIL OFL 1.1.
- Brand icons are trademarks of their respective owners and are included for identification only.
