# IronYard - Heavy Vehicle Booking Platform

A production-ready cross-platform application for booking heavy construction equipment (JCBs, tractors, lorries, excavators, cranes) with hourly/daily rental rates. Built with Expo React Native for iOS, Android, and Web.

## Features

### Core Marketplace
- **Three-sided platform**: Customers (B2B/B2C), Fleet Owners/Operators, Platform Admin
- **Equipment types**: JCB/Backhoe Loaders, Excavators, Tractors, Lorries/Tippers, Cranes, Bulldozers, Compactors, Graders, Loaders, Dump Trucks
- **Shift-based billing**: 8hr, 12hr, 24hr shifts with overtime calculations
- **Operator-included bookings**: All equipment comes with certified operators
- **Site check-in/out**: GPS-verified + photo documentation
- **Real-time tracking**: Live equipment location during active jobs

### Booking Flow
- 4-step wizard: Vehicle → Site → Schedule → Confirm
- Smart pricing with shift calculations
- Fuel & idle log tracking
- Project-based contracts with recurring bookings
- Downtime protection & dispute resolution

### Security & Compliance
- **Razorpay Escrow**: No card data stored, funds held until job completion
- **KYC Verification**: Aadhaar/PAN/GST for owners, identity for customers
- **DPDP Act Compliant**: Indian data protection law adherence
- **Immutable Audit Trails**: Append-only logs for all transactions
- **End-to-end Encryption**: S3 with signed URLs, TLS 1.3 everywhere

### Technical Architecture
- **Low-maintenance**: Modular monolith on managed PaaS (Railway/Render)
- **Single managed Postgres + PostGIS**: No K8s, Kafka, Redis at MVP
- **Expo React Native**: Single codebase for iOS, Android, Web
- **TypeScript**: Strict mode with full type coverage
- **Zustand + React Query**: Optimistic UI with server sync

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Expo 51 (React Native 0.74) |
| Language | TypeScript 5.5 (Strict) |
| Navigation | Expo Router v3 (File-based) |
| State | Zustand (Client) + React Query (Server) |
| Forms | React Hook Form + Zod |
| Styling | Custom Design System + CSS Variables |
| UI Components | Custom (Button, Card, Input, Select, Badge, Avatar, Modal, Toast) |
| Lists | FlashList (Optimized) |
| Icons | Lucide React Native + Ionicons |
| Fonts | JetBrains Mono + Inter |
| Maps | Google Maps (Platform-specific) |
| Payments | Razorpay (Escrow) |
| Auth | Phone OTP + Secure Store |
| Storage | AsyncStorage + Expo SecureStore |
| Notifications | Expo Notifications + Firebase (Web) |
| Analytics | Sentry + Mixpanel/Amplitude |

## Design System

**Industrial Theme**: Steel grays, caution yellow (#FFC107), earth tones
- **Typography**: JetBrains Mono (data/mono) + Inter (UI)
- **Components**: Card-based, high contrast, scanline texture
- **Responsive**: Mobile-first, desktop-optimized web
- **Accessibility**: WCAG AA, reduced motion, high contrast support

## Project Structure

```
ironyard-app/
├── app/                          # Expo Router pages
│   ├── (tabs)/                   # Main tab navigation
│   │   ├── index.tsx             # Home screen
│   │   ├── fleet.tsx             # Equipment marketplace
│   │   ├── jobs.tsx              # My bookings
│   │   └── profile.tsx           # User profile
│   ├── auth.tsx                  # Multi-step authentication
│   ├── booking/new.tsx           # 4-step booking wizard
│   ├── fleet/[id].tsx            # Vehicle detail
│   ├── sites/[id].tsx            # Site detail
│   ├── jobs/[id].tsx             # Job/booking detail
│   ├── chat/[id].tsx             # In-app chat
│   ├── dispute/new.tsx           # Dispute filing
│   ├── notifications.tsx         # Notifications center
│   ├── payouts.tsx               # Owner payouts
│   └── settings.tsx              # App settings
├── components/
│   └── ui/                       # Reusable UI components
├── hooks/
│   └── useTheme.ts               # Theme system
├── lib/
│   ├── api.ts                    # API layer (REST + WebSocket)
│   ├── query.ts                  # React Query hooks
│   └── platform.ts               # Platform utilities
├── store/
│   └── index.ts                  # Zustand stores + mock data
├── styles/
│   ├── theme.ts                  # Design tokens
│   ├── global.css                # Global styles (Native)
│   └── web.css                   # Web-specific responsive styles
├── providers/
│   └── index.tsx                 # React Query, Toast, Modal providers
├── types/
│   └── index.ts                  # TypeScript definitions
├── assets/                       # Static assets (icons, splash, fonts)
├── app.json                      # Expo config
├── app.config.js                 # Dynamic config with env support
├── eas.json                      # EAS Build profiles
├── tsconfig.json                 # TypeScript config
├── package.json                  # Dependencies
└── DEPLOYMENT.md                 # Deployment guide
```

## Getting Started

### Prerequisites
- Node.js 20+
- npm 10+
- Expo CLI: `npm install -g expo-cli`
- EAS CLI: `npm install -g eas-cli`
- iOS Simulator (Mac) / Android Studio

### Installation
```bash
# Clone and install
cd ironyard-app
npm install

# Configure environment
cp .env.example .env
# Edit .env with your values

# Start development
npx expo start

# Run on specific platforms
npx expo start --ios
npx expo start --android
npx expo start --web
```

### Development Commands
```bash
# Type checking
npm run typecheck

# Linting
npm run lint

# Format code
npm run format

# Run tests
npm test

# Generate types from API
npm run generate:types
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete deployment instructions.

### Quick Commands
```bash
# Development build (simulator/device)
eas build --profile development --platform all

# Preview build (internal testing)
eas build --profile preview --platform all

# Production build (stores)
eas build --profile production --platform all

# Web production
eas build --profile production-web --platform web

# Submit to stores
eas submit --platform ios --latest
eas submit --platform android --latest
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `EXPO_PUBLIC_API_URL` | Backend API base URL | Yes |
| `EXPO_PUBLIC_WS_URL` | WebSocket server URL | Yes |
| `EXPO_PUBLIC_MAPS_API_KEY` | Google Maps API key | Yes |
| `EXPO_PUBLIC_RAZORPAY_KEY_ID` | Razorpay publishable key | Yes |
| `EXPO_PUBLIC_SENTRY_DSN` | Sentry DSN | No |
| `APP_ENV` | Environment (development/preview/production) | Yes |

## Scripts

```json
{
  "start": "expo start",
  "android": "expo start --android",
  "ios": "expo start --ios",
  "web": "expo start --web",
  "typecheck": "tsc --noEmit",
  "lint": "eslint . --ext .ts,.tsx",
  "format": "prettier --write .",
  "test": "jest",
  "build:web": "expo export --platform web",
  "eas:build": "eas build",
  "eas:submit": "eas submit"
}
```

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

Proprietary - IronYard Technologies Pvt Ltd

## Support

- **Documentation**: [docs.ironyard.app](https://docs.ironyard.app)
- **Support**: support@ironyard.app
- **Sales**: sales@ironyard.app

---

**Built for Heavy Industry** 🏗️# Deployment trigger - Sun Dec 13 13:43:18 IST 2026
