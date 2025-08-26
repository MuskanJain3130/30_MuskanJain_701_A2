const express = require('express');
const axios = require('axios');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const moment = require('moment');
require('dotenv').config();

const app = express();

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// CORS
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3006',
    credentials: true
}));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API Routes - Backend API calls

// 1. Weather API (OpenWeatherMap alternative - using wttr.in - no key required)
app.get('/api/weather/:city', async (req, res) => {
    try {
        const city = req.params.city;
        
        // Using wttr.in API (free, no key required)
        const response = await axios.get(`https://wttr.in/${city}?format=j1`);
        
        const weatherData = response.data;
        const current = weatherData.current_condition[0];
        const today = weatherData.weather[0];
        
        const processedData = {
            city: city,
            temperature: `${current.temp_C}°C`,
            temperatureF: `${current.temp_F}°F`,
            description: current.weatherDesc[0].value,
            humidity: `${current.humidity}%`,
            windSpeed: `${current.windspeedKmph} km/h`,
            feelsLike: `${current.FeelsLikeC}°C`,
            uvIndex: current.uvIndex,
            visibility: `${current.visibility} km`,
            pressure: `${current.pressure} mb`,
            forecast: weatherData.weather.slice(0, 3).map(day => ({
                date: day.date,
                maxTemp: `${day.maxtempC}°C`,
                minTemp: `${day.mintempC}°C`,
                description: day.hourly[0].weatherDesc[0].value
            })),
            timestamp: moment().format('YYYY-MM-DD HH:mm:ss')
        };
        
        res.json({
            success: true,
            data: processedData,
            source: 'Backend API Call'
        });
        
    } catch (error) {
        console.error('Weather API error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch weather data',
            error: error.message
        });
    }
});

// 2. Random Quote API (quotable.io - no key// Quote API endpoint - Using alternative API
app.get('/api/quote', async (req, res) => {
    try {
        // Try primary API first
        let response;
        try {
            response = await axios.get('https://api.quotable.io/random', {
                timeout: 3000
            });
        } catch (primaryError) {
            // Fallback to alternative quote API
            console.log('Primary quote API failed, using fallback...');
            response = await axios.get('https://zenquotes.io/api/random', {
                timeout: 3000
            });
            
            // ZenQuotes has different response format
            const quoteData = response.data[0];
            return res.json({
                success: true,
                data: {
                    content: quoteData.q,
                    author: quoteData.a,
                    tags: ['inspiration']
                },
                source: 'Backend API Call (Fallback)'
            });
        }
        
        res.json({
            success: true,
            data: {
                content: response.data.content,
                author: response.data.author,
                tags: response.data.tags
            },
            source: 'Backend API Call'
        });
    } catch (error) {
        console.error('Quote API error:', error.message);
        // Provide a static fallback quote
        res.json({
            success: true,
            data: {
                content: "The only way to do great work is to love what you do.",
                author: "Steve Jobs",
                tags: ['inspiration', 'work']
            },
            source: 'Backend API Call (Static Fallback)'
        });
    }
});

// 3. Country Information API (restcountries.com - no key required)
app.get('/api/country/:name', async (req, res) => {
    try {
        const countryName = req.params.name;
        const response = await axios.get(`https://restcountries.com/v3.1/name/${countryName}`);
        
        const country = response.data[0];
        
        const processedData = {
            name: country.name.common,
            officialName: country.name.official,
            capital: country.capital ? country.capital[0] : 'N/A',
            population: country.population.toLocaleString(),
            area: `${country.area.toLocaleString()} km²`,
            region: country.region,
            subregion: country.subregion,
            languages: Object.values(country.languages || {}).join(', '),
            currencies: Object.values(country.currencies || {}).map(c => `${c.name} (${c.symbol})`).join(', '),
            flag: country.flag,
            flagUrl: country.flags.png,
            coatOfArms: country.coatOfArms.png,
            timezones: country.timezones.slice(0, 3).join(', '),
            borders: country.borders ? country.borders.slice(0, 5).join(', ') : 'None'
        };
        
        res.json({
            success: true,
            data: processedData,
            source: 'Backend API Call'
        });
        
    } catch (error) {
        console.error('Country API error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch country data',
            error: error.message
        });
    }
});

