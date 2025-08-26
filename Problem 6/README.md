# Problem 6: API Utility Dashboard

A comprehensive web application demonstrating both backend and frontend API integrations with multiple free public APIs. This project showcases modern web development practices including Express.js backend, vanilla JavaScript frontend, and secure API handling.

## 🌟 Features

### Backend API Integration (Server-side)
- **Weather API**: Real-time weather data using wttr.in
- **Random Quotes**: Inspirational quotes from quotable.io
- **Country Information**: Detailed country data from restcountries.com
- **Random User Generator**: User profiles from randomuser.me
- **Cat Facts**: Fun cat facts from catfact.ninja
- **IP Geolocation**: Location data from ipapi.co
- **System Health**: Server status and performance metrics

### Frontend API Integration (Client-side)
- **Cryptocurrency Prices**: Live crypto rates from Coinbase API
- **Random Dog Images**: Dog pictures from dog.ceo API
- **JSONPlaceholder Posts**: Sample blog posts
- **Activity Suggestions**: Bored API for activity ideas
- **Jokes & Advice**: Entertainment APIs

### Technical Features
- **Security**: Helmet.js for security headers, rate limiting
- **CORS**: Configured for cross-origin requests
- **Error Handling**: Comprehensive error management
- **Loading States**: User-friendly loading indicators
- **Responsive Design**: Mobile-first CSS design
- **API Testing**: Built-in API health check system

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Axios** - HTTP client for API calls
- **Helmet** - Security middleware
- **Express Rate Limit** - Rate limiting
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment configuration

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid/Flexbox
- **Vanilla JavaScript** - No frameworks, pure JS
- **Fetch API** - Native HTTP requests

## 📁 Project Structure

```
Problem 6/
├── app.js                 # Express server with API routes
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables
├── README.md             # Project documentation
└── public/               # Frontend assets
    ├── index.html        # Main dashboard page
    ├── css/
    │   └── style.css     # Responsive styles
    └── js/
        ├── api-client.js # API client class
        └── app.js        # Main application logic
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation Steps

1. **Navigate to Project Directory**
   ```bash
   cd "Problem 6"
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   - The `.env` file is already configured with default values
   - Modify if needed for different ports or API keys

4. **Start the Application**
   ```bash
   npm start
   ```

5. **Access the Dashboard**
   - Open your browser and navigate to: `http://localhost:3006`
   - The API endpoints are available at: `http://localhost:3006/api`

## 🔧 Environment Variables

```env
PORT=3006
NODE_ENV=development
FRONTEND_URL=http://localhost:3006

# API Keys (Demo placeholders - not required for current free APIs)
OPENWEATHER_API_KEY=demo_key
NEWS_API_KEY=demo_key
```

## 📡 API Endpoints

### Backend API Routes

| Endpoint | Method | Description | Example |
|----------|--------|-------------|---------|
| `/api/weather/:city` | GET | Weather data for city | `/api/weather/London` |
| `/api/quote` | GET | Random inspirational quote | `/api/quote` |
| `/api/country/:name` | GET | Country information | `/api/country/USA` |
| `/api/random-user` | GET | Random user profile | `/api/random-user` |
| `/api/cat-fact` | GET | Random cat fact | `/api/cat-fact` |
| `/api/ip-info` | GET | IP geolocation data | `/api/ip-info` |
| `/api/health` | GET | Server health status | `/api/health` |

### Frontend API Calls

The frontend makes direct calls to:
- **Coinbase API** - Cryptocurrency prices
- **Dog CEO API** - Random dog images
- **JSONPlaceholder** - Sample posts
- **Bored API** - Activity suggestions
- **Joke API** - Random jokes
- **Advice Slip API** - Random advice

## 🎯 Usage Examples

### Testing Weather API
```javascript
// Backend call through our server
const response = await fetch('/api/weather/London');
const data = await response.json();
console.log(data);
```

### Testing Crypto Prices (Frontend)
```javascript
// Direct frontend API call
const response = await fetch('https://api.coinbase.com/v2/exchange-rates?currency=BTC');
const data = await response.json();
console.log(data);
```

## 🧪 Testing the Application

