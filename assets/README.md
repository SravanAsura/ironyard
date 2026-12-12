# IronYard Assets

This directory contains static assets for the app. Generate these before building:

## Required Assets

| File | Size | Purpose |
|------|------|---------|
| `icon.png` | 1024×1024 | App icon (all platforms) |
| `adaptive-icon.png` | 1024×1024 | Android adaptive icon foreground |
| `favicon.png` | 48×48 | Web favicon |
| `splash.png` | 1284×2778 | iOS splash / universal splash |
| `splash-dark.png` | 1284×2778 | Dark mode splash |
| `notification-icon.png` | 96×96 | Android notification icon (white/transparent) |
| `notification-sound.wav` | — | Custom notification sound |

## Generating Icons

Use [Expo's icon generator](https://expo.dev/icons) or create source assets with any design tool.

Recommended approach:
1. Design one master 1024×1024 icon (industrial gear/wrench on caution yellow #FFC107)
2. Use [appicon.co](https://appicon.co) or EAS to generate all sizes
3. For adaptive icon: foreground with transparent background, safe zone of 66%

## Fonts

Download and place font files here, then register in `app.json` plugins:
- `JetBrainsMono-Regular.ttf`
- `JetBrainsMono-Medium.ttf`
- `JetBrainsMono-SemiBold.ttf`
- `JetBrainsMono-Bold.ttf`
- `Inter-Regular.ttf`
- `Inter-Medium.ttf`
- `Inter-SemiBold.ttf`
- `Inter-Bold.ttf`

Source: [fonts.google.com/specimen/JetBrains+Mono](https://fonts.google.com/specimen/JetBrains+Mono), [fonts.google.com/specimen/Inter](https://fonts.google.com/specimen/Inter)

Note: The web build loads fonts from Google Fonts CDN automatically (see global.css). For native, add the expo-font plugin config with these files.