// 4. Cat Facts API (catfact.ninja - no key required)
app.get('/api/cat-fact', async (req, res) => {
    try {
        const response = await axios.get('https://catfact.ninja/fact');
        
        res.json({
            success: true,
            data: {
                fact: response.data.fact,
                length: response.data.length
            },
            source: 'Backend API Call'
        });
        
    } catch (error) {
        console.error('Cat Facts API error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch cat fact',
            error: error.message
        });
    }
});

// 5. JSONPlaceholder API - Posts (jsonplaceholder.typicode.com - no key required)
app.get('/api/posts', async (req, res) => {
    try {
        const limit = req.query.limit || 5;
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts?_limit=${limit}`);
        
        const processedPosts = response.data.map(post => ({
            id: post.id,
            title: post.title,
            body: post.body.substring(0, 100) + '...',
            userId: post.userId
        }));
        
        res.json({
            success: true,
            data: processedPosts,
            source: 'Backend API Call'
        });
        
    } catch (error) {
        console.error('Posts API error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch posts',
            error: error.message
        });
    }
});

// 6. Random User API (randomuser.me - no key required)
app.get('/api/random-user', async (req, res) => {
    try {
        const response = await axios.get('https://randomuser.me/api/');
        const user = response.data.results[0];
        
        const processedData = {
            name: `${user.name.first} ${user.name.last}`,
            email: user.email,
            phone: user.phone,
            location: `${user.location.city}, ${user.location.country}`,
            picture: user.picture.large,
            age: user.dob.age,
            nationality: user.nat,
            username: user.login.username
        };
        
        res.json({
            success: true,
            data: processedData,
            source: 'Backend API Call'
        });
        
    } catch (error) {
        console.error('Random User API error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch random user',
            error: error.message
        });
    }
});

// 7. Cryptocurrency Prices API (coinbase - no key required)
app.get('/api/crypto/:currency', async (req, res) => {
    try {
        const currency = req.params.currency.toUpperCase();
        const response = await axios.get(`https://api.coinbase.com/v2/exchange-rates?currency=${currency}`);
        
        const rates = response.data.data.rates;
        
        const processedData = {
            currency: currency,
            usd: `$${parseFloat(rates.USD).toFixed(2)}`,
            eur: `€${parseFloat(rates.EUR).toFixed(2)}`,
            gbp: `£${parseFloat(rates.GBP).toFixed(2)}`,
            inr: `₹${parseFloat(rates.INR).toFixed(2)}`,
            timestamp: moment().format('YYYY-MM-DD HH:mm:ss')
        };
        
        res.json({
            success: true,
            data: processedData,
            source: 'Backend API Call'
        });
        
    } catch (error) {
        console.error('Crypto API error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch cryptocurrency data',
            error: error.message
        });
    }
});

// 8. IP Geolocation API (ipapi.co - no key required for basic usage)
app.get('/api/ip-info/:ip?', async (req, res) => {
    try {
        const ip = req.params.ip || 'check'; // 'check' gets client's IP
        const response = await axios.get(`https://ipapi.co/${ip}/json/`);
        
        const processedData = {
            ip: response.data.ip,
            city: response.data.city,
            region: response.data.region,
            country: response.data.country_name,
            countryCode: response.data.country_code,
            timezone: response.data.timezone,
            isp: response.data.org,
            latitude: response.data.latitude,
            longitude: response.data.longitude,
            postal: response.data.postal
        };
        
        res.json({
            success: true,
            data: processedData,
            source: 'Backend API Call'
        });
        
    } catch (error) {
        console.error('IP Info API error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch IP information',
            error: error.message
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'API Utility Dashboard is running',
        timestamp: moment().format('YYYY-MM-DD HH:mm:ss'),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

const PORT = process.env.PORT || 3006;
app.listen(PORT, () => {
    console.log(`🚀 API Utility Dashboard running on http://localhost:${PORT}`);
    console.log(`📡 Backend API endpoints available at http://localhost:${PORT}/api`);
    console.log(`🌐 Frontend available at http://localhost:${PORT}`);
    console.log(`🔧 Environment: ${process.env.NODE_ENV}`);
});
