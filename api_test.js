async function testAPIs() {
    console.log("--- Testing Weather API (Open-Meteo) ---");
    try {
        // Open-Meteo: Tokyo coordinates
        const weatherUrl = 'https://api.open-meteo.com/v1/forecast?latitude=35.6895&longitude=139.6917&current_weather=true';
        const weatherRes = await fetch(weatherUrl);
        const weatherData = await weatherRes.json();
        console.log("Weather in Tokyo:", JSON.stringify(weatherData.current_weather, null, 2));
    } catch (err) {
        console.error("Weather API Error:", err.message);
    }

    console.log("\n--- Testing Email Validation (disposable email check) ---");
    try {
        // Using a free disposable email check API that doesn't require keys for simple GET
        const emailUrl = 'https://disposable.debounce.io/?email=test@gmail.com';
        const emailRes = await fetch(emailUrl);
        const emailData = await emailRes.json();
        console.log("Email Check (test@gmail.com):", JSON.stringify(emailData, null, 2));
    } catch (err) {
        console.error("Email API Error:", err.message);
    }
}

testAPIs();
