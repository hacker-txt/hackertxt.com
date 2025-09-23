# hackertxt.com - Copilot Instructions

**ALWAYS follow these instructions first** and only fallback to additional search and context gathering if the information here is incomplete or found to be in error.

hackertxt.com is a Next.js 13.5.1 TypeScript web application that provides tools and documentation for generating hacker.txt files - standardized security testing boundary files. The app includes a documentation site, an interactive generator, and is deployed on Cloudflare Pages.

## Working Effectively

### Bootstrap and Setup
- `npm install` -- installs dependencies (takes ~1 minute, no issues expected)
- **CRITICAL NETWORK LIMITATION**: Google Fonts cannot be fetched in sandboxed environments - this causes build failures but does NOT affect development server functionality

### Development Server
- **ALWAYS run development server for testing**: `npm run dev` -- starts on http://localhost:3000 (ready in ~2 seconds)
- Development server works despite Google Fonts issues - all functionality is available
- **NEVER CANCEL** the dev server - let it run for the full duration of your work

### Build Process
- `npm run build` -- **FAILS in sandboxed environments** due to Google Fonts network restrictions (takes ~10 seconds to fail)
- `npm run pages:build` -- **FAILS for same reason** (Cloudflare Pages build, takes ~10 seconds to fail)
- **DO NOT attempt to fix font issues** - this is a known limitation in sandboxed environments
- **Build works in normal environments** - the failure is environment-specific, not code-specific

### Linting
- `npm run lint` -- checks code quality (takes ~5 seconds)
- **EXPECTED**: Minor ESLint warnings about unescaped quotes in JSX - these are acceptable in this codebase
- **ALWAYS run linting** before completing work to ensure code quality

## Validation Scenarios

**ALWAYS manually validate changes** by running through these complete user scenarios:

### Core Application Validation
1. **Homepage Test**:
   - Navigate to http://localhost:3000
   - Verify homepage loads with hacker.txt branding
   - Click "Generate hacker.txt" button -> should navigate to /generator
   - Click "View Specification" button -> should navigate to /docs

2. **Generator Functionality Test**:
   - Navigate to /generator
   - Modify "Testing Scope" field with test domain
   - Change "Allow Pentesting" dropdown
   - Add testing types (select "Allowed" for SQLi, "Disallowed" for DDoS)
   - **CRITICAL**: Verify generated hacker.txt updates in real-time in the right panel
   - Test "Copy to clipboard" button functionality
   - Test "Download file" button functionality

3. **Documentation Test**:
   - Navigate to /docs  
   - Verify documentation sidebar loads with categories
   - Click through different documentation sections
   - Verify markdown content renders correctly

### File Structure Validation
- **ALWAYS verify these key files exist** after making changes:
  - `/app/page.tsx` - Homepage
  - `/app/generator/page.tsx` - Generator tool
  - `/app/docs/page.tsx` - Documentation
  - `/lib/parser.ts` - Core hacker.txt parsing logic
  - `/lib/generator-schema.json` - Generator configuration
  - `/content/docs/*.md` - Documentation content

## Common Tasks

### Key Project Structure
```
/
├── app/                    # Next.js 13 app directory
│   ├── page.tsx           # Homepage
│   ├── layout.tsx         # Root layout with fonts (causes build issues)
│   ├── generator/         # Interactive hacker.txt generator
│   ├── docs/              # Documentation pages
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # Reusable React components
├── lib/                   # Core utilities and parsers
│   ├── parser.ts          # hacker.txt parsing logic
│   └── generator-schema.json # Generator form configuration
├── content/docs/          # Markdown documentation files
├── package.json           # Dependencies and scripts
├── next.config.mjs        # Next.js configuration with Cloudflare setup
├── tailwind.config.ts     # Tailwind CSS configuration
└── wrangler.jsonc         # Cloudflare Pages deployment config
```

