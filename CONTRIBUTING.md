# Contributing to EyeTech

Thank you for your interest in contributing to EyeTech! We're excited to work with you. This document provides guidelines and instructions for contributing to the project.

## 🤝 Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for all contributors. We are committed to providing a welcoming community.

## 📋 How to Contribute

### 1. Reporting Bugs

**Before creating a bug report:**
- Check the [issue list](https://github.com/afna1205/eyetech/issues) to avoid duplicates
- Collect relevant information about the bug

**When creating a bug report, include:**
- Clear, descriptive title
- Detailed description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots/videos if applicable
- Your environment:
  - OS and version
  - Browser and version
  - Node.js version
  - npm version

### 2. Suggesting Enhancements

**Before suggesting an enhancement:**
- Check the [issue list](https://github.com/afna1205/eyetech/issues) for duplicates

**When suggesting an enhancement, provide:**
- Clear, descriptive title
- Detailed description of the enhancement
- Use cases and benefits
- Possible implementation approach
- Examples of similar features in other projects

### 3. Submitting Pull Requests

#### Step-by-Step Process

1. **Fork the repository**
   ```bash
   # Go to https://github.com/afna1205/eyetech and click "Fork"
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/eyetech.git
   cd eyetech
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/afna1205/eyetech.git
   ```

4. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

5. **Make your changes**
   - Keep commits atomic and focused
   - Write clear, descriptive commit messages
   - Follow the code style guidelines

6. **Keep your branch updated**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

7. **Commit and push**
   ```bash
   git add .
   git commit -m "feat: Add your feature description"
   git push origin feature/your-feature-name
   ```

8. **Create a Pull Request**
   - Go to the [original repository](https://github.com/afna1205/eyetech)
   - Click "New Pull Request"
   - Select your branch
   - Provide a clear PR title and description
   - Link related issues

#### PR Title Convention

Use the following prefixes for PR titles:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation updates
- `style:` for code style changes
- `refactor:` for code refactoring
- `test:` for test additions/updates
- `chore:` for maintenance tasks

Example: `feat: Add image upload validation`

## 💻 Development Workflow

### Setup Development Environment

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Fix linting issues
npm run lint:fix

# Run tests
npm run test

# Build for production
npm run build
```

### Code Style Guidelines

- **TypeScript**: Use strict mode, avoid `any` types when possible
- **React**: Use functional components and hooks
- **Naming**: Use camelCase for variables/functions, PascalCase for components
- **Comments**: Add comments for complex logic, keep them concise
- **Files**: One component per file, organize in appropriate directories

### Component Structure Example

```typescript
import React, { useState } from 'react';
import styles from './MyComponent.module.css';

interface MyComponentProps {
  title: string;
  onSubmit?: (data: any) => void;
}

/**
 * MyComponent - Brief description of what it does
 * @param {MyComponentProps} props - Component props
 * @returns {JSX.Element} Rendered component
 */
const MyComponent: React.FC<MyComponentProps> = ({ title, onSubmit }) => {
  const [state, setState] = useState<string>('');

  const handleClick = () => {
    // Implementation
  };

  return (
    <div className={styles.container}>
      <h2>{title}</h2>
      {/* Content */}
    </div>
  );
};

export default MyComponent;
```

## 📦 Commit Message Convention

Use clear, descriptive commit messages following this format:

```
type(scope): subject

body

footer
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Code style changes
- `refactor` - Code refactoring
- `test` - Test updates
- `chore` - Build/tooling changes

**Example:**
```
feat(upload): Add image validation for medical images

- Validate file format (JPG, PNG)
- Check image dimensions
- Verify file size limits

Closes #123
```

## ✅ Pull Request Checklist

Before submitting your PR, ensure:

- [ ] Branch is up to date with `main`
- [ ] Code follows project style guidelines
- [ ] Commit messages are clear and descriptive
- [ ] No console errors or warnings
- [ ] Tests pass (if applicable)
- [ ] Code is commented where necessary
- [ ] Documentation updated if needed
- [ ] No breaking changes (or clearly noted)
- [ ] PR description is clear and links related issues

## 🧪 Testing

### Running Tests
```bash
npm run test
```

### Writing Tests
- Place tests in `__tests__` or `.test.ts/.test.tsx` files
- Use descriptive test names
- Aim for meaningful coverage
- Test both happy paths and edge cases

## 📚 Documentation

When contributing:
- Update relevant README sections
- Add/update code comments for complex logic
- Document any new configuration options
- Update type definitions and interfaces
- Include examples in commit messages

## 🎯 Review Process

Our maintainers will:
1. Review your PR within 1-2 weeks
2. Provide feedback or request changes if needed
3. Ask questions about implementation
4. Merge when approved

To speed up review:
- Keep PRs focused and reasonably sized
- Provide clear descriptions
- Link related issues
- Follow guidelines exactly

## ❓ Questions or Need Help?

- Check [GitHub Discussions](https://github.com/afna1205/eyetech/discussions)
- Open an issue for clarification
- Comment on existing issues

## 🎉 Recognition

All contributors are recognized in the project and deeply appreciated!

Thank you for helping make EyeTech better! 🚀
