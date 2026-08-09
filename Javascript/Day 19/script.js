// To store details on the local storage

function storeRecords() {
    // 1. Get input values from HTML
    let brand = document.getElementById('car-brand').value;
    let price = document.getElementById('price').value;
    let key = document.getElementById('car-key').value;

    // 2. Create object
    let carDetails = {
        carBrand: brand,
        price: price
    };

    // 3. Save to Local Storage (save carDetails, not string 'myform')
    localStorage.setItem(key, JSON.stringify(carDetails));
    alert('Details Added Successfully');

    // 4. Clear input fields
    document.getElementById('myform').reset();
}

// retrieve carDetails

function retrieveCarDetails() {
    let key = document.getElementById('retrieve-key').value;
    let result = document.getElementById('retrieve-result');

    let data = localStorage.getItem(key);
    console.log(data);

    if (data) {
        let car = JSON.parse(data);
        result.innerHTML = `Brand: ${car.carBrand} | Price: $${car.price}`;
    } else {
        result.innerHTML = 'Key not found!';
    }
}

function removeKey() {
    let key = document.getElementById('delete-key').value;

    if (localStorage.getItem(key)) {
        localStorage.removeItem(key);
        alert('Record Removed');
        document.getElementById('myform').reset();
    } else {
        alert('Key not found!');
    }
}

function clearAll() {
    localStorage.clear();
    alert('All Records Cleared');
    document.getElementById('myform').reset();
}