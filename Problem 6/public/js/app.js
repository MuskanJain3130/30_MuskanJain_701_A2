// Main application JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all widgets
    initializeWidgets();
    
    // Set up event listeners
    setupEventListeners();
    
    // Load initial data for some widgets
    loadInitialData();
});

function initializeWidgets() {
    console.log('Initializing API Dashboard...');
}

function setupEventListeners() {
    // Weather widget
    const weatherBtn = document.getElementById('weatherBtn');
    const cityInput = document.getElementById('cityInput');
    
    if (weatherBtn && cityInput) {
        weatherBtn.addEventListener('click', () => fetchWeather());
        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') fetchWeather();
        });
    }

    // Quote widget
    const quoteBtn = document.getElementById('quoteBtn');
    if (quoteBtn) {
        quoteBtn.addEventListener('click', () => fetchQuote());
    }

    // Country widget
    const countryBtn = document.getElementById('countryBtn');
    const countryInput = document.getElementById('countryInput');
    
    if (countryBtn && countryInput) {
        countryBtn.addEventListener('click', () => fetchCountryInfo());
        countryInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') fetchCountryInfo();
        });
    }

    // Random User widget
    const userBtn = document.getElementById('userBtn');
    if (userBtn) {
        userBtn.addEventListener('click', () => fetchRandomUser());
    }

    // Cat Fact widget
    const catBtn = document.getElementById('catBtn');
    if (catBtn) {
        catBtn.addEventListener('click', () => fetchCatFact());
    }

    // Crypto widget
    const cryptoBtn = document.getElementById('cryptoBtn');
    const cryptoSelect = document.getElementById('cryptoSelect');
    
    if (cryptoBtn && cryptoSelect) {
        cryptoBtn.addEventListener('click', () => fetchCryptoPrices());
        cryptoSelect.addEventListener('change', () => fetchCryptoPrices());
    }

    // Dog Image widget
    const dogBtn = document.getElementById('dogBtn');
    if (dogBtn) {
        dogBtn.addEventListener('click', () => fetchDogImage());
    }

    // IP Info widget
    const ipBtn = document.getElementById('ipBtn');
    if (ipBtn) {
        ipBtn.addEventListener('click', () => fetchIPInfo());
    }

    // Posts widget
    const postsBtn = document.getElementById('postsBtn');
    if (postsBtn) {
        postsBtn.addEventListener('click', () => fetchPosts());
    }

    // Activity widget
    const activityBtn = document.getElementById('activityBtn');
    if (activityBtn) {
        activityBtn.addEventListener('click', () => fetchActivity());
    }

    // API Status widget
    const statusBtn = document.getElementById('statusBtn');
    if (statusBtn) {
        statusBtn.addEventListener('click', () => fetchAPIStatus());
    }

    // Test All APIs widget
    const testBtn = document.getElementById('testBtn');
    if (testBtn) {
        testBtn.addEventListener('click', () => testAllAPIs());
    }
}

function loadInitialData() {
    // Load some initial data
    fetchQuote();
    fetchCatFact();
    fetchAPIStatus();
}

// Weather Functions
async function fetchWeather() {
    const cityInput = document.getElementById('cityInput');
    const weatherResult = document.getElementById('weatherResult');
    const weatherBtn = document.getElementById('weatherBtn');
    
    const city = cityInput.value.trim();
    if (!city) {
        showError(weatherResult, 'Please enter a city name');
        return;
    }

    try {
        showLoading(weatherResult, weatherBtn);
        const response = await apiClient.getWeather(city);
        
        if (response.success) {
            displayWeatherData(weatherResult, response.data);
        } else {
            showError(weatherResult, response.error || 'Failed to fetch weather data');
        }
    } catch (error) {
        showError(weatherResult, error.message);
    } finally {
        hideLoading(weatherBtn);
    }
}