### Manual Testing
1. **Start the server**: `npm start`
2. **Open browser**: Navigate to `http://localhost:3006`
3. **Test each widget**: Click buttons to fetch data from different APIs
4. **Check error handling**: Try invalid inputs (empty city name, etc.)
5. **Test responsiveness**: Resize browser window to test mobile layout

### API Health Check
- Use the "Test All APIs" widget to check the status of all integrated APIs
- Monitor the "API Status" widget for server health metrics

### Browser Developer Tools
- Open DevTools (F12) to monitor network requests
- Check Console for any JavaScript errors
- Verify API responses in Network tab

## 🔒 Security Features

### Backend Security
- **Helmet.js**: Sets security headers
- **Rate Limiting**: Prevents API abuse (100 requests per 15 minutes)
- **CORS**: Configured for specific origins
- **Input Validation**: Sanitizes user inputs
- **Error Handling**: Prevents information leakage

### Frontend Security
- **XSS Prevention**: Proper DOM manipulation
- **Input Sanitization**: Validates user inputs
- **HTTPS Ready**: Prepared for production deployment

## 🚀 Deployment

### Production Considerations
1. **Environment Variables**: Set `NODE_ENV=production`
2. **HTTPS**: Use SSL certificates
3. **Process Manager**: Use PM2 or similar
4. **Reverse Proxy**: Configure Nginx/Apache
5. **Rate Limiting**: Adjust limits for production traffic

### Example PM2 Configuration
```bash
pm2 start app.js --name "api-dashboard"
pm2 startup
pm2 save
```

## 🐛 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Find process using port 3006
lsof -i :3006
# Kill the process
kill -9 <PID>
```

**API Timeouts**
- Check internet connection
- Verify external API status
- Increase timeout values in axios configuration

**CORS Errors**
- Ensure frontend URL matches CORS configuration
- Check browser console for specific CORS messages

**Missing Dependencies**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📊 API Sources

### Free APIs Used
- **wttr.in** - Weather data (no key required)
- **quotable.io** - Inspirational quotes
- **restcountries.com** - Country information
- **randomuser.me** - User profiles
- **catfact.ninja** - Cat facts
- **ipapi.co** - IP geolocation
- **api.coinbase.com** - Cryptocurrency prices
- **dog.ceo** - Dog images
- **jsonplaceholder.typicode.com** - Sample data
- **boredapi.com** - Activity suggestions

## 🎨 UI/UX Features

### Design Elements
- **Modern Gradient Background**: Eye-catching visual design
- **Card-based Layout**: Clean, organized widgets
- **Responsive Grid**: Adapts to different screen sizes
- **Loading Animations**: Smooth user experience
- **Error States**: Clear error messaging
- **Hover Effects**: Interactive feedback

### Accessibility
- **Semantic HTML**: Proper markup structure
- **Keyboard Navigation**: Tab-friendly interface
- **Color Contrast**: Readable text combinations
- **Alt Text**: Image descriptions for screen readers

## 📈 Performance

### Optimization Features
- **Async/Await**: Non-blocking API calls
- **Error Boundaries**: Graceful error handling
- **Lazy Loading**: On-demand data fetching
- **Caching Headers**: Browser caching optimization
- **Minified Assets**: Optimized file sizes

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Make changes and test thoroughly
4. Commit changes: `git commit -m "Add feature"`
5. Push to branch: `git push origin feature-name`
6. Submit pull request

### Code Standards
- Use ES6+ JavaScript features
- Follow consistent indentation (2 spaces)
- Add comments for complex logic
- Test all API integrations
- Ensure responsive design

## 📝 License

This project is part of a Full Stack Development assignment and is intended for educational purposes.

## 👨‍💻 Author

**Muskan Jain**  
Student ID: 30_MuskanJain_701  
Course: Full Stack Development  
Assignment: Problem 6 - API Utility Dashboard

---

## 🎉 Conclusion

This API Utility Dashboard demonstrates comprehensive full-stack development skills including:

- **Backend API Integration**: Server-side API calls with proper error handling
- **Frontend API Integration**: Client-side API calls with modern JavaScript
- **Security Implementation**: Production-ready security measures
- **Responsive Design**: Mobile-first CSS approach
- **Performance Optimization**: Efficient data fetching and rendering
- **User Experience**: Intuitive interface with loading states and error handling

The project showcases the ability to work with multiple external APIs, implement both server-side and client-side API calls, and create a professional, user-friendly web application.
