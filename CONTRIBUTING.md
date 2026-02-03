# Contributing to BlindSpot

First off, thank you for considering contributing to BlindSpot! 🎉

It's people like you that make BlindSpot such a great tool for privacy-conscious content creators and screen sharers.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Style Guidelines](#style-guidelines)
- [Testing Guidelines](#testing-guidelines)

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inspiring community for all. Please be respectful and constructive in all interactions.

### Our Standards

**Positive behavior includes:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what's best for the community
- Showing empathy towards others

**Unacceptable behavior includes:**
- Harassment, trolling, or discriminatory comments
- Publishing others' private information
- Other conduct which could reasonably be considered inappropriate

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates.

**When submitting a bug report, include:**
- **Clear title** - Descriptive and specific
- **Steps to reproduce** - What you did to encounter the bug
- **Expected behavior** - What should happen
- **Actual behavior** - What actually happens
- **Screenshots** - If applicable
- **Environment:**
  - OS (Windows/macOS/Linux version)
  - BlindSpot version
  - Hardware specs (if relevant)

**Example:**
```
Title: Mask disappears when switching monitors

Steps:
1. Create a mask on primary monitor
2. Drag window to secondary monitor
3. Mask stays on primary monitor instead of following

Expected: Mask should move with window
Actual: Mask stays in original position

Environment: Windows 11, BlindSpot v0.1.0, Dual 1080p monitors
```

### Suggesting Enhancements

We love feature requests! Before suggesting:
- Check if it's already been requested
- Ensure it aligns with BlindSpot's privacy-first mission

**Include in your suggestion:**
- **Use case** - Why is this needed?
- **Proposed solution** - How should it work?
- **Alternatives considered** - Other ways to solve this
- **Additional context** - Mockups, examples, etc.

### First Code Contribution

Unsure where to start? Look for issues labeled:
- `good first issue` - Simple tasks for newcomers
- `help wanted` - Issues where we need assistance
- `documentation` - Docs improvements needed

## Development Setup

### Prerequisites
```bash
# Install Node.js (v18+)
node --version

# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Install pnpm
npm install -g pnpm
```

### Setup Steps
```bash
# 1. Fork the repo on GitHub

# 2. Clone your fork
git clone https://github.com/YOUR-USERNAME/blindspot.git
cd blindspot

# 3. Add upstream remote
git remote add upstream https://github.com/original/blindspot.git

# 4. Install dependencies
pnpm install

# 5. Run development server
pnpm tauri dev
```

### Project Structure Overview
```
blindspot/
├── src/                      # React frontend
│   ├── components/          # Reusable UI components
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Helper functions
│   ├── types/               # TypeScript type definitions
│   ├── App.tsx              # Main application component
│   └── main.tsx             # Entry point
│
├── src-tauri/               # Rust backend
│   ├── src/
│   │   ├── main.rs         # Main Tauri application
│   │   ├── commands/       # Tauri command handlers
│   │   └── utils/          # Rust utility functions
│   ├── Cargo.toml          # Rust dependencies
│   └── tauri.conf.json     # Tauri configuration
│
└── docs/                    # Documentation assets
```

## Pull Request Process

### Before Submitting

1. **Create a new branch**
```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/bug-description
```

2. **Make your changes**
   - Write clean, readable code
   - Follow existing code style
   - Add comments for complex logic

3. **Test thoroughly**
   - Test on your platform
   - If possible, test on other platforms (Windows/macOS/Linux)
   - Ensure no regressions

4. **Update documentation**
   - Update README if you added features
   - Add JSDoc comments to new functions
   - Update CHANGELOG if applicable

5. **Commit your changes**
```bash
   git add .
   git commit -m "feat: add blur mode for masks"
```

### Commit Message Format

We use [Conventional Commits](https://www.conventionalcommits.org/):
```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation only
- `style:` - Code style (formatting, missing semicolons, etc.)
- `refactor:` - Code refactoring
- `perf:` - Performance improvement
- `test:` - Adding tests
- `chore:` - Maintenance tasks

**Examples:**
```
feat(masks): add blur effect option
fix(hotkeys): prevent conflict with system shortcuts
docs(readme): update installation instructions
refactor(ui): simplify mask creation dialog
```

### Submitting the PR

1. **Push to your fork**
```bash
   git push origin feature/your-feature-name
```

2. **Open a Pull Request** on GitHub

3. **Fill out the PR template:**
   - What does this PR do?
   - Related issues (if any)
   - How to test
   - Screenshots/videos (if UI changes)

4. **Wait for review**
   - Address feedback promptly
   - Be patient and respectful
   - CI checks must pass

### PR Checklist

- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings or errors
- [ ] Tested on target platform(s)
- [ ] Commit messages follow convention

## Style Guidelines

### TypeScript/React
```typescript
// ✅ Good
interface MaskConfig {
  x: number;
  y: number;
  width: number;
  height: number;
  opacity?: number;
}

const createMask = async (config: MaskConfig): Promise<string> => {
  // Implementation
};

// ❌ Avoid
const createMask = async (x, y, w, h) => {
  // Missing types
};
```

**Key principles:**
- Use TypeScript strictly (no `any` unless absolutely necessary)
- Prefer functional components with hooks
- Use meaningful variable names
- Keep functions small and focused
- Extract reusable logic into custom hooks

### Rust
```rust
// ✅ Good
#[tauri::command]
fn create_mask_window(
    app: tauri::AppHandle,
    config: MaskConfig,
) -> Result<String, String> {
    // Implementation with proper error handling
}

// ❌ Avoid
#[tauri::command]
fn create_mask(app: tauri::AppHandle, x: f64, y: f64, w: f64, h: f64) -> String {
    // Too many parameters, no error handling
}
```

**Key principles:**
- Follow Rust idioms and best practices
- Use `Result` for error handling
- Add documentation comments (`///`)
- Run `cargo fmt` before committing
- Run `cargo clippy` and fix warnings

### CSS/Tailwind
```tsx
// ✅ Good - Semantic, organized classes
<button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors">
  Create Mask
</button>

// ❌ Avoid - Inconsistent spacing, hard to read
<button className="bg-blue-600 px-6 hover:bg-blue-700 rounded-lg py-3 font-semibold transition-colors">
  Create Mask
</button>
```

**Class order:**
1. Layout (flex, grid, position)
2. Spacing (margin, padding)
3. Sizing (width, height)
4. Typography
5. Visual (colors, borders, shadows)
6. Interactive (hover, focus)

## Testing Guidelines

### Manual Testing Checklist

Before submitting, test:

**Basic functionality:**
- [ ] App launches without errors
- [ ] Can create masks
- [ ] Can move/resize masks
- [ ] Can delete masks
- [ ] Hotkeys work as expected

**Edge cases:**
- [ ] Multiple monitors (if available)
- [ ] Window minimize/maximize
- [ ] System restart persistence
- [ ] Very large/small masks

**Platform-specific:**
- [ ] Windows: MSI installer works
- [ ] macOS: DMG works, app notarized
- [ ] Linux: AppImage/DEB works

### Future: Automated Tests

We're working on adding:
- Unit tests for utility functions
- Integration tests for Tauri commands
- E2E tests for critical user flows

## Questions?

- **Need help?** Open a [Discussion](https://github.com/yourusername/blindspot/discussions)
- **Found a bug?** Open an [Issue](https://github.com/yourusername/blindspot/issues)
- **Want to chat?** Join our Discord (coming soon)

## Recognition

Contributors will be:
- Added to the README
- Mentioned in release notes
- Forever appreciated! 🙏

---

**Thank you for contributing to BlindSpot!** Every contribution, no matter how small, makes a difference.
