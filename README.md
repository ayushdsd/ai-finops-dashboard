# AI FinOps Dashboard

[![CI/CD Pipeline](https://github.com/YOUR_USERNAME/ai-finops-dashboard/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/ai-finops-dashboard/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen)](https://nodejs.org/)
[![React Version](https://img.shields.io/badge/react-18.x-blue)](https://reactjs.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

A prototype web application for monitoring and optimizing AI costs across cloud providers (AWS, Azure, GCP). This dashboard helps AI Project Leads, Engineering Managers, and CFO teams visualize AI cost breakdowns and get optimization insights.

![AI FinOps Dashboard](https://via.placeholder.com/800x400?text=AI+FinOps+Dashboard+Screenshot)

## 🚀 Features

### Core Features
- **Dashboard Home**: Summary of AI costs with interactive charts
- **Cost Breakdown**: Detailed analysis by service and provider with filters
- **Optimization Insights**: AI-powered recommendations for cost savings
- **Multi-cloud Support**: Mock data for AWS, Azure, and GCP
- **Authentication**: Basic login system for demo purposes

### Technical Features
- React frontend with TailwindCSS for modern UI
- Node.js/Express backend with REST APIs
- Interactive charts using Recharts
- Responsive design for desktop and mobile
- Mock data simulating real cloud provider costs

## 📊 Screenshots

### Dashboard Home
- Summary cards showing total costs, API calls, GPU hours, storage
- Pie chart for cost distribution by provider
- Line chart for monthly cost trends

### Cost Breakdown
- Interactive bar charts with provider filters
- Detailed cost breakdown table
- Export functionality for reporting

### Optimization Insights
- Priority-based recommendations
- Potential savings calculations
- Implementation difficulty ratings

## 🛠️ Tech Stack

**Frontend:**
- React 18
- TailwindCSS for styling
- Recharts for data visualization
- Lucide React for icons
- React Router for navigation

**Backend:**
- Node.js with Express
- CORS enabled for development
- Mock JSON APIs
- Basic authentication

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Quick Start

1. **Clone the repository**
```bash
git clone <repository-url>
cd finops
```

2. **Install all dependencies**
```bash
npm run install-all
```

3. **Start the development servers**
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend development server on http://localhost:3000

### Manual Setup

If you prefer to start services separately:

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

## 🚪 Demo Login

The application includes a demo authentication system. You can login with any email and password:

**Demo Credentials:**
- Email: `demo@company.com`
- Password: `password123`

Or use any other email/password combination - the system accepts all credentials for demo purposes.

## 📊 Mock Data

The application uses realistic mock data to simulate:

- **Cost Summary**: $125K total monthly AI costs
- **Provider Breakdown**: AWS (41.6%), Azure (30.4%), GCP (28.0%)
- **Service Categories**: API Calls, GPU Training, Model Inference, Storage
- **Monthly Trends**: 5-month cost progression
- **Optimization Insights**: 4 actionable recommendations with potential savings

## 🔌 API Endpoints

The backend provides the following REST endpoints:

```
GET /api/health              - Health check
GET /api/summary             - Cost summary data
GET /api/cost-by-provider    - Provider cost breakdown
GET /api/cost-by-service     - Service category costs
GET /api/monthly-trend       - Historical cost trends
GET /api/insights            - Optimization recommendations
POST /api/auth/login         - Authentication (mock)
```

## 🎨 UI Components

### Key Components
- `Sidebar`: Navigation with user profile
- `Dashboard`: Main overview with charts and metrics
- `CostBreakdown`: Detailed cost analysis with filters
- `Insights`: Optimization recommendations
- `Login`: Authentication form

### Design System
- Professional color scheme with primary blue theme
- Consistent card-based layout
- Responsive grid system
- Interactive hover states and transitions

## 📈 Customization

### Adding Real Data
To connect real cloud provider APIs:

1. Replace mock data in `backend/server.js`
2. Add environment variables for API keys
3. Implement actual API calls to AWS, Azure, GCP
4. Update data models as needed

### Extending Features
- Add user management and roles
- Implement real authentication with JWT
- Add database for data persistence
- Create budget alerts and notifications
- Add forecast and prediction models

## 🔧 Development

### Scripts
```bash
npm run dev          # Start both frontend and backend
npm run backend      # Start backend only
npm run frontend     # Start frontend only
npm run install-all  # Install all dependencies
```

### Project Structure
```
finops/
├── backend/
│   ├── server.js       # Express server with mock APIs
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── pages/      # Page components
│   │   ├── App.js      # Main app component
│   │   └── index.js    # React entry point
│   ├── public/
│   └── package.json
└── package.json        # Root package.json
```

## 🚀 Deployment

### Local Development
The application is configured for local development with hot reloading.

### Production Build
```bash
cd frontend
npm run build
```

### Docker (Optional)
Create a simple Docker setup:

1. Add Dockerfile for each service
2. Use docker-compose for orchestration
3. Configure environment variables
4. Set up reverse proxy if needed

## 🔮 Future Enhancements

### Phase 2 Features
- Real-time cost monitoring
- Budget alerts and thresholds
- Cost allocation by teams/projects
- Integration with CI/CD pipelines
- Advanced forecasting models

### Technical Improvements
- Add comprehensive testing
- Implement state management (Redux/Zustand)
- Add error boundary components
- Implement caching strategies
- Add performance monitoring

## 📝 Contributing

This is a prototype project. To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

For questions or issues:
- Create an issue in the repository
- Check the troubleshooting section below
- Review the API documentation

## 🔍 Troubleshooting

**Common Issues:**

1. **Port conflicts**: Change ports in package.json if 3000/5000 are in use
2. **CORS errors**: Ensure backend is running on port 5000
3. **Module not found**: Run `npm run install-all` to install dependencies
4. **Build errors**: Check Node.js version (requires v16+)

**Performance Tips:**
- Use React DevTools for component debugging
- Monitor network requests in browser DevTools
- Check console for any JavaScript errors 