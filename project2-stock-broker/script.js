// all the stocks we support with their starting prices
const STOCK_DATA = {
    'GOOG': { name: 'Google', basePrice: 2800 },
    'TSLA': { name: 'Tesla', basePrice: 250 },
    'AMZN': { name: 'Amazon', basePrice: 3400 },
    'META': { name: 'Meta', basePrice: 480 },
    'NVDA': { name: 'NVIDIA', basePrice: 900 }
};

// these will keep changing as prices update
let stockPrices = {};
let previousPrices = {};

// keeping track of current user and timer
let currentUser = null;
let priceUpdateInterval = null;

// getting all the elements from html page
const elements = {
    loginScreen: document.getElementById('loginScreen'),
    dashboardScreen: document.getElementById('dashboardScreen'),
    loginForm: document.getElementById('loginForm'),
    emailInput: document.getElementById('email'),
    passwordInput: document.getElementById('password'),
    userEmailSpan: document.getElementById('userEmail'),
    lastUpdateSpan: document.getElementById('lastUpdate'),
    logoutBtn: document.getElementById('logoutBtn'),
    stockSelect: document.getElementById('stockSelect'),
    subscribeBtn: document.getElementById('subscribeBtn'),
    portfolioGrid: document.getElementById('portfolioGrid')
};

// set up starting prices for all stocks
function initializeStockPrices() {
    for (let symbol in STOCK_DATA) {
        const basePrice = STOCK_DATA[symbol].basePrice;
        // make prices a bit random to start with
        const variation = (Math.random() - 0.5) * 0.1; // ±5%
        stockPrices[symbol] = basePrice * (1 + variation);
        previousPrices[symbol] = stockPrices[symbol];
    }
}

// fill the dropdown with all available stocks
function populateStockDropdown() {
    elements.stockSelect.innerHTML = '<option value="">Select a stock to subscribe</option>';

    Object.keys(STOCK_DATA).forEach(symbol => {
        const option = document.createElement('option');
        option.value = symbol;
        option.textContent = `${STOCK_DATA[symbol].name} (${symbol})`;
        elements.stockSelect.appendChild(option);
    });
}

// when user tries to login
function handleLogin(event) {
    event.preventDefault();

    const email = elements.emailInput.value.trim();
    const password = elements.passwordInput.value.trim();

    // check if they filled both fields
    if (!email || !password) {
        alert('Please enter both email and password');
        return;
    }

    if (!email.includes('@')) {
        alert('Please enter a valid email address');
        return;
    }

    // create user object and load their saved stocks
    currentUser = {
        email: email,
        subscriptions: loadUserSubscriptions(email)
    };

    // save user info in browser
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    showDashboard();
}

// get user's previously saved stocks
function loadUserSubscriptions(email) {
    const saved = localStorage.getItem(`subscriptions_${email}`);
    return saved ? JSON.parse(saved) : [];
}

// save user's current stock list
function saveUserSubscriptions() {
    if (currentUser) {
        const key = `subscriptions_${currentUser.email}`;
        localStorage.setItem(key, JSON.stringify(currentUser.subscriptions));
    }
}

// when user clicks logout
function handleLogout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    stopPriceUpdates();
    showLoginScreen();
}

// go back to login page
function showLoginScreen() {
    elements.loginScreen.style.display = 'flex';
    elements.dashboardScreen.style.display = 'none';
    elements.emailInput.value = '';
    elements.passwordInput.value = '';
}

// show the main dashboard
function showDashboard() {
    elements.loginScreen.style.display = 'none';
    elements.dashboardScreen.style.display = 'block';
    elements.userEmailSpan.textContent = currentUser.email;

    updatePortfolioDisplay();
    startPriceUpdates();
}

// when user wants to subscribe to a stock
function handleSubscribe() {
    const selectedStock = elements.stockSelect.value;

    if (!selectedStock) return;

    // make sure they don't already have this stock
    if (currentUser.subscriptions.includes(selectedStock)) {
        alert('You are already subscribed to this stock!');
        return;
    }

    // add it to their list
    currentUser.subscriptions.push(selectedStock);
    saveUserSubscriptions();
    updatePortfolioDisplay();

    // clear the dropdown
    elements.stockSelect.value = '';
    elements.subscribeBtn.disabled = true;
}