function displayWeatherData(container, data) {
    container.innerHTML = `
        <div class="weather-data">
            <div class="weather-item">
                <div class="label">Location</div>
                <div class="value">${data.location || 'N/A'}</div>
            </div>
            <div class="weather-item">
                <div class="label">Temperature</div>
                <div class="value">${data.temperature || 'N/A'}</div>
            </div>
            <div class="weather-item">
                <div class="label">Condition</div>
                <div class="value">${data.condition || 'N/A'}</div>
            </div>
            <div class="weather-item">
                <div class="label">Humidity</div>
                <div class="value">${data.humidity || 'N/A'}</div>
            </div>
            <div class="weather-item">
                <div class="label">Wind</div>
                <div class="value">${data.wind || 'N/A'}</div>
            </div>
            <div class="weather-item">
                <div class="label">Feels Like</div>
                <div class="value">${data.feelsLike || 'N/A'}</div>
            </div>
        </div>
    `;
}

// Quote Functions
async function fetchQuote() {
    const quoteResult = document.getElementById('quoteResult');
    const quoteBtn = document.getElementById('quoteBtn');
    
    try {
        showLoading(quoteResult, quoteBtn);
        const response = await apiClient.getQuote();
        
        if (response.success) {
            displayQuote(quoteResult, response.data);
        } else {
            showError(quoteResult, response.error || 'Failed to fetch quote');
        }
    } catch (error) {
        showError(quoteResult, error.message);
    } finally {
        hideLoading(quoteBtn);
    }
}

function displayQuote(container, data) {
    container.innerHTML = `
        <div class="quote-text">"${data.content}"</div>
        <div class="quote-author">— ${data.author}</div>
    `;
}

// Country Functions
async function fetchCountryInfo() {
    const countryInput = document.getElementById('countryInput');
    const countryResult = document.getElementById('countryResult');
    const countryBtn = document.getElementById('countryBtn');
    
    const country = countryInput.value.trim();
    if (!country) {
        showError(countryResult, 'Please enter a country name');
        return;
    }

    try {
        showLoading(countryResult, countryBtn);
        const response = await apiClient.getCountryInfo(country);
        
        if (response.success) {
            displayCountryData(countryResult, response.data);
        } else {
            showError(countryResult, response.error || 'Failed to fetch country data');
        }
    } catch (error) {
        showError(countryResult, error.message);
    } finally {
        hideLoading(countryBtn);
    }
}

function displayCountryData(container, data) {
    container.innerHTML = `
        <div class="flag-display">
            <img src="${data.flag}" alt="${data.name} flag" onerror="this.style.display='none'">
        </div>
        <div class="country-info">
            <div class="country-item">
                <div class="label">Name</div>
                <div class="value">${data.name}</div>
            </div>
            <div class="country-item">
                <div class="label">Capital</div>
                <div class="value">${data.capital}</div>
            </div>
            <div class="country-item">
                <div class="label">Population</div>
                <div class="value">${data.population}</div>
            </div>
            <div class="country-item">
                <div class="label">Region</div>
                <div class="value">${data.region}</div>
            </div>
            <div class="country-item">
                <div class="label">Languages</div>
                <div class="value">${data.languages}</div>
            </div>
            <div class="country-item">
                <div class="label">Currency</div>
                <div class="value">${data.currency}</div>
            </div>
        </div>
    `;
}

// Random User Functions
async function fetchRandomUser() {
    const userResult = document.getElementById('userResult');
    const userBtn = document.getElementById('userBtn');
    
    try {
        showLoading(userResult, userBtn);
        const response = await apiClient.getRandomUser();
        
        if (response.success) {
            displayUserData(userResult, response.data);
        } else {
            showError(userResult, response.error || 'Failed to fetch user data');
        }
    } catch (error) {
        showError(userResult, error.message);
    } finally {
        hideLoading(userBtn);
    }
}

function displayUserData(container, data) {
    container.innerHTML = `
        <div class="user-profile">
            <img src="${data.picture}" alt="User Avatar" class="user-avatar" onerror="this.src='data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"80\" viewBox=\"0 0 24 24\" fill=\"%23ccc\"><path d=\"M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z\"/></svg>'">
            <div class="user-details">
                <div class="name">${data.name}</div>
                <div class="info">📧 ${data.email}</div>
                <div class="info">📱 ${data.phone}</div>
                <div class="info">📍 ${data.location}</div>
                <div class="info">🎂 ${data.age} years old</div>
            </div>
        </div>
    `;
}

