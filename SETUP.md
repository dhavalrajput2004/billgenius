# BillGenius Setup Guide

Complete setup instructions for running BillGenius locally.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v14 or higher) - [Download](https://www.postgresql.org/download/)
- **npm** or **yarn** package manager
- **Git** (optional, for version control)

## Step 1: Database Setup

### Install PostgreSQL

1. Download and install PostgreSQL from the official website
2. During installation, remember the password you set for the `postgres` user
3. PostgreSQL typically runs on port 5432

### Create Database

Open PostgreSQL command line (psql) or pgAdmin and run:

```sql
CREATE DATABASE billgenius;
```

Or using command line:

```bash
# Windows (PowerShell)
& 'C:\Program Files\PostgreSQL\16\bin\psql.exe' -U postgres -c "CREATE DATABASE billgenius;"

# Alternative: Use pgAdmin GUI
```

## Step 2: Backend Setup

### 1. Navigate to backend directory

```bash
cd backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the `backend` directory:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/billgenius"
JWT_SECRET="your-super-secret-jwt-key-change-this"
PORT=3001
NODE_ENV=development
```

**Important:** Replace `YOUR_PASSWORD` with your PostgreSQL password.

### 4. Run database migrations

```bash
npm run prisma:generate
npm run prisma:migrate
```

This will create all necessary tables in your database.

### 5. (Optional) Open Prisma Studio

To view and manage your database visually:

```bash
npm run prisma:studio
```

This opens a web interface at `http://localhost:5555`

## Step 3: Frontend Setup

### 1. Open a new terminal and navigate to frontend directory

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

## Step 4: Run the Application

You need to run both frontend and backend servers simultaneously.

### Terminal 1 - Backend Server

```bash
cd backend
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:3001
📊 Environment: development
```

### Terminal 2 - Frontend Server

```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

## Step 5: Access the Application

Open your browser and navigate to:

```
http://localhost:3000
```

You should see the BillGenius login page!

## First Time Usage

1. **Register an account** - Click "Sign up" and create your account
2. **Add clients** - Go to Clients page and add your first client
3. **Add items** - Go to Items page and add your products/services
4. **Create a bill** - Click "Create Bill" and generate your first invoice
5. **Download PDF** - View your bill and download it as a professional PDF

## Troubleshooting

### Database Connection Error

**Error:** `Can't reach database server`

**Solution:**
- Ensure PostgreSQL is running
- Check if the DATABASE_URL in `.env` is correct
- Verify PostgreSQL is running on port 5432
- Test connection: `psql -U postgres -d billgenius`

### Port Already in Use

**Error:** `Port 3001 is already in use`

**Solution:**
- Change the PORT in backend `.env` file
- Or kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :3001
  taskkill /PID <PID> /F
  ```

### Module Not Found Error

**Error:** `Cannot find module...`

**Solution:**
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

### Prisma Migration Error

**Error:** `Migration failed`

**Solution:**
- Reset the database: `npx prisma migrate reset`
- Run migrations again: `npx prisma migrate dev`

### Frontend Build Error

**Error:** Build fails with TypeScript or ESLint errors

**Solution:**
- Clear cache: `npm run build -- --force`
- Check if all dependencies are installed
- Restart the dev server

## Development Tips

### Hot Reload

Both frontend and backend support hot reload:
- Frontend: Changes automatically reflect in browser
- Backend: Using `--watch` flag, server restarts on file changes

### Database Management

View your data easily:
```bash
cd backend
npm run prisma:studio
```

### API Testing

Backend API runs on `http://localhost:3001/api`

Test endpoints:
- Health check: `GET http://localhost:3001/api/health`
- Register: `POST http://localhost:3001/api/auth/register`
- Login: `POST http://localhost:3001/api/auth/login`

Use tools like:
- Postman
- Thunder Client (VS Code extension)
- curl commands

## Production Deployment

For production deployment, see `DEPLOYMENT.md` (coming soon).

Key considerations:
- Use environment variables for secrets
- Set NODE_ENV=production
- Use a production database
- Enable HTTPS
- Set up proper CORS policies
- Use a process manager (PM2)
- Set up reverse proxy (Nginx)

## Project Structure

```
billgenius/
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── lib/           # Utilities and helpers
│   │   └── store/         # Zustand state management
│   └── package.json
├── backend/               # Node.js backend
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth middleware
│   │   └── utils/         # PDF generator, etc.
│   ├── prisma/            # Database schema
│   └── package.json
└── README.md
```

## Need Help?

- Check the main README.md for feature documentation
- Review the code comments for implementation details
- Open an issue on GitHub (if applicable)

## Next Steps

Once everything is running:

1. ✅ Explore the dashboard
2. ✅ Create sample clients and items
3. ✅ Generate your first bill
4. ✅ Download and view the PDF
5. ✅ Customize templates (future feature)
6. ✅ Set up payment tracking

Happy billing! 🎉
