# Electron Starter 🚀

<div align="center">

![Electron Starter Logo](resources/icon.png)

**A modern, production-ready Electron application template with React, TypeScript, and Tailwind CSS**

[![GitHub stars](https://img.shields.io/github/stars/fabwaseem/electron-starter?style=for-the-badge&logo=github)](https://github.com/fabwaseem/electron-starter/stargazers)
[![GitHub contributors](https://img.shields.io/github/contributors/fabwaseem/electron-starter?style=for-the-badge&logo=github)](https://github.com/fabwaseem/electron-starter/graphs/contributors)
[![GitHub forks](https://img.shields.io/github/forks/fabwaseem/electron-starter?style=for-the-badge&logo=github)](https://github.com/fabwaseem/electron-starter/network/members)
[![GitHub issues](https://img.shields.io/github/issues/fabwaseem/electron-starter?style=for-the-badge&logo=github)](https://github.com/fabwaseem/electron-starter/issues)
[![License](https://img.shields.io/github/license/fabwaseem/electron-starter?style=for-the-badge)](LICENSE)

[![Electron](https://img.shields.io/badge/Electron-37.2.3-47848F?style=for-the-badge&logo=electron)](https://electronjs.org/)
[![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript)](https://typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.11-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

</div>

## ✨ Features

- 🖥️ **Cross-platform** - Build for Windows, macOS, and Linux
- ⚡ **Modern Stack** - React 19, TypeScript, and Vite for lightning-fast development
- 🎨 **Beautiful UI** - Tailwind CSS 4 with shadcn/ui components
- 🔄 **Auto-updater** - Built-in update mechanism for seamless user experience
- 🛡️ **Type Safety** - Full TypeScript support across all processes
- 🔧 **Developer Experience** - Hot reload, ESLint, Prettier, and more
- 📦 **Production Ready** - Optimized builds with electron-builder

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/fabwaseem/electron-starter.git
   cd electron-starter
   ```
2. **Install dependencies**

   ```bash
   npm install
   ```
3. **Start development server**

   ```bash
   npm run dev
   ```

That's it! Your Electron app should now be running in development mode.

## 📁 Project Structure

```
electron-starter/
├── src/
│   ├── main/                 # Main process (Node.js)
│   │   └── index.ts         # Application entry point
│   ├── preload/             # Preload scripts (secure bridge)
│   │   ├── index.ts        # Preload implementation
│   │   └── index.d.ts      # Type definitions
│   └── renderer/            # Renderer process (React app)
│       ├── index.html      # HTML template
│       └── src/            # React application
│           ├── App.tsx     # Main component
│           ├── main.tsx    # React entry point
│           ├── components/ # UI components
│           ├── lib/        # Utilities
│           └── assets/     # Static assets
├── resources/               # App resources (icons, etc.)
├── build/                  # Build artifacts
└── dist/                   # Distribution files
```

## 🛠️ Available Scripts

### Development

```bash
npm run dev          # Start development server with hot reload
npm run start        # Preview production build
```

### Code Quality

```bash
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
npm run typecheck    # Type check all TypeScript files
```

### Building

```bash
npm run build        # Build for production
npm run build:win    # Build Windows executable (.exe)
npm run build:mac    # Build macOS application (.dmg)
npm run build:linux  # Build Linux application (.AppImage)
npm run build:unpack # Build without packaging (for testing)
```

## 🎨 Tech Stack

| Category                | Technology                                                          |
| ----------------------- | ------------------------------------------------------------------- |
| **Framework**     | [Electron](https://electronjs.org/)                                    |
| **Frontend**      | [React 19](https://reactjs.org/)                                       |
| **Language**      | [TypeScript](https://typescriptlang.org/)                              |
| **Build Tool**    | [Vite](https://vitejs.dev/) + [electron-vite](https://electron-vite.org/) |
| **Styling**       | [Tailwind CSS 4](https://tailwindcss.com/)                             |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://radix-ui.com/)   |
| **Icons**         | [Lucide React](https://lucide.dev/)                                    |
| **Linting**       | [ESLint](https://eslint.org/)                                          |
| **Formatting**    | [Prettier](https://prettier.io/)                                       |
| **Packaging**     | [electron-builder](https://electron.build/)                            |

## 🔧 Configuration

### Path Aliases

The project uses `@/` as an alias for `src/renderer/src/`:

```typescript
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
```

### Code Style

- Single quotes for strings
- No semicolons
- 100 character line width
- No trailing commas
- React JSX runtime (no React imports needed)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Electron](https://electronjs.org/) team for the amazing framework
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Vite](https://vitejs.dev/) team for the blazing fast build tool
- All contributors who help improve this template

## 📞 Support

If you have any questions or need help, please:

- 🐛 [Open an issue](https://github.com/fabwaseem/electron-starter/issues)
- 💬 [Start a discussion](https://github.com/fabwaseem/electron-starter/discussions)
- ⭐ Star this repository if you find it helpful!

---

<div align="center">

**Made with ❤️ by [Fab Waseem](https://github.com/fabwaseem)**

</div>

Built by [Waseem Anjum](https://fabwaseem.com).