// Cat Fact Functions
async function fetchCatFact() {
    const catResult = document.getElementById('catResult');
    const catBtn = document.getElementById('catBtn');
    
    try {
        showLoading(catResult, catBtn);
        const response = await apiClient.getCatFact();
        
        if (response.success) {
            displayCatFact(catResult, response.data);
        } else {
            showError(catResult, response.error || 'Failed to fetch cat fact');
        }
    } catch (error) {
        showError(catResult, error.message);
    } finally {
        hideLoading(catBtn);
    }
}

function displayCatFact(container, data) {
    container.innerHTML = `
        <div class="cat-fact">${data.fact}</div>
    `;
}

// Crypto Functions
async function fetchCryptoPrices() {
    const cryptoSelect = document.getElementById('cryptoSelect');
    const cryptoResult = document.getElementById('cryptoResult');
    const cryptoBtn = document.getElementById('cryptoBtn');
    
    const currency = cryptoSelect.value;
    
    try {
        showLoading(cryptoResult, cryptoBtn);
        const response = await apiClient.getCryptoPrices(currency);
        
        if (response.success) {
            displayCryptoData(cryptoResult, response.data);
        } else {
            showError(cryptoResult, response.error || 'Failed to fetch crypto data');
        }
    } catch (error) {
        showError(cryptoResult, error.message);
    } finally {
        hideLoading(cryptoBtn);
    }
}

function displayCryptoData(container, data) {
    container.innerHTML = `
        <div class="crypto-prices">
            <div class="crypto-item">
                <div class="currency">USD</div>
                <div class="price">${data.usd}</div>
            </div>
            <div class="crypto-item">
                <div class="currency">EUR</div>
                <div class="price">${data.eur}</div>
            </div>
            <div class="crypto-item">
                <div class="currency">GBP</div>
                <div class="price">${data.gbp}</div>
            </div>
            <div class="crypto-item">
                <div class="currency">INR</div>
                <div class="price">${data.inr}</div>
            </div>
        </div>
    `;
}

// Dog Image Functions
async function fetchDogImage() {
    const dogResult = document.getElementById('dogResult');
    const dogBtn = document.getElementById('dogBtn');
    
    try {
        showLoading(dogResult, dogBtn);
        const response = await apiClient.getDogImage();
        
        if (response.success) {
            displayDogImage(dogResult, response.data);
        } else {
            showError(dogResult, response.error || 'Failed to fetch dog image');
        }
    } catch (error) {
        showError(dogResult, error.message);
    } finally {
        hideLoading(dogBtn);
    }
}

function displayDogImage(container, data) {
    container.innerHTML = `
        <div class="dog-image">
            <img src="${data.imageUrl}" alt="Random Dog" onerror="this.parentElement.innerHTML='<p>Failed to load image</p>'">
            <p><strong>Breed:</strong> ${data.breed}</p>
        </div>
    `;
}

// IP Info Functions
async function fetchIPInfo() {
    const ipResult = document.getElementById('ipResult');
    const ipBtn = document.getElementById('ipBtn');
    
    try {
        showLoading(ipResult, ipBtn);
        const response = await apiClient.getIPInfo();
        
        if (response.success) {
            displayIPData(ipResult, response.data);
        } else {
            showError(ipResult, response.error || 'Failed to fetch IP info');
        }
    } catch (error) {
        showError(ipResult, error.message);
    } finally {
        hideLoading(ipBtn);
    }
}

function displayIPData(container, data) {
    container.innerHTML = `
        <div class="ip-info">
            <div class="ip-item">
                <div class="label">IP Address</div>
                <div class="value">${data.ip}</div>
            </div>
            <div class="ip-item">
                <div class="label">City</div>
                <div class="value">${data.city}</div>
            </div>
            <div class="ip-item">
                <div class="label">Region</div>
                <div class="value">${data.region}</div>
            </div>
            <div class="ip-item">
                <div class="label">Country</div>
                <div class="value">${data.country}</div>
            </div>
            <div class="ip-item">
                <div class="label">ISP</div>
                <div class="value">${data.org}</div>
            </div>
            <div class="ip-item">
                <div class="label">Timezone</div>
                <div class="value">${data.timezone}</div>
            </div>
        </div>
    `;
}