### Dependencies and Technologies
- **Frontend**: Next.js 13.5.1, React 18.2.0, TypeScript 5.2.2
- **Styling**: Tailwind CSS 3.3.3, Radix UI components, Lucide icons
- **Forms**: React Hook Form with Zod validation
- **Content**: Gray Matter for markdown processing
- **Deployment**: Cloudflare Pages via @cloudflare/next-on-pages
- **Node.js version**: Compatible with Node 18+ (uses modern ES modules)

### Generator Schema Structure
The generator uses `/lib/generator-schema.json` to define form fields and testing types in categories:
- **Basic Configuration**: Allow Pentesting, Testing Scope, Testing Window
- **Testing Types**: Organized by categories (Injection, Authentication, Infrastructure, etc.)
- **Contact Information**: Security Contact, Bug Bounty URL
- **Disclosure Policy**: Timeline and Legal Notice
- **Domain-Specific Rules**: Override rules for specific domains

### Parser Logic
`/lib/parser.ts` handles:
- Parsing existing hacker.txt files into structured data
- Zod schema validation for type safety
- Support for global and domain-specific rules
- Testing types configuration with allowed/disallowed states

## Known Issues and Workarounds

### Google Fonts Build Failure
- **Issue**: `next/font/google` fails to fetch JetBrains Mono in sandboxed environments
- **Impact**: `npm run build` and `npm run pages:build` fail
- **Workaround**: Use development server (`npm run dev`) for all testing - it works perfectly
- **DO NOT**: Attempt to modify font configuration - it works in production environments

### ESLint Warnings
- **Issue**: Minor warnings about unescaped quotes in JSX strings
- **Impact**: Non-blocking warnings in `npm run lint`
- **Status**: Acceptable - these are minor formatting issues that don't affect functionality

### React Hydration Warnings in Development
- **Issue**: Console warnings about text content mismatch during hydration
- **Impact**: Warnings in browser console when using `npm run dev` - does not affect functionality
- **Status**: Expected in development mode - not present in production builds

### Network Restrictions
- **Issue**: Limited external network access in sandboxed environments
- **Impact**: Cannot fetch external fonts or make external API calls during build
- **Workaround**: All core functionality works in development mode

## Timeout Guidelines

**MEASURED TIMES FROM VALIDATION**:
- **npm install**: ~20-60 seconds (NEVER CANCEL - set timeout to 3 minutes)
- **Development server startup**: ~3 seconds (NEVER CANCEL - set timeout to 30 seconds)
- **npm run lint**: ~3 seconds (NEVER CANCEL - set timeout to 30 seconds)
- **Build attempts**: ~10 seconds (will fail due to network restrictions)
- **Page load testing**: <2 seconds per page (NEVER CANCEL - set timeout to 30 seconds)

## Making Changes

### When modifying the generator:
1. Check `/lib/generator-schema.json` for form field definitions
2. Update `/app/generator/page.tsx` for UI changes
3. Verify parser logic in `/lib/parser.ts` handles new fields
4. **ALWAYS test the complete generation workflow**

### When modifying documentation:
1. Edit markdown files in `/content/docs/`
2. Check `/lib/docs.ts` for documentation processing logic
3. Verify sidebar navigation updates correctly
4. **ALWAYS check both sidebar and content rendering**

### When modifying parsing logic:
1. Update `/lib/parser.ts` with new parsing rules
2. Update Zod schema for type safety
3. Test with various hacker.txt file formats
4. **ALWAYS test both valid and invalid input handling**

## Production Deployment

- **Platform**: Cloudflare Pages
- **Build command**: `npm run pages:build` (works in production with network access)
- **Output directory**: `.vercel/output/static`
- **Node.js compatibility**: Enabled via wrangler.jsonc
- **Domain**: hackertxt.com (configured in Cloudflare)

The application builds and deploys successfully in production environments where Google Fonts can be fetched. The sandboxed development environment limitations do not affect production deployment.