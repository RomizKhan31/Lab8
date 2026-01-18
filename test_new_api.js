async function testNewAPIs() {
    const email = 'test@gmail.com';

    console.log("--- Testing Eva API ---");
    try {
        const res = await fetch(`https://api.eva.pingutil.com/email?email=${email}`);
        const data = await res.json();
        console.log("Eva API Result:", JSON.stringify(data, null, 2));
    } catch (e) {
        console.log("Eva API failed:", e.message);
    }

    console.log("\n--- Testing MailCheck.ai ---");
    try {
        const res = await fetch(`https://api.mailcheck.ai/email/${email}`);
        const data = await res.json();
        console.log("MailCheck.ai Result:", JSON.stringify(data, null, 2));
    } catch (e) {
        console.log("MailCheck.ai failed:", e.message);
    }
}

testNewAPIs();
