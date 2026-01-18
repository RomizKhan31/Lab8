document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const emailInput = document.getElementById('emailInput');
    const checkEmailBtn = document.getElementById('checkEmailBtn');
    const emailResult = document.getElementById('emailResult');
    const emailJson = document.getElementById('emailJson');

    const cityInput = document.getElementById('cityInput');
    const checkWeatherBtn = document.getElementById('checkWeatherBtn');
    const weatherResult = document.getElementById('weatherResult');
    const weatherJson = document.getElementById('weatherJson');

    // Email Check Logic (Expert Implementation)
    checkEmailBtn.addEventListener('click', async () => {
        const email = emailInput.value.trim();
        if (!email) {
            emailResult.innerHTML = '<p class="error">Please enter an email address.</p>';
            return;
        }

        emailResult.innerHTML = '<div class="loading-shimmer">Checking reputation...</div>';

        try {
            const response = await fetch(`https://api.mailcheck.ai/email/${encodeURIComponent(email)}`);
            if (!response.ok) throw new Error('API request failed');

            const data = await response.json();
            emailJson.textContent = JSON.stringify(data, null, 2);

            // Mapping MailCheck.ai data to our Expert UI
            const isDisposable = data.disposable === true;
            const isValid = data.mx === true;
            const commonWebmails = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com'];
            const isWebmail = commonWebmails.includes(data.domain);

            let statusHTML = '';

            if (isValid && !isDisposable) {
                statusHTML = `
                    <div class="status-card success-bg text-white">
                        <div class="status-header">✓ Trusted Email</div>
                        <p>This is a <strong>${isWebmail ? 'Webmail' : 'Private'}</strong> account. It passed MX and deliverability checks.</p>
                    </div>
                `;
            } else if (isDisposable) {
                statusHTML = `
                    <div class="status-card error-bg">
                        <div class="status-header">⚠ Disposable Detected</div>
                        <p>This email address belongs to a temporary or disposable service and is not suitable for registration.</p>
                    </div>
                `;
            } else {
                statusHTML = `
                    <div class="status-card error-bg">
                        <div class="status-header">✖ Invalid Account</div>
                        <p>The mailbox does not exist or the domain has no valid mail servers (MX records).</p>
                    </div>
                `;
            }

            emailResult.innerHTML = statusHTML;

        } catch (error) {
            console.error('Email Validation Error:', error);
            emailResult.innerHTML = `<div class="status-card error-bg"><p>Service error: ${error.message}</p></div>`;
        }
    });

    // Weather Check Logic
    checkWeatherBtn.addEventListener('click', async () => {
        const city = cityInput.value.trim();
        if (!city) return;

        weatherResult.innerHTML = '<p class="placeholder-text">Searching...</p>';

        try {
            // Step 1: Geocoding (Convert city to lat/lon)
            const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
            const geoData = await geoRes.json();

            if (!geoData.results || geoData.results.length === 0) {
                weatherResult.innerHTML = `<p class="error">City not found.</p>`;
                return;
            }

            const { latitude, longitude, name, country } = geoData.results[0];

            // Step 2: Get Weather
            const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
            const weatherData = await weatherRes.json();

            weatherJson.textContent = JSON.stringify({ location: { name, country }, weather: weatherData }, null, 2);

            const temp = weatherData.current_weather.temperature;
            const wind = weatherData.current_weather.windspeed;

            weatherResult.innerHTML = `
                <div>
                    <strong>${name}, ${country}</strong><br>
                    <span style="font-size: 1.5rem; font-weight: 600;">${temp}°C</span><br>
                    Wind Speed: ${wind} km/h
                </div>
            `;
        } catch (error) {
            weatherResult.innerHTML = `<p class="error">Error: ${error.message}</p>`;
        }
    });
});
