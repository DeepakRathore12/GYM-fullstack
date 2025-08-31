# GymFlow - Digital Gym Management System

A complete, production-ready gym management web application with member tracking, revenue analytics, and automated notifications.

## Features

### 🏋️ Core Functionality
- **Member Management**: Complete CRUD operations for gym members
- **Membership Plans**: Flexible plan creation and management
- **Payment Tracking**: Revenue tracking and payment history
- **Automated Notifications**: SMS and email reminders for membership renewals
- **Analytics Dashboard**: Real-time insights and reporting

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Beautiful Landing Page**: Professional hero section with clear CTAs
- **Intuitive Dashboard**: Clean, modern interface built with shadcn/ui
- **Dark/Light Mode**: Automatic theme switching support

### 🔐 Security & Authentication
- **Secure Authentication**: JWT-based auth with bcrypt password hashing
- **Protected Routes**: Role-based access control
- **Data Validation**: Comprehensive input validation and sanitization

### 📊 Analytics & Reporting
- **Revenue Analytics**: Monthly revenue trends and insights
- **Member Statistics**: Active vs expired member tracking
- **Expiry Alerts**: Automated tracking of membership expirations
- **Visual Charts**: Interactive charts using Recharts

### 📱 Notifications
- **SMS Notifications**: Twilio integration for SMS reminders
- **Email Notifications**: SendGrid integration for email alerts
- **Automated Reminders**: Configurable reminder schedules
- **Notification Logging**: Complete audit trail of sent notifications

## Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Modern component library
- **Recharts**: Data visualization library

### Backend
- **Next.js API Routes**: Serverless API endpoints
- **Neon PostgreSQL**: Serverless PostgreSQL database
- **JWT**: JSON Web Token authentication
- **bcrypt**: Password hashing

### Integrations
- **Twilio**: SMS notifications
- **SendGrid**: Email notifications
- **Vercel**: Deployment platform

## Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL database (or Neon account)
- Twilio account (for SMS)
- SendGrid account (for email)

### 1. Clone and Install
\`\`\`bash
git clone <repository-url>
cd gym-management-system
npm install
\`\`\`

### 2. Environment Setup
Create a \`.env.local\` file:

\`\`\`env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/gymflow"

# Authentication
JWT_SECRET="your-super-secret-jwt-key-here"

# Twilio (SMS)
TWILIO_ACCOUNT_SID="your-twilio-account-sid"
TWILIO_AUTH_TOKEN="your-twilio-auth-token"
TWILIO_PHONE_NUMBER="your-twilio-phone-number"

# SendGrid (Email)
SENDGRID_API_KEY="your-sendgrid-api-key"
FROM_EMAIL="noreply@yourgym.com"
\`\`\`

### 3. Database Setup
\`\`\`bash
# Run database migrations
npm run db:migrate

# Seed with sample data (optional)
npm run db:seed
\`\`\`

### 4. Start Development Server
\`\`\`bash
npm run dev
\`\`\`

Visit \`http://localhost:3000\` to see your gym management system!

## Docker Deployment

### Using Docker Compose (Recommended)
\`\`\`bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
\`\`\`

### Manual Docker Build
\`\`\`bash
# Build image
docker build -t gymflow .

# Run container
docker run -p 3000:3000 --env-file .env.local gymflow
\`\`\`

## Production Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
The application is containerized and can be deployed on:
- AWS ECS/Fargate
- Google Cloud Run
- DigitalOcean App Platform
- Railway
- Render

## Database Schema

### Core Tables
- \`users\`: Gym owners/administrators
- \`members\`: Gym members with membership details
- \`membership_plans\`: Available membership plans
- \`payments\`: Payment history and revenue tracking
- \`notifications\`: SMS/email notification logs

### Key Relationships
- Users have many members and plans
- Members belong to a plan and have many payments
- Notifications track communication with members

## API Endpoints

### Authentication
- \`POST /api/auth/signup\` - Create new account
- \`POST /api/auth/login\` - User login
- \`GET /api/auth/me\` - Get current user

### Members
- \`GET /api/members\` - List all members
- \`POST /api/members\` - Create new member
- \`PUT /api/members/[id]\` - Update member
- \`DELETE /api/members/[id]\` - Delete member

### Plans & Analytics
- \`GET /api/plans\` - List membership plans
- \`GET /api/dashboard/stats\` - Dashboard statistics
- \`POST /api/notifications/send-reminders\` - Send renewal reminders

## Configuration

### Notification Settings
Configure notification timing and templates in:
- \`app/api/notifications/send-reminders/route.ts\`

### Database Migrations
Add new migrations in the \`scripts/\` directory following the naming convention:
- \`001-create-tables.sql\`
- \`002-seed-data.sql\`
- \`003-your-migration.sql\`

## Contributing

1. Fork the repository
2. Create a feature branch: \`git checkout -b feature/amazing-feature\`
3. Commit changes: \`git commit -m 'Add amazing feature'\`
4. Push to branch: \`git push origin feature/amazing-feature\`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue on GitHub
- Email: support@gymflow.com
- Documentation: [docs.gymflow.com](https://docs.gymflow.com)

## Roadmap

### Upcoming Features
- [ ] Mobile app (React Native)
- [ ] Advanced reporting and analytics
- [ ] Integration with fitness trackers
- [ ] Multi-location support
- [ ] Staff management
- [ ] Equipment maintenance tracking
- [ ] Class scheduling system
- [ ] Member check-in/check-out
- [ ] Inventory management
- [ ] Financial reporting and tax integration

---

Built with ❤️ for gym owners who want to focus on their members, not paperwork.
\`\`\`
\`\`\`

Finally, let's create the environment configuration and deployment scripts:
