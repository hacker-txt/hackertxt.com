# hacker.txt

A standardized specification and generator for defining security testing boundaries on websites. The `hacker.txt` file helps organizations communicate what types of security testing are allowed, providing clear guidelines for ethical hackers and automated tools.

## 🎯 Project Overview

This project provides:

- **📚 Comprehensive Documentation** - Complete specification for the hacker.txt standard
- **🛠️ Interactive Generator** - Easy-to-use tool for creating compliant hacker.txt files  
- **🌐 Public Website** - Accessible documentation and resources at [hackertxt.com](https://hackertxt.com)
- **📋 Standard Format** - Structured directives for security testing communication

## 🚀 What is hacker.txt?

The `hacker.txt` file is placed in your website's root directory (e.g., `https://example.com/hacker.txt`) to communicate:

- **Testing Scope** - Which domains and subdomains can be tested
- **Allowed Methods** - What types of security testing are permitted
- **Testing Windows** - When testing is allowed (time restrictions)
- **Contact Information** - Where to report discovered vulnerabilities
- **Legal Boundaries** - Clear guidelines and protections for researchers

### Example hacker.txt file:

```txt
Allow-Pentesting: yes
Testing-Scope: example.com, *.example.com
Testing-Window: 00:00-06:00 UTC
Testing-Types: SQLi, XSS, CSRF, SSRF, IDOR, -DDoS
Security-Contact: security@example.com
Bug-Bounty: https://bugbounty.example.com
Responsible-Disclosure: 90 days
```

## 🛠️ Technology Stack

- **Framework**: [Next.js 13](https://nextjs.org/) with TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom design system
- **UI Components**: [Radix UI](https://radix-ui.com/) primitives
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: JetBrains Mono for the hacker aesthetic
- **Deployment**: [Cloudflare Pages](https://pages.cloudflare.com/)
- **Package Manager**: npm

## 📦 Installation & Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager

### Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/ulties/hackertxt.com.git
   cd hackertxt.com
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables (optional)**
   ```bash
   cp .env.example .env.local
   # Edit .env.local if you need Discord webhook integration
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧰 Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run test:ci` | Run tests for CI (no watch mode) |
| `npm run pages:build` | Build for Cloudflare Pages |
| `npm run preview` | Preview Cloudflare Pages build |
| `npm run deploy` | Deploy to Cloudflare Pages |

## 📁 Project Structure

```
hackertxt.com/
├── app/                    # Next.js app directory
│   ├── docs/              # Documentation pages
│   ├── generator/         # hacker.txt generator tool
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # Reusable UI components
├── content/               # Markdown documentation
│   └── docs/              # Specification documentation
├── lib/                   # Utility functions and schemas
├── hooks/                 # Custom React hooks
├── public/                # Static assets
└── styles/                # Global styles
```

## 📖 Key Features

### Generator Tool
- Interactive form-based generator
- Real-time preview of generated hacker.txt
- Support for multiple domains and complex rules
- Export and download functionality

### Documentation
- Complete specification reference
- Testing types and categories
- Multi-domain configuration
- Vulnerability reporting guidelines

### Modern Web Stack
- Server-side rendering with Next.js
- Responsive design with Tailwind CSS
- Accessible UI components
- Dark theme optimized for developers

## 🚢 Deployment

The project is configured for deployment on Cloudflare Pages:

1. **Build for Cloudflare Pages**
   ```bash
   npm run pages:build
   ```

2. **Deploy**
   ```bash
   npm run deploy
   ```

### Environment Configuration

- **Development**: Uses Next.js development server
- **Production**: Deployed on Cloudflare Pages with edge functions
- **Wrangler**: Configuration in `wrangler.jsonc`

## 🤝 Contributing

We welcome contributions to improve the hacker.txt specification and tooling:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Make your changes** following the existing code style
4. **Test your changes** (`npm run lint`, `npm run test`, and `npm run build`)
5. **Commit your changes** (`git commit -m 'Add amazing feature'`)
6. **Push to the branch** (`git push origin feature/amazing-feature`)
7. **Open a Pull Request**

### Development Guidelines

- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Ensure accessibility with Radix UI components
- Test changes across different screen sizes
- Update documentation for specification changes
- Write tests for new functionality
- Ensure all tests pass before submitting PRs

### Testing

This project uses Jest with Testing Library for unit and integration tests:

- **Run all tests**: `npm run test`
- **Run tests with coverage**: `npm run test:coverage`
- **Run tests in watch mode**: `npm run test:watch`

Tests are automatically run in CI/CD pipeline on pull requests.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Links

- **Live Website**: [hackertxt.com](https://hackertxt.com)
- **Generator Tool**: [hackertxt.com/generator](https://hackertxt.com/generator)
- **Documentation**: [hackertxt.com/docs](https://hackertxt.com/docs)
- **GitHub Repository**: [github.com/ulties/hackertxt.com](https://github.com/ulties/hackertxt.com)

## 🆘 Support

- **Issues**: Report bugs and feature requests on [GitHub Issues](https://github.com/ulties/hackertxt.com/issues)
- **Discussions**: Join conversations in [GitHub Discussions](https://github.com/ulties/hackertxt.com/discussions)
- **Security**: For security-related issues, please follow responsible disclosure

---

**Made with ❤️ for the security community**