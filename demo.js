const fs = require('fs');

try {
    // Reading JSON file synchronously for simplicity in this demo demo
    const data = fs.readFileSync('data.json', 'utf8');
    
    // Parsing JSON string into JS object
    const products = JSON.parse(data);

    console.log("--- Product Inventory ---");
    products.forEach(product => {
        console.log(`Product: ${product.name}`);
        console.log(`Brand: ${product.brand}`);
        console.log(`Price: $${product.price}`);
        console.log('Specs:', product.specs);
        console.log('-------------------------');
    });
} catch (err) {
    console.error("Error reading or parsing JSON:", err);
}
