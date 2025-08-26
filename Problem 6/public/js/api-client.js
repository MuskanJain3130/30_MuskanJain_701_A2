// API Client for Frontend API calls
class APIClient {
    constructor() {
        this.baseURL = window.location.origin;
    }

    // Helper method for making requests
    async makeRequest(url, options = {}) {
        try {
            const response = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    // Backend API calls (through our server)
    async getWeather(city) {
        return this.makeRequest(`${this.baseURL}/api/weather/${encodeURIComponent(city)}`);
    }

    async getQuote() {
        return this.makeRequest(`${this.baseURL}/api/quote`);
    }

    async getCountryInfo(country) {
        return this.makeRequest(`${this.baseURL}/api/country/${encodeURIComponent(country)}`);
    }

    async getRandomUser() {
        return this.makeRequest(`${this.baseURL}/api/random-user`);
    }

    async getCatFact() {
        return this.makeRequest(`${this.baseURL}/api/cat-fact`);
    }

    async getIPInfo() {
        return this.makeRequest(`${this.baseURL}/api/ip-info`);
    }

    async getAPIStatus() {
        return this.makeRequest(`${this.baseURL}/api/health`);
    }

    // Frontend API calls (direct to external APIs)
    async getCryptoPrices(currency) {
        try {
            const response = await fetch(`https://api.coinbase.com/v2/exchange-rates?currency=${currency}`);
            if (!response.ok) throw new Error('Failed to fetch crypto data');
            const data = await response.json();
            
            return {
                success: true,
                data: {
                    currency: currency,
                    usd: `$${parseFloat(data.data.rates.USD).toFixed(2)}`,
                    eur: `€${parseFloat(data.data.rates.EUR).toFixed(2)}`,
                    gbp: `£${parseFloat(data.data.rates.GBP).toFixed(2)}`,
                    inr: `₹${parseFloat(data.data.rates.INR).toFixed(2)}`
                },
                source: 'Frontend API Call'
            };
        } catch (error) {
            throw new Error(`Crypto API error: ${error.message}`);
        }
    }

    async getDogImage() {
        try {
            const response = await fetch('https://dog.ceo/api/breeds/image/random');
            if (!response.ok) throw new Error('Failed to fetch dog image');
            const data = await response.json();
            
            return {
                success: true,
                data: {
                    imageUrl: data.message,
                    breed: this.extractBreedFromUrl(data.message)
                },
                source: 'Frontend API Call'
            };
        } catch (error) {
            throw new Error(`Dog API error: ${error.message}`);
        }
    }

    async getPosts(limit = 5) {
        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${limit}`);
            if (!response.ok) throw new Error('Failed to fetch posts');
            const data = await response.json();
            
            return {
                success: true,
                data: data.map(post => ({
                    id: post.id,
                    title: post.title,
                    body: post.body.substring(0, 100) + '...',
                    userId: post.userId
                })),
                source: 'Frontend API Call'
            };
        } catch (error) {
            throw new Error(`Posts API error: ${error.message}`);
        }
    }

    async getActivity() {
        try {
            const response = await fetch('https://www.boredapi.com/api/activity');
            if (!response.ok) throw new Error('Failed to fetch activity');
            const data = await response.json();
            
            return {
                success: true,
                data: {
                    activity: data.activity,
                    type: data.type,
                    participants: data.participants,
                    price: data.price,
                    link: data.link || 'No link available',
                    key: data.key,
                    accessibility: data.accessibility
                },
                source: 'Frontend API Call'
            };
        } catch (error) {
            throw new Error(`Activity API error: ${error.message}`);
        }
    }

    async getJoke() {
        try {
            const response = await fetch('https://official-joke-api.appspot.com/random_joke');
            if (!response.ok) throw new Error('Failed to fetch joke');
            const data = await response.json();
            
            return {
                success: true,
                data: {
                    setup: data.setup,
                    punchline: data.punchline,
                    type: data.type,
                    id: data.id
                },
                source: 'Frontend API Call'
            };
        } catch (error) {
            throw new Error(`Joke API error: ${error.message}`);
        }
    }

    async getAdvice() {
        try {
            const response = await fetch('https://api.adviceslip.com/advice');
            if (!response.ok) throw new Error('Failed to fetch advice');
            const data = await response.json();
            
            return {
                success: true,
                data: {
                    advice: data.slip.advice,
                    id: data.slip.id
                },
                source: 'Frontend API Call'
            };
        } catch (error) {
            throw new Error(`Advice API error: ${error.message}`);
        }
    }

    // Helper method to extract breed from dog image URL
    extractBreedFromUrl(url) {
        try {
            const parts = url.split('/');
            const breedPart = parts[4]; // breeds/[breed-name]/images
            return breedPart ? breedPart.replace('-', ' ').toUpperCase() : 'Unknown';
        } catch {
            return 'Unknown';
        }
    }

    // Test all APIs
    async testAllAPIs() {
        const tests = [
            { name: 'Weather API', test: () => this.getWeather('London') },
            { name: 'Quote API', test: () => this.getQuote() },
            { name: 'Country API', test: () => this.getCountryInfo('USA') },
            { name: 'Random User API', test: () => this.getRandomUser() },
            { name: 'Cat Facts API', test: () => this.getCatFact() },
            { name: 'IP Info API', test: () => this.getIPInfo() },
            { name: 'Crypto API', test: () => this.getCryptoPrices('BTC') },
            { name: 'Dog Images API', test: () => this.getDogImage() },
            { name: 'Posts API', test: () => this.getPosts(3) },
            { name: 'Activity API', test: () => this.getActivity() }
        ];

        const results = [];
        
        for (const testCase of tests) {
            try {
                await testCase.test();
                results.push({ name: testCase.name, status: 'success' });
            } catch (error) {
                results.push({ name: testCase.name, status: 'error', error: error.message });
            }
        }

        return {
            success: true,
            data: results,
            source: 'API Test Suite'
        };
    }
}

// Create global API client instance
window.apiClient = new APIClient();
