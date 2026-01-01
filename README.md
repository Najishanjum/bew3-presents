# Web3 Events - Modern Decentralized Events Platform

A modern, Web3-themed events website inspired by College.xyz, featuring a minimalist brutalist design with neon accents, smooth animations, and a developer-first aesthetic.

## 🎨 Design Features

- **Brutalist Layout**: Clean, boxy card-based design with thick black borders
- **Grid Background**: Subtle animated grid pattern across the entire page
- **Neon Accents**: Vibrant green, cyan, purple, and yellow highlights
- **Bold Typography**: Space Grotesk for headings, JetBrains Mono for metadata
- **Smooth Animations**: Framer Motion powered hover effects and page transitions
- **Web3 Aesthetic**: Terminal/hacker-inspired design perfect for blockchain communities

## 🚀 Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Modern SVG icons

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 Features

- **Sticky Navigation**: Top navigation bar with profile dropdown
- **Event Cards**: Beautiful cards with banner images, metadata, and status badges
- **Responsive Design**: Mobile-first approach with breakpoints for all devices
- **Animations**: Page load fade-ins, hover effects, and micro-interactions
- **Status Badges**: ATTENDING and PLANNING badges with neon colors
- **External Links**: Website buttons with icon animations

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
- `web3-bg`: Background color (#F7F7F7)
- `neon-green`, `neon-cyan`, `neon-purple`, `neon-yellow`: Accent colors

### Fonts
Fonts are loaded from Google Fonts in `app/layout.tsx`:
- Space Grotesk (primary)
- JetBrains Mono (secondary)

### Events Data
Edit the `events` array in `app/page.tsx` to add your own events.

## 📝 License

MIT License - feel free to use this for your own projects!