// Posts Functions
async function fetchPosts() {
    const postsResult = document.getElementById('postsResult');
    const postsBtn = document.getElementById('postsBtn');
    
    try {
        showLoading(postsResult, postsBtn);
        const response = await apiClient.getPosts(5);
        
        if (response.success) {
            displayPosts(postsResult, response.data);
        } else {
            showError(postsResult, response.error || 'Failed to fetch posts');
        }
    } catch (error) {
        showError(postsResult, error.message);
    } finally {
        hideLoading(postsBtn);
    }
}

function displayPosts(container, posts) {
    const postsHTML = posts.map(post => `
        <div class="post-item">
            <div class="post-title">${post.title}</div>
            <div class="post-body">${post.body}</div>
        </div>
    `).join('');
    
    container.innerHTML = `<div class="posts-list">${postsHTML}</div>`;
}

// Activity Functions
async function fetchActivity() {
    const activityResult = document.getElementById('activityResult');
    const activityBtn = document.getElementById('activityBtn');
    
    try {
        showLoading(activityResult, activityBtn);
        const response = await apiClient.getActivity();
        
        if (response.success) {
            displayActivity(activityResult, response.data);
        } else {
            showError(activityResult, response.error || 'Failed to fetch activity');
        }
    } catch (error) {
        showError(activityResult, error.message);
    } finally {
        hideLoading(activityBtn);
    }
}

function displayActivity(container, data) {
    container.innerHTML = `
        <div class="activity-suggestion">
            <div class="activity-text">${data.activity}</div>
            <div class="activity-type">${data.type}</div>
            <p><strong>Participants:</strong> ${data.participants}</p>
            <p><strong>Price Level:</strong> ${data.price === 0 ? 'Free' : data.price}</p>
        </div>
    `;
}

// API Status Functions
async function fetchAPIStatus() {
    const statusResult = document.getElementById('statusResult');
    const statusBtn = document.getElementById('statusBtn');
    
    try {
        showLoading(statusResult, statusBtn);
        const response = await apiClient.getAPIStatus();
        
        if (response.success) {
            displayAPIStatus(statusResult, response.data);
        } else {
            showError(statusResult, response.error || 'Failed to fetch API status');
        }
    } catch (error) {
        showError(statusResult, error.message);
    } finally {
        hideLoading(statusBtn);
    }
}

function displayAPIStatus(container, data) {
    container.innerHTML = `
        <div class="status-grid">
            <div class="status-item">
                <div class="label">Status</div>
                <div class="value">${data.status}</div>
            </div>
            <div class="status-item">
                <div class="label">Uptime</div>
                <div class="value">${data.uptime}</div>
            </div>
            <div class="status-item">
                <div class="label">Memory</div>
                <div class="value">${data.memory}</div>
            </div>
            <div class="status-item">
                <div class="label">APIs</div>
                <div class="value">${data.apiCount}</div>
            </div>
        </div>
    `;
}

// Test All APIs Functions
async function testAllAPIs() {
    const testResult = document.getElementById('testResult');
    const testBtn = document.getElementById('testBtn');
    
    try {
        showLoading(testResult, testBtn);
        const response = await apiClient.testAllAPIs();
        
        if (response.success) {
            displayTestResults(testResult, response.data);
        } else {
            showError(testResult, response.error || 'Failed to run API tests');
        }
    } catch (error) {
        showError(testResult, error.message);
    } finally {
        hideLoading(testBtn);
    }
}

function displayTestResults(container, results) {
    const testsHTML = results.map(test => `
        <div class="test-item">
            <span class="test-name">${test.name}</span>
            <span class="test-status ${test.status}">${test.status.toUpperCase()}</span>
        </div>
    `).join('');
    
    container.innerHTML = `<div class="test-results">${testsHTML}</div>`;
}

// Utility Functions
function showLoading(container, button = null) {
    container.innerHTML = '<div class="loading">Loading...</div>';
    if (button) {
        button.disabled = true;
        button.textContent = 'Loading...';
    }
}

function hideLoading(button) {
    if (button) {
        button.disabled = false;
        button.textContent = button.getAttribute('data-original-text') || 'Fetch';
    }
}

function showError(container, message) {
    container.innerHTML = `<div class="error">Error: ${message}</div>`;
}

// Store original button text on page load
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.setAttribute('data-original-text', btn.textContent);
    });
});
