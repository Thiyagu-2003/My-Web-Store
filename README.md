# BuildDrop — Personal Play Store Web Hub

A zero-build, static Play Store–style website for publishing all your Android APKs (ToolBox Pro, Pulse, Video Player, etc.) while keeping your **source code repositories 100% private**.

## How it works
1. Each **private** source repo builds signed split-per-ABI APKs in GitHub Actions and mirrors only the compiled APKs + release notes to a **public releases-only** repo (for example: `Thiyagu-2003/ToolBox-Pro-Releases`).
2. `store/index.html` automatically calls the GitHub Releases API for every app in `store/apps.json` and renders:
   - Latest version badge & release date
   - Smart recommended download button (`arm64-v8a`) + `armeabi-v7a` and `x86_64`
   - File sizes & live changelog (*What's New*)
   - Screenshot gallery, features, search & category filters, light/dark mode

## How to add a new app (10 seconds)
Open `store/apps.json` and append an entry to `"apps"`:

```json
{
  "id": "my-new-app",
  "name": "My New App",
  "tagline": "Short one-line pitch.",
  "category": "Media",
  "accent": "#8B5CF6",
  "icon": "video",
  "featured": false,
  "releasesRepo": "Thiyagu-2003/My-New-App-Releases",
  "packageId": "com.example.myapp",
  "minAndroid": "Android 7.0+",
  "privacyUrl": "",
  "description": "Full description of your app.",
  "features": ["Feature 1", "Feature 2"],
  "screenshots": [
    { "label": "Home Screen", "src": "./screenshots/my-app-1.png" }
  ]
}
```

Available built-in icons: `toolbox`, `pulse`, `video`, `default`.

## Free Hosting Options
- **Cloudflare Pages**: Create a Pages project pointing to the `store` folder (zero build command).
- **GitHub Pages**: Deploy the `store` folder in a public repo (e.g. `Thiyagu-2003/apps`).
- **Local preview**: Run `python -m http.server 8080` inside `store/` and open `http://localhost:8080`.
