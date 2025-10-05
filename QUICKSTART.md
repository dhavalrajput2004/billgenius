# Quick Start Guide

Get BillGenius up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ installed and running
- Terminal/Command Prompt access

## Quick Setup (5 Steps)

### 1. Install Dependencies

From the root directory:

```bash
# Install root dependencies (concurrently for running both servers)
npm install

# Install frontend and backend dependencies
npm run install:all
```

### 2. Setup Database

Create a PostgreSQL database:

```bash
# Using psql
psql -U postgres -c "CREATE DATABASE billgenius;"
```

Or use pgAdmin GUI to create a database named `billgenius`.

### 3. Configure Backend

Create `.env` file in `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/billgenius"
JWT_SECRET="change-this-to-a-random-secret-key"
PORT=3001
NODE_ENV=development
```

**Replace `YOUR_PASSWORD` with your PostgreSQL password!**

### 4. Run Database Migrations

```bash
# From root directory
npm run setup:db
```

This will:
- Generate Prisma Client
- Create all database tables
- Set up the schema

### 5. Start the Application

```bash
# From root directory
npm run dev
```

This starts both frontend and backend servers simultaneously!

## Access the App

Open your browser and go to:

```
http://localhost:3000
```

## First Steps

1. **Sign Up** - Create your account
2. **Add a Client** - Go to Clients → Add Client
3. **Add an Item** - Go to Items → Add Item
4. **Create Bill** - Click "Create Bill" button
5. **Download PDF** - View your bill and download as PDF

## Troubleshooting

### Database Connection Failed

Make sure PostgreSQL is running:

```bash
# Windows - Check if PostgreSQL service is running
Get-Service -Name postgresql*

# Start if not running
Start-Service postgresql-x64-16
```

### Port Already in Use

If port 3000 or 3001 is already in use:

**Frontend (3000):**
Edit `frontend/vite.config.js` and change the port.

**Backend (3001):**
Edit `backend/.env` and change PORT value.

### Module Not Found

Delete `node_modules` and reinstall:

```bash
# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install

# Backend
cd ../backend
rm -rf node_modules package-lock.json
npm install
```

## Development Commands

```bash
# Install all dependencies
npm run install:all

# Run both servers
npm run dev

# Run frontend only
npm run dev:frontend

# Run backend only
npm run dev:backend

# Setup database
npm run setup:db

# Open Prisma Studio (database GUI)
npm run prisma:studio

# Build frontend for production
npm run build:frontend
```

## Project Structure

```
billgenius/
├── frontend/          # React app (Port 3000)
├── backend/           # Express API (Port 3001)
├── SETUP.md          # Detailed setup guide
├── FEATURES.md       # Complete feature list
└── README.md         # Project overview
```

## Need More Help?

- 📖 See [SETUP.md](SETUP.md) for detailed instructions
- 🎯 See [FEATURES.md](FEATURES.md) for feature documentation
- 📝 See [README.md](README.md) for project overview

## What's Next?

After setup:

1. ✅ Explore the dashboard
2. ✅ Create sample data (clients, items)
3. ✅ Generate your first bill
4. ✅ Customize the app for your business
5. ✅ Deploy to production (see deployment guide)

Happy billing! 🚀
