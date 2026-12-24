# hackertxt.com - Copilot Instructions

**ALWAYS follow these instructions first** and only fallback to additional search and context gathering if the information here is incomplete or found to be in error.

hackertxt.com is a Next.js 13.5.1 TypeScript web application that provides tools and documentation for generating hacker.txt files - standardized security testing boundary files. The app includes a documentation site, an interactive generator, and is deployed on Vercel.

## Working Effectively

### Bootstrap and Setup
- `npm ci` -- installs the locked dependencies (takes ~1 minute, no issues expected)

### Development Server
- **ALWAYS run development server for testing**: `npm run dev` -- starts on http://localhost:3000 (ready in ~2 seconds)
- **NEVER CANCEL** the dev server - let it run for the full duration of your work

### Build Process
- `npm run build` -- production build with type checking (takes ~1 minute)
- Fonts are self-hosted through `@fontsource-variable/plus-jakarta-sans`, so the build needs no external network access

### Tests
- `npm run test` -- Jest unit and component tests in `__tests__/`

### Linting
- `npm run lint` -- checks code quality (takes ~5 seconds)
- Expect no warnings or errors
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
│   ├── layout.tsx         # Root layout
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
├── next.config.mjs        # Next.js configuration
├── tailwind.config.ts     # Tailwind CSS configuration
└── vercel.json            # Deployment config
```

### Dependencies and Technologies
- **Frontend**: Next.js 13.5.1, React 18.2.0, TypeScript 5.2.2
- **Styling**: Tailwind CSS 3.3.3, Radix UI components, Lucide icons
- **Forms**: React Hook Form with Zod validation
- **Content**: Gray Matter for markdown processing
- **Deployment**: Vercel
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
- Support for global and domain-specific rules. Settings a rule omits stay undefined and inherit the global value
- Rejecting unrecognized lines, so an import never silently drops part of a policy
- Testing types configuration with allowed/disallowed states

`policyFile` in `/lib/policy.ts` turns the structured data back into directives. Importing a file and exporting it must preserve its meaning.

## Timeout Guidelines

**MEASURED TIMES FROM VALIDATION**:
- **npm install**: ~20-60 seconds (NEVER CANCEL - set timeout to 3 minutes)
- **Development server startup**: ~3 seconds (NEVER CANCEL - set timeout to 30 seconds)
- **npm run lint**: ~3 seconds (NEVER CANCEL - set timeout to 30 seconds)
- **Production build**: ~1 minute (set timeout to 5 minutes)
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

- **Platform**: Vercel, configured in `vercel.json`
- **Build command**: `npm run build`
- **Domain**: hackertxt.com
- GitHub Actions only lint, test and build
- The `pages:build`, `preview` and `deploy` scripts and `wrangler.jsonc` remain from an earlier Cloudflare Pages setup