// remove stock from user's list
function unsubscribeStock(symbol) {
    currentUser.subscriptions = currentUser.subscriptions.filter(s => s !== symbol);
    saveUserSubscriptions();
    updatePortfolioDisplay();
}

// refresh the portfolio section
function updatePortfolioDisplay() {
    const grid = elements.portfolioGrid;

    if (currentUser.subscriptions.length === 0) {
        grid.innerHTML = `
            <div class="no-stocks">
                <p>No stocks subscribed yet. Subscribe to stocks to see live prices!</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = '';
    currentUser.subscriptions.forEach(symbol => {
        createStockCard(symbol);
    });
}

// make a card for each stock
function createStockCard(symbol) {
    const currentPrice = stockPrices[symbol];
    const previousPrice = previousPrices[symbol];
    const change = currentPrice - previousPrice;
    const changePercent = (change / previousPrice) * 100;

    // figure out if price went up or down
    const isPositive = change >= 0;
    const cardClass = isPositive ? 'price-up' : 'price-down';
    const changeClass = isPositive ? 'positive' : 'negative';
    const arrow = isPositive ? '↗' : '↘';

    const card = document.createElement('div');
    card.className = `stock-card ${cardClass}`;
    card.innerHTML = `
        <div class="stock-header">
            <div class="stock-symbol">${symbol}</div>
            <button class="unsubscribe-btn" onclick="unsubscribeStock('${symbol}')">×</button>
        </div>
        <div class="stock-price">$${currentPrice.toFixed(2)}</div>
        <div class="price-change ${changeClass}">
            <span class="change-arrow">${arrow}</span>
            $${Math.abs(change).toFixed(2)} (${Math.abs(changePercent).toFixed(2)}%)
        </div>
    `;

    elements.portfolioGrid.appendChild(card);
}

// update all stock prices with random changes
function updateStockPrices() {
    Object.keys(stockPrices).forEach(symbol => {
        // remember the old price
        previousPrices[symbol] = stockPrices[symbol];

        // make a random price change (-2% to +2%)
        const changePercent = (Math.random() - 0.5) * 0.04;
        stockPrices[symbol] *= (1 + changePercent);

        // don't let prices go too crazy
        const basePrice = STOCK_DATA[symbol].basePrice;
        const maxPrice = basePrice * 1.3; // +30%
        const minPrice = basePrice * 0.7; // -30%

        if (stockPrices[symbol] > maxPrice) {
            stockPrices[symbol] = maxPrice;
        } else if (stockPrices[symbol] < minPrice) {
            stockPrices[symbol] = minPrice;
        }
    });

    // refresh the display if someone is logged in
    if (currentUser && currentUser.subscriptions.length > 0) {
        updatePortfolioDisplay();
    }

    // show when we last updated
    elements.lastUpdateSpan.textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
}

// start the price updating timer
function startPriceUpdates() {
    updateStockPrices(); // update right away
    priceUpdateInterval = setInterval(updateStockPrices, 1000);
}

// stop the price updates
function stopPriceUpdates() {
    if (priceUpdateInterval) {
        clearInterval(priceUpdateInterval);
        priceUpdateInterval = null;
    }
}

// set up all the click events
function setupEventListeners() {
    // when user submits login form
    elements.loginForm.addEventListener('submit', handleLogin);

    // logout button click
    elements.logoutBtn.addEventListener('click', handleLogout);

    // subscribe button click
    elements.subscribeBtn.addEventListener('click', handleSubscribe);

    // when user selects a stock from dropdown
    elements.stockSelect.addEventListener('change', function () {
        elements.subscribeBtn.disabled = !this.value;
    });

    // demo user buttons for quick login
    document.querySelectorAll('.demo-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const email = this.getAttribute('data-email');
            elements.emailInput.value = email;
            elements.passwordInput.value = 'demo123';
            handleLogin({ preventDefault: () => { } }); // fake event object
        });
    });
}

// see if user was already logged in before
function checkExistingSession() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    }
}

// start everything up
function initializeApp() {
    initializeStockPrices();
    populateStockDropdown();
    setupEventListeners();
    checkExistingSession();

    // make sure subscribe button starts disabled
    elements.subscribeBtn.disabled = true;

    // keep prices updating even if no one is logged in
    setInterval(updateStockPrices, 1000);
}

// run when page finishes loading
document.addEventListener('DOMContentLoaded', initializeApp);