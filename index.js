// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

// For parsing JSON body
app.use(express.json());

// Utility function to generate random float in range
function randomFloat(min, max, decimals = 2) {
    return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

// Utility function to generate random int in range
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Crypto insights logic (translated from Python)
function cryptoInsights(crypto_name, action = 'buy') {
    action = action.toLowerCase();
    if (!['buy', 'sell'].includes(action)) {
        return { error: "Action must be 'buy' or 'sell'" };
    }

    const name = crypto_name.charAt(0).toUpperCase() + crypto_name.slice(1);
    const symbol = crypto_name.toUpperCase().slice(0, 6);

    let current_price;
    if (crypto_name.toLowerCase().includes('bit')) current_price = randomFloat(0.01, 100000, 4);
    else if (crypto_name.toLowerCase().includes('eth')) current_price = randomFloat(0.01, 5000, 4);
    else current_price = randomFloat(0.01, 1, 4);

    const change_24h = randomFloat(-15, 25);
    const change_7d = randomFloat(-40, 60);
    const change_30d = randomFloat(-70, 100);
    const market_cap = Math.floor(current_price * randomFloat(5e8, 5e12));
    const volume_24h = Math.floor(market_cap * randomFloat(0.02, 0.3));
    const ath = current_price * randomFloat(1.2, 25);
    const atl = current_price * randomFloat(0.001, 0.7);
    const rank = randomInt(1, 500);
    const volatility = randomFloat(15, 90);
    let trend = ['Upward 📈', 'Downward 📉', 'Sideways ➡️'][randomInt(0, 2)];
    if (change_30d > 10) trend = 'Upward 📈';
    if (change_30d < -10) trend = 'Downward 📉';

    // Advice logic
    const buyGood = (text) => action === 'buy' ? `🟢 ${text} (FAYDA for BUY!)` : `🔴 ${text} (RISK if BUY)`;
    const sellGood = (text) => action === 'sell' ? `🔴 ${text} (FAYDA for SELL!)` : `🟢 ${text} (HOLD kar sakta)`;

    let quickTake;
    if (action === 'buy') {
        if (change_24h > 0 && change_30d > 0 && volatility < 60) quickTake = "🟢🟢 Strong buy signal detected. Entry point appears favorable with high profit potential.";
        else if (change_24h > 5) quickTake = "🟢 Moderate buy recommendation. Positive momentum observed, but consider waiting for a pullback.";
        else quickTake = "🟡 Neutral signal. Conduct additional research before purchasing. Current conditions appear risky.";
    } else {
        if (change_24h < 0 || volatility > 60) quickTake = "🔴🔴 Strong sell signal. Consider taking profits. Asset may continue declining.";
        else if (change_30d < -10) quickTake = "🔴 Moderate sell recommendation. Consider cutting losses.";
        else quickTake = "🟡 Hold position. Avoid selling at this time. Asset may appreciate further.";
    }

    return {
        name,
        symbol,
        action: action.toUpperCase(),
        current_price,
        change_24h,
        change_7d,
        change_30d,
        market_cap,
        volume_24h,
        ath,
        atl,
        rank,
        volatility,
        trend,
        buyGood,
        sellGood,
        quickTake,
        generated_on: new Date().toISOString()
    };
}

// Routes
app.get('/', (req, res) => {
    res.send("🚀 Crypto Insights API is running. Use /crypto?name=bitcoin&action=buy 🚀");
});

app.get('/crypto', (req, res) => {
    const { name, action } = req.query;
    if (!name) return res.status(400).json({ error: "Crypto name is required, e.g., ?name=bitcoin" });
    const insights = cryptoInsights(name, action || 'buy');
    res.json(insights);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
