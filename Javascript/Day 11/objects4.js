const products = [
    { pid: 100, pname: 'apple', band: '5G', price: 120000, display: 'led' },
    { pid: 101, pname: 'samsung', band: '5G', price: 45000, display: 'led' },
    { pid: 102, pname: 'blackberry', band: '4G', price: 50000, display: 'led' },
    { pid: 103, pname: 'nokia', band: '3G', price: 1200, display: 'lcd' },
    { pid: 104, pname: 'motorola', band: '4G', price: 10000, display: 'lcd' },
];

// 1. Print product names only
products.forEach(data => console.log(data.pname));

// 2. Print all mobile details whose display is lcd
products.filter(data => data.display === 'lcd')
    .forEach(p => console.log(p));

// 3. Print 5G mobile phone names
products.filter(data => data.band === '5G')
    .forEach(p => console.log(p.pname));

// 4. Sort mobiles based on price
products.sort((a, b) => a.price - b.price)
    .forEach(p => console.log(p));

// 5. Print costly mobile (highest price)
const costly = products.reduce((prev, curr) => prev.price > curr.price ? prev : curr);
console.log('Costliest:', costly);

// 6. Print low cost mobile (lowest price)
const cheapest = products.reduce((prev, curr) => prev.price < curr.price ? prev : curr);
console.log('Cheapest:', cheapest);
