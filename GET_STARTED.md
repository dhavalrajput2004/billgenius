# 🚀 Get Started with BillGenius

Welcome to BillGenius! This guide will help you get your bill generator up and running quickly.

## ⚡ Quick Setup (Choose Your Path)

### Option 1: Automated Setup (Recommended for Windows)

```powershell
# Run the setup script
.\setup.ps1

# Create database
psql -U postgres -c "CREATE DATABASE billgenius;"

# Edit backend/.env with your database password

# Setup database tables
npm run setup:db

# Start the application
npm run dev
```

### Option 2: Manual Setup

```bash
# 1. Install dependencies
npm install
npm run install:all

# 2. Create PostgreSQL database
psql -U postgres -c "CREATE DATABASE billgenius;"

# 3. Configure environment
cd backend
cp .env.example .env
# Edit .env with your database credentials

# 4. Setup database
cd ..
npm run setup:db

# 5. Start the application
npm run dev
```

## 🎯 What You Get

After setup, you'll have:

✅ **Frontend** running on `http://localhost:3000`
✅ **Backend API** running on `http://localhost:3001`
✅ **Database** with all tables created
✅ **Authentication** system ready
✅ **PDF Generation** working

## 📝 First Steps After Setup

### 1. Create Your Account
- Open `http://localhost:3000`
- Click "Sign up"
- Enter your name, email, and password
- You'll be automatically logged in

### 2. Add Your First Client
- Go to **Clients** page
- Click **"Add Client"**
- Fill in client details:
  - Name (required)
  - Email, Phone, Address (optional)
  - GSTIN for Indian businesses (optional)
- Click **"Create Client"**

### 3. Add Your First Item/Service
- Go to **Items** page
- Click **"Add Item"**
- Fill in item details:
  - Name (e.g., "Web Design")
  - Price (e.g., 5000)
  - Unit (e.g., "hrs")
  - Description (optional)
- Click **"Create Item"**

### 4. Create Your First Bill
- Click **"Create Bill"** button (top right)
- Fill in bill details:
  - Bill number (auto-generated)
  - Select client
  - Choose date
  - Set due date (optional)
- Add items:
  - Select from saved items OR
  - Enter custom item details
  - Set quantity and price
  - Add more items as needed
- Tax is calculated automatically
- Add notes if needed
- Click **"Create Bill"**

### 5. Download Your Bill as PDF
- Go to **Bills** page
- Find your bill
- Click the download icon
- Professional PDF will be downloaded!

## 🎨 Customize Your Experience

### Change Tax Rate
When creating a bill, you can change the default tax rate (18%) to match your requirements.

### Bill Status
Mark bills as:
- **Pending** - Not yet paid
- **Paid** - Payment received

### Search & Filter
- Search bills by number or client name
- Filter by status (All, Paid, Pending)

## 📊 Dashboard Overview

Your dashboard shows:
- **Total Bills** - Count of all bills
- **Total Revenue** - Sum of all bill amounts
- **Total Clients** - Number of clients
- **Total Items** - Number of saved items
- **Bill Status** - Paid vs Pending breakdown
- **Recent Bills** - Last 5 bills created

## 🔧 Useful Commands

```bash
# Start both servers
npm run dev

# Start frontend only
npm run dev:frontend

# Start backend only
npm run dev:backend

# View database in GUI
npm run prisma:studio

# Install dependencies
npm run install:all

# Setup database
npm run setup:db
```

## 💡 Tips & Tricks

### 1. Save Frequently Used Items
Create items for services you offer regularly. This makes bill creation much faster!

### 2. Use Descriptive Bill Numbers
The auto-generated format is `INV-YYYYMM-XXXX`. You can customize this in the form.

### 3. Add Client Details
Complete client information makes your bills look more professional.

### 4. Use Notes Section
Add payment terms, thank you messages, or special instructions in the notes.

### 5. Keep Track of Status
Update bill status to "Paid" when you receive payment for better tracking.

## 🐛 Troubleshooting

### Can't Connect to Database
```bash
# Check if PostgreSQL is running
Get-Service -Name postgresql*

# Start PostgreSQL if stopped
Start-Service postgresql-x64-16
```

### Port Already in Use
If port 3000 or 3001 is busy, you can change them:
- Frontend: Edit `frontend/vite.config.js`
- Backend: Edit `backend/.env` PORT value

### Module Not Found
```bash
# Reinstall dependencies
cd frontend
rm -rf node_modules package-lock.json
npm install

cd ../backend
rm -rf node_modules package-lock.json
npm install
```

### Database Migration Failed
```bash
# Reset and recreate database
cd backend
npx prisma migrate reset
npx prisma migrate dev
```

## 📚 Learn More

- **[QUICKSTART.md](QUICKSTART.md)** - 5-minute setup guide
- **[SETUP.md](SETUP.md)** - Detailed installation
- **[FEATURES.md](FEATURES.md)** - All features explained
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture
- **[CONTRIBUTING.md](CONTRIBUTING.md)** - How to contribute

## 🎓 Video Tutorials (Coming Soon)

- [ ] Installation walkthrough
- [ ] Creating your first bill
- [ ] Customizing templates
- [ ] Managing clients and items
- [ ] Exporting and sharing bills

## 💬 Get Help

### Documentation
Check the comprehensive guides in the project:
- Setup issues → `SETUP.md`
- Feature questions → `FEATURES.md`
- Technical details → `ARCHITECTURE.md`

### Common Questions

**Q: Can I use this for my business?**
A: Yes! BillGenius is free and open-source. Use it for any purpose.

**Q: Can I customize the PDF template?**
A: Yes! Edit `backend/src/utils/pdfGenerator.js` to customize the PDF layout.

**Q: Is my data secure?**
A: Yes! Passwords are hashed, and all API routes are protected with JWT authentication.

**Q: Can I add my logo?**
A: This feature is coming in Phase 2. For now, you can modify the PDF generator.

**Q: Does it work offline?**
A: Currently no, but offline mode is planned for Phase 4.

**Q: Can multiple users access the same account?**
A: Each user has their own account. Team features are planned for Phase 4.

## 🌟 What's Next?

### Immediate Next Steps
1. ✅ Complete the setup
2. ✅ Create sample data
3. ✅ Generate your first bill
4. ✅ Customize for your needs

### Future Enhancements
- Multiple bill templates
- Custom branding with logo
- Email integration
- Recurring bills
- Payment tracking
- Multi-currency support

## 🎉 You're All Set!

You now have a fully functional bill generator. Start creating professional invoices for your business!

### Quick Links
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Database GUI: http://localhost:5555 (run `npm run prisma:studio`)

---

**Need help?** Check the documentation or open an issue on GitHub.

**Happy Billing! 🚀**
