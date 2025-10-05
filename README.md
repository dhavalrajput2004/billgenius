# BillGenius - Smart Bill Generator

<div align="center">

![Version](https://img.shields.io/badge/version-0.1.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![PostgreSQL](https://img.shields.io/badge/postgresql-%3E%3D14.0-blue.svg)

**A modern, professional bill generator for freelancers, small businesses, and service professionals.**

[Features](#features) • [Quick Start](#quick-start) • [Documentation](#documentation) • [Demo](#demo)

</div>

---

## 🎯 Overview

BillGenius is a full-stack web application that helps you create, manage, and track professional invoices with ease. Built with modern technologies, it offers a beautiful UI, automatic calculations, PDF generation, and comprehensive client/item management.

### Why BillGenius?

- 🚀 **Fast & Easy** - Create professional bills in under 2 minutes
- 💼 **Professional** - Beautiful, customizable PDF invoices
- 📊 **Organized** - Track all your bills, clients, and items in one place
- 🔒 **Secure** - JWT authentication and encrypted passwords
- 📱 **Responsive** - Works perfectly on desktop, tablet, and mobile
- 🆓 **Free & Open Source** - No subscriptions, no hidden costs

## ✨ Features

### Core Features
- ✅ **Bill Management** - Create, edit, delete, and track bills
- ✅ **PDF Export** - Generate professional PDF invoices
- ✅ **Client Management** - Store and manage client information
- ✅ **Item Database** - Save frequently used products/services
- ✅ **Dashboard** - Overview of revenue, bills, and metrics
- ✅ **Search & Filter** - Find bills quickly by status or client
- ✅ **Automatic Calculations** - Subtotal, tax, and total computed automatically
- ✅ **User Authentication** - Secure login and registration

### Technical Highlights
- ⚡ **Modern Stack** - React 18, Node.js, PostgreSQL
- 🎨 **Beautiful UI** - TailwindCSS with custom components
- 🔐 **Security** - JWT tokens, password hashing, input validation
- 📦 **Database** - Prisma ORM with PostgreSQL
- 🎯 **Type Safety** - Validation on both frontend and backend
- 🚀 **Performance** - Optimized queries and efficient state management

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ ([Download](https://nodejs.org/))
- PostgreSQL 14+ ([Download](https://www.postgresql.org/download/))

### Installation (5 Minutes)

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/billgenius.git
   cd billgenius
   ```

2. **Run setup script** (Windows)
   ```powershell
   .\setup.ps1
   ```
   
   Or manually:
   ```bash
   npm install
   npm run install:all
   ```

3. **Create database**
   ```bash
   psql -U postgres -c "CREATE DATABASE billgenius;"
   ```

4. **Configure environment**
   
   Edit `backend/.env`:
   ```env
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/billgenius"
   JWT_SECRET="your-secret-key-here"
   PORT=3001
   ```

5. **Setup database**
   ```bash
   npm run setup:db
   ```

6. **Start the app**
   ```bash
   npm run dev
   ```

7. **Open browser**
   
   Navigate to `http://localhost:3000`

🎉 **That's it!** You're ready to create your first bill.

### First Steps

1. **Sign Up** - Create your account
2. **Add a Client** - Go to Clients → Add Client
3. **Add Items** - Go to Items → Add Item  
4. **Create Bill** - Click "Create Bill" button
5. **Download PDF** - View and download your professional invoice

## 📚 Documentation

- **[Quick Start Guide](QUICKSTART.md)** - Get up and running in 5 minutes
- **[Setup Guide](SETUP.md)** - Detailed installation instructions
- **[Features](FEATURES.md)** - Complete feature documentation
- **[Contributing](CONTRIBUTING.md)** - How to contribute
- **[Changelog](CHANGELOG.md)** - Version history

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **TailwindCSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **Prisma** - Next-generation ORM
- **PostgreSQL** - Relational database
- **JWT** - Authentication
- **PDFKit** - PDF generation
- **bcrypt** - Password hashing

## 📁 Project Structure

```
billgenius/
├── frontend/              # React frontend (Port 3000)
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   │   └── ui/       # Base components (Button, Input, etc.)
│   │   ├── pages/        # Page components (Dashboard, Bills, etc.)
│   │   ├── lib/          # Utilities (API client, helpers)
│   │   └── store/        # Zustand state management
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/               # Node.js backend (Port 3001)
│   ├── src/
│   │   ├── routes/       # API routes (auth, bills, clients, items)
│   │   ├── middleware/   # Authentication middleware
│   │   └── utils/        # PDF generator, helpers
│   ├── prisma/
│   │   └── schema.prisma # Database schema
│   ├── .env.example
│   └── package.json
├── docs/                  # Documentation
│   ├── QUICKSTART.md
│   ├── SETUP.md
│   ├── FEATURES.md
│   └── CONTRIBUTING.md
├── setup.ps1             # Windows setup script
├── start.ps1             # Windows start script
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Bills
- `GET /api/bills` - Get all bills
- `GET /api/bills/:id` - Get bill by ID
- `POST /api/bills` - Create new bill
- `PUT /api/bills/:id` - Update bill
- `DELETE /api/bills/:id` - Delete bill
- `GET /api/bills/:id/pdf` - Download bill as PDF

### Clients
- `GET /api/clients` - Get all clients
- `GET /api/clients/:id` - Get single client
- `POST /api/clients` - Create new client
- `PUT /api/clients/:id` - Update client
- `DELETE /api/clients/:id` - Delete client

### Items
- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create new item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

## 🎨 Screenshots

### Dashboard
Beautiful overview of your business metrics with quick actions.

### Bill Creation
Intuitive form with automatic calculations and item selection.

### PDF Export
Professional invoices with your branding and client information.

## 🚦 Development

### Available Scripts

```bash
# Install all dependencies
npm run install:all

# Start both frontend and backend
npm run dev

# Start frontend only
npm run dev:frontend

# Start backend only
npm run dev:backend

# Setup database
npm run setup:db

# Open Prisma Studio (database GUI)
npm run prisma:studio

# Build frontend for production
npm run build:frontend
```

### Database Management

View and edit your database with Prisma Studio:
```bash
npm run prisma:studio
```

Opens at `http://localhost:5555`

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Ways to Contribute
- 🐛 Report bugs
- 💡 Suggest new features
- 📝 Improve documentation
- 🔧 Submit pull requests

## 🗺️ Roadmap

### Phase 2 - Enhanced Features
- [ ] Multiple bill templates
- [ ] Custom branding (logo, colors)
- [ ] Recurring bills
- [ ] Payment reminders
- [ ] Email integration

### Phase 3 - AI Integration
- [ ] AI-powered item descriptions
- [ ] Smart client data extraction
- [ ] Automated categorization
- [ ] Predictive analytics

### Phase 4 - Advanced Features
- [ ] Multi-currency support
- [ ] Expense management
- [ ] Advanced analytics
- [ ] Team collaboration
- [ ] Mobile app

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

Built with modern open-source technologies:
- React, Vite, TailwindCSS
- Node.js, Express, Prisma
- PostgreSQL, PDFKit
- And many other amazing libraries

## 📞 Support

- 📖 Check the [documentation](SETUP.md)
- 🐛 Report bugs via [GitHub Issues](https://github.com/yourusername/billgenius/issues)
- 💬 Ask questions in [Discussions](https://github.com/yourusername/billgenius/discussions)

## ⭐ Show Your Support

If you find BillGenius helpful, please consider giving it a star on GitHub!

---

<div align="center">

**Made with ❤️ for freelancers and small businesses**

[Website](https://billgenius.com) • [Documentation](SETUP.md) • [Report Bug](https://github.com/yourusername/billgenius/issues) • [Request Feature](https://github.com/yourusername/billgenius/issues)

</div>
