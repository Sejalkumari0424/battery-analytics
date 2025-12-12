# Battery Analytics Dashboard

A comprehensive web-based dashboard for visualizing and analyzing battery cycle data from the Zenfinity Battery Snapshots API. Built with React, Vite, and modern data visualization libraries.

## 🚀 Features

### Core Dashboard Components
- **Battery Selection**: Choose between authorized IMEIs with summary statistics
- **Cycle Navigation**: Interactive slider and controls to navigate through battery cycles
- **Cycle Statistics**: Key metrics including cycle number, duration, start/end times
- **Performance Metrics**: Distance traveled, average/max speed visualization
- **Temperature Distribution**: Interactive histogram with configurable sampling rates (5°C, 10°C, 15°C, 20°C)
- **Battery Health**: SOC/SOH trends, voltage metrics, and health status indicators
- **Alerts & Safety**: Protection events and warning display with severity levels
- **Charging Insights**: Charging behavior analysis and recommendations

### Advanced Features
- **Long-term Trends**: Multi-cycle analysis with trend detection for SOH degradation
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Data**: Live API integration with error handling and loading states
- **Interactive Charts**: Built with Recharts for smooth, responsive visualizations

## 🛠️ Technology Stack

- **Frontend**: React 18 with Vite for fast development
- **Styling**: Tailwind CSS for modern, responsive design
- **Charts**: Recharts for interactive data visualizations
- **Icons**: Lucide React for consistent iconography
- **HTTP Client**: Axios for API communication
- **Date Handling**: date-fns for robust date formatting

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## 🚀 Quick Start

### 1. Clone and Install
```bash
# Clone the repository
git clone https://github.com/Sejalkumari0424/battery-analytics-dashboard.git
cd battery-analytics-dashboard

# Install dependencies
npm install
```

## 🌐 Live Demo

**🔗 [View Live Dashboard](https://battery-analytics-dashboard-sejal.vercel.app)**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Sejalkumari0424/battery-analytics-dashboard)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Sejalkumari0424/battery-analytics-dashboard)

### 2. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### 3. Build for Production
```bash
npm run build
npm run preview
```

## 🔧 Configuration

### API Configuration
The dashboard is pre-configured to work with the Zenfinity Battery Snapshots API:

- **Base URL**: `https://zenfinity-intern-api-104290304048.europe-west1.run.app`
- **Authorized IMEIs**: 
  - `865044073967657`
  - `865044073949366`

API configuration can be found in `src/services/api.js`.

### Environment Variables
No environment variables are required for basic functionality. All configuration is handled in the source code.

## 📊 Dashboard Components

### 1. Battery Selection
- View available batteries with summary statistics
- Switch between authorized IMEIs
- Display total cycles, average health, and last update information

### 2. Cycle Navigation
- Interactive slider for cycle selection
- Previous/Next navigation buttons
- Jump-to-cycle dropdown
- Load all cycles for comprehensive analysis

### 3. Performance Metrics
- Total distance traveled
- Average and maximum speed
- Performance summary with insights

### 4. Temperature Distribution
- Interactive histogram showing time spent in temperature ranges
- Configurable sampling rates (5°C, 10°C, 15°C, 20°C intervals)
- Temperature insights and analysis

### 5. Battery Health
- State of Health (SOH) tracking
- State of Charge (SOC) metrics and ranges
- Voltage monitoring (min, max, average)
- Health status indicators with color coding

### 6. Alerts & Safety
- Protection event monitoring
- Warning system with severity levels
- Safety status overview
- Alert count and categorization

### 7. Charging Insights
- Charging event analysis
- Charging behavior classification
- SOC range analysis
- Charging recommendations

### 8. Long-term Trends
- Multi-cycle trend analysis
- SOH degradation tracking
- Configurable metric visualization
- Trend direction indicators

## 🎨 Design Features

### Responsive Layout
- Mobile-first design approach
- Adaptive grid layouts
- Touch-friendly navigation controls

### Color Coding
- **Green**: Good/Normal status
- **Blue**: Information/Neutral metrics
- **Yellow**: Warnings/Caution
- **Red**: Critical issues/Alerts
- **Purple**: Special metrics

### Interactive Elements
- Hover effects on charts and cards
- Loading states with spinners
- Error handling with user-friendly messages
- Smooth transitions and animations

## 🔍 Data Processing

### Temperature Analysis
- Processes temperature distribution data across different sampling rates
- Calculates time percentages for each temperature range
- Provides temperature insights and recommendations

### Health Monitoring
- Tracks SOH degradation over cycles
- Monitors voltage ranges and averages
- Provides health status classifications

### Trend Detection
- Analyzes long-term patterns across multiple cycles
- Detects increasing, decreasing, or stable trends
- Calculates percentage changes and rates

## 🚀 Deployment

### Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Netlify Deployment
```bash
# Build the project
npm run build

# Deploy the dist folder to Netlify
```

### Manual Deployment
```bash
# Build for production
npm run build

# The dist/ folder contains all static files ready for deployment
```

## 🧪 API Integration

### Endpoints Used
1. `GET /api/snapshots/summary` - Battery summary data
2. `GET /api/snapshots` - Cycle snapshots with pagination
3. `GET /api/snapshots/{imei}/latest` - Latest cycle data
4. `GET /api/snapshots/{imei}/cycles/{cycle_number}` - Specific cycle data

### Error Handling
- Network error recovery
- API timeout handling
- User-friendly error messages
- Graceful degradation for missing data

### Data Validation
- IMEI authorization checking
- Data type validation
- Null/undefined value handling
- Date parsing and formatting

## 🔧 Development

### Project Structure
```
src/
├── components/           # React components
│   ├── dashboard/       # Dashboard-specific components
│   ├── Header.jsx       # App header
│   ├── LoadingSpinner.jsx
│   └── ErrorMessage.jsx
├── hooks/               # Custom React hooks
│   └── useBatteryData.js
├── services/            # API services
│   └── api.js
├── utils/               # Utility functions
│   └── dataProcessing.js
├── App.jsx              # Main app component
├── main.jsx             # App entry point
└── index.css            # Global styles
```

### Key Hooks
- `useBatteryData`: Manages all battery data state and API calls
- Handles loading states, error management, and data caching

### Utility Functions
- `formatDateTime`: Consistent date/time formatting
- `formatDuration`: Human-readable duration formatting
- `processTemperatureDistribution`: Temperature data processing
- `calculateTrends`: Long-term trend analysis
- `getHealthStatus`: Battery health classification

## 🎯 Battery Analytics Insights

### LFP Chemistry Understanding
The dashboard is designed with Lithium Iron Phosphate (LFP) battery characteristics in mind:
- SOH degradation patterns
- Temperature sensitivity analysis
- Charging behavior optimization
- Voltage range monitoring

### Key Metrics Explained
- **SOH (State of Health)**: Battery capacity relative to original capacity
- **SOC (State of Charge)**: Current charge level as percentage of capacity
- **Cycle**: One complete charge and discharge sequence
- **Temperature Distribution**: Time spent in different temperature ranges

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Zenfinity for providing the Battery Snapshots API
- React and Vite communities for excellent tooling
- Recharts for powerful data visualization capabilities
- Tailwind CSS for rapid UI development
