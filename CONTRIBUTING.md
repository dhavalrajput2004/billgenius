# Contributing to BillGenius

Thank you for your interest in contributing to BillGenius! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/billgenius.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Follow the setup instructions in [QUICKSTART.md](QUICKSTART.md)

## Development Workflow

### 1. Code Style

**Frontend (React/JavaScript):**
- Use functional components with hooks
- Follow React best practices
- Use meaningful variable and function names
- Keep components small and focused
- Use TailwindCSS for styling

**Backend (Node.js/Express):**
- Use ES6+ features
- Follow RESTful API conventions
- Use async/await for asynchronous operations
- Proper error handling
- Validate all inputs

### 2. Commit Messages

Follow conventional commit format:

```
type(scope): subject

body (optional)

footer (optional)
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(bills): add duplicate bill functionality
fix(auth): resolve token expiration issue
docs(readme): update installation instructions
```

### 3. Pull Request Process

1. Update documentation if needed
2. Test your changes thoroughly
3. Run linting: `npm run lint`
4. Create a pull request with:
   - Clear title and description
   - Reference any related issues
   - Screenshots (if UI changes)
   - Testing steps

### 4. Testing

Before submitting:

- Test all affected features
- Test on different screen sizes (responsive)
- Test error cases
- Verify API endpoints work correctly
- Check database migrations

## Project Structure

```
billgenius/
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   │   └── ui/        # Base UI components
│   │   ├── pages/         # Page components
│   │   ├── lib/           # Utilities
│   │   └── store/         # State management
│   └── public/            # Static assets
├── backend/
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Express middleware
│   │   └── utils/         # Helper functions
│   └── prisma/            # Database schema
└── docs/                  # Documentation
```

## Adding New Features

### Frontend Component

1. Create component in `frontend/src/components/`
2. Use existing UI components from `components/ui/`
3. Add to appropriate page
4. Update state management if needed

### Backend API Endpoint

1. Add route in `backend/src/routes/`
2. Add validation with express-validator
3. Use Prisma for database operations
4. Add authentication middleware if needed
5. Handle errors properly

### Database Changes

1. Update `backend/prisma/schema.prisma`
2. Create migration: `npx prisma migrate dev --name your_migration_name`
3. Update related API endpoints
4. Update frontend to use new fields

## Feature Requests

Have an idea? Great! Please:

1. Check if it's already requested in Issues
2. Create a new issue with:
   - Clear description
   - Use case
   - Expected behavior
   - Mockups (if applicable)

## Bug Reports

Found a bug? Please report it:

1. Check if it's already reported
2. Create a new issue with:
   - Clear title
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots
   - Environment (OS, browser, Node version)

## Code Review Process

All submissions require review. We look for:

- Code quality and readability
- Proper error handling
- Security considerations
- Performance implications
- Documentation updates
- Test coverage

## Areas for Contribution

### High Priority
- [ ] Additional bill templates
- [ ] Email integration
- [ ] Payment tracking
- [ ] Recurring bills
- [ ] Multi-currency support

### Medium Priority
- [ ] Dark mode
- [ ] Export to Excel
- [ ] Bill reminders
- [ ] Client portal
- [ ] Mobile app

### Low Priority
- [ ] Advanced analytics
- [ ] Team collaboration
- [ ] API documentation
- [ ] Internationalization

## Development Tips

### Hot Reload
Both servers support hot reload during development.

### Database GUI
Use Prisma Studio to view/edit data:
```bash
npm run prisma:studio
```

### API Testing
Use tools like Postman or Thunder Client to test API endpoints.

### Debugging
- Frontend: Use React DevTools
- Backend: Use Node.js debugger or console.log
- Database: Use Prisma Studio or pgAdmin

## Questions?

- Open an issue for questions
- Check existing documentation
- Review closed issues/PRs

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Thank You!

Your contributions make BillGenius better for everyone! 🎉
