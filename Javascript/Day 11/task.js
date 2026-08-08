const countries = [
    { name: 'United States', population: 331002651, continent: 'North America', capital: 'Washington, D.C.' },
    { name: 'China', population: 1439323776, continent: 'Asia', capital: 'Beijing' },
    { name: 'Brazil', population: 212559417, continent: 'South America', capital: 'Brasília' },
    { name: 'United Kingdom', population: 67886011, continent: 'Europe', capital: 'London' },
    { name: 'South Africa', population: 59308690, continent: 'Africa', capital: 'Pretoria, Cape Town, Bloemfontein' },
];

// 1. Print the names of all countries
console.log("Countries:", countries.map(c => c.name));

// 2. Find the country with the largest population
const largestPop = countries.reduce((max, c) => c.population > max.population ? c : max);
console.log("Largest Population:", largestPop.name, largestPop.population);

// 3. Find the total population of all countries
const totalPop = countries.reduce((sum, c) => sum + c.population, 0);
console.log("Total Population:", totalPop);

// 4. Find all countries in a specific continent (Asia)
const asianCountries = countries.filter(c => c.continent === 'Asia');
console.log("Asian Countries:", asianCountries.map(c => c.name));

// 5. Print the names of capitals with more than one city
const multiCapitals = countries.filter(c => c.capital.includes(','));
console.log("Countries with multiple capitals:", multiCapitals.map(c => c.capital));

// 6. Sort countries based on population (descending order)
const sortedByPop = [...countries].sort((a, b) => b.population - a.population);
console.log("Sorted by Population:", sortedByPop.map(c => `${c.name} (${c.population})`));

// 7. Find the country with the smallest population
const smallestPop = countries.reduce((min, c) => c.population < min.population ? c : min);
console.log("Smallest Population:", smallestPop.name, smallestPop.population);

// 8. Find the country with the longest name
const longestName = countries.reduce((longest, c) => c.name.length > longest.name.length ? c : longest);
console.log("Longest Name:", longestName.name);

// 9. Find the country with the shortest name
const shortestName = countries.reduce((shortest, c) => c.name.length < shortest.name.length ? c : shortest);
console.log("Shortest Name:", shortestName.name);

// 10. Find the average population of all countries
const avgPop = totalPop / countries.length;
console.log("Average Population:", avgPop);


