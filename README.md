# BlindSpot

**The Simple Way to Hide What You Don't Want Seen**

BlindSpot is a lightweight, privacy-first desktop app that helps streamers, teachers, traders, programmers, and anyone sharing their screen instantly hide sensitive information with blackout or blur overlays.

![BlindSpot Demo](docs/demo.gif)

## 🎯 What It Does

Think of it as **digital sticky notes for your screen** — you simply drag a box over anything private, and that area disappears from your stream or recording. Viewers see a clean black or blurred block instead of passwords, account balances, messages, or confidential data.

## 💡 Why BlindSpot?

When people share their screen, there's always a risk of exposing something private:

- **Programmers** pause streams before opening `.env` files
- **Traders** avoid showing account balances
- **Teachers** worry about chat pop-ups during lessons
- **Support agents** need to hide customer data
- **Designers** want to protect client work

**BlindSpot removes that fear.** You just cover the private parts and keep working — no interruptions.

## ✨ Features

### Current (MVP)
- ✅ One-click blackout rectangles
- ✅ Hotkey toggle for quick hiding
- ✅ Move and resize masks
- ✅ Save/load mask layouts
- ✅ 100% local (no cloud, no data collection)
- ✅ Cross-platform: Windows, macOS, Linux

### Coming Soon
- 🔜 Blur mode
- 🔜 Multiple mask styles
- 🔜 Named presets ("Editor View", "Trading Setup")
- 🔜 OBS / Zoom integration guides
- 🔜 Custom mask colors and opacity

## 🚀 Quick Start

### Download & Install

**Windows**
```bash
# Download the .msi installer
# Run and follow installation prompts
```

**macOS**
```bash
# Download the .dmg file
# Drag BlindSpot to Applications
```

**Linux**
```bash
# Download the .AppImage or .deb
chmod +x BlindSpot.AppImage
./BlindSpot.AppImage
```

### Usage

1. **Launch BlindSpot**
2. **Click "Create Mask"** to add a blackout rectangle
3. **Drag and resize** to cover sensitive areas
4. **Save your layout** for reuse
5. **Start streaming/recording** — viewers won't see what's behind the mask

**Pro Tip:** Set up a hotkey (Ctrl+Shift+B) to quickly toggle masks on/off.

## 🛠️ Tech Stack

- **Frontend:** React + TypeScript + Tailwind CSS
- **Backend:** Tauri + Rust
- **Build:** Vite
- **Package Manager:** pnpm

## 🔒 Privacy Promise

**Everything runs locally. Nothing leaves your computer.**

- No cloud services
- No telemetry or tracking
- No accounts or sign-ups
- Your data stays yours

## 🏗️ Development

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Rust](https://rustup.rs/)
- [pnpm](https://pnpm.io/) (or npm/yarn)

### Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/blindspot.git
cd blindspot

# Install dependencies
pnpm install

# Run in development mode
pnpm tauri dev

# Build for production
pnpm tauri build
```

### Project Structure
```
blindspot/
├── src/                    # React frontend
│   ├── App.tsx            # Main UI component
│   ├── main.tsx           # Entry point
│   └── components/        # UI components
├── src-tauri/             # Rust backend
│   ├── src/
│   │   ├── main.rs       # Tauri app logic
│   │   └── lib.rs        # Shared library code
│   ├── Cargo.toml        # Rust dependencies
│   └── tauri.conf.json   # Tauri configuration
├── package.json           # Node dependencies
└── vite.config.ts        # Vite configuration
```

### Available Scripts
```bash
pnpm dev          # Start Vite dev server
pnpm build        # Build frontend for production
pnpm tauri dev    # Run app in development mode
pnpm tauri build  # Build production installers
```

## 🎨 Use Cases

### For Streamers
Hide API keys, credentials, and personal info while coding live on Twitch/YouTube.

### For Traders
Share chart analysis without revealing account balances or positions.

### For Teachers
Present lessons without exposing student data or personal notifications.

### For Support Teams
Help customers via screen share while protecting sensitive account details.

### For Designers
Demo work to clients without revealing other projects or proprietary assets.

## 🗺️ Roadmap

**Phase 1: MVP** ✅ (In Progress)
- Basic blackout masks
- Save/load layouts
- Hotkey support

**Phase 2: Enhancement**
- Blur mode
- Custom styles and colors
- Multiple named presets

**Phase 3: Integration**
- OBS plugin
- Zoom/Teams compatibility guides
- Browser extension (optional)

**Phase 4: Advanced**
- AI-powered auto-masking (experimental)
- Multi-monitor advanced support
- Team/enterprise features

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Write clear commit messages
- Test on multiple platforms before submitting
- Update documentation for new features

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Tauri](https://tauri.app/)
- UI powered by [React](https://react.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## 📧 Contact & Support

- **Issues:** [GitHub Issues](https://github.com/yourusername/blindspot/issues)
- **Discussions:** [GitHub Discussions](https://github.com/yourusername/blindspot/discussions)
- **Email:** support@blindspot.app (coming soon)

## ⭐ Star History

If BlindSpot helps you stream or share your screen with confidence, give us a star! ⭐

---

**BlindSpot** — Share your screen, not your secrets.