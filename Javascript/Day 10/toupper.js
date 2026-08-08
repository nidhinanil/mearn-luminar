// str = "luminar";
// console.log(str.toUpperCase());


// /// convert to array - Array.from
// console.log(Array.from(str));




// console.log(Array.from(str).map(char=>char.toUpperCase()));


// Array.from(str).map(char => char.toUpperCase()).forEach(char=>console.log(char));

// Print all vowels in the strings

// str = "hai hellO";

// vowels= ['a','e', 'i','o','u','v','A','E','O','U'];

// Array.from(str).filter(char => vowels.includes(char)).forEach(char => console.log(char));


//[no,district,+ve cases,death rates,curred rates, 1st dose vaccine, 2nd dose vaccine]
covid_data = [
    [1, 'Eranakulam', 34000, 2000, 23000, 20000, 2000],
    [2, 'Edukki', 14000, 3000, 25000, 30000, 1000],
    [3, 'Thrissur', 24000, 4000, 33000, 24000, 2500],
    [4, 'Pathanamthitta', 20000, 2000, 45000, 22000, 1500],
    [5, 'Kozhikode', 44000, 5000, 12000, 21000, 500],
    [6, 'Kottayam', 27000, 1500, 27000, 14000, 1000],
    [7, 'Kollam', 14000, 2500, 25000, 18000, 2700]
]


//1. Find which district having highest +ve case?
console.log(covid_data.reduce( (d1,d2)=>d1[2]>=d2[2]?d1:d2 ).find(item=>item[1]));
console.log("_________________________________________________________________");

//2. Find which district having highest 1st dose vaccine?
console.log(covid_data.reduce((d1, d2) =>d1[5]>d2[5] ? d1: d2).find(item => item[1]));
console.log("_________________________________________________________________");

//3. Find which district having lowest death rate?
console.log(covid_data.reduce((d1, d2) => d1[4] < d2[4] ? d1 : d2).find(item => item[1]));
console.log("_________________________________________________________________");

//4. Sort the data with +ve case in desending order
console.log( covid_data.sort((d1, d2) => d2[2] - d1[2]));

console.log("_________________________________________________________________");

//5. sort district with 1st dose vaccine
//6. print total number of curred cases
//7. print total curred cases in Idukki
//8. Is any district having more than 27000 +ve cases -


// Sample dataset
const districts = [
    { district: "Idukki", firstDose: 15000, cured: 12000, positiveCases: 18000 },
    { district: "Ernakulam", firstDose: 30000, cured: 25000, positiveCases: 28000 },
    { district: "Thrissur", firstDose: 22000, cured: 20000, positiveCases: 26000 },
    { district: "Kottayam", firstDose: 18000, cured: 15000, positiveCases: 17000 }
];

// 5. Sort districts by 1st dose vaccine
const sortedByFirstDose = [...districts].sort((a, b) => b.firstDose - a.firstDose);
console.log("Sorted by 1st dose vaccine:", sortedByFirstDose);

// 6. Print total number of cured cases
const totalCured = districts.reduce((sum, d) => sum + d.cured, 0);
console.log("Total cured cases:", totalCured);

// 7. Print total cured cases in Idukki
const idukkiCured = districts.find(d => d.district === "Idukki")?.cured || 0;
console.log("Cured cases in Idukki:", idukkiCured);

// 8. Check if any district has more than 27000 positive cases
const highPositive = districts.filter(d => d.positiveCases > 27000);
if (highPositive.length > 0) {
    console.log("Districts with >27000 positive cases:", highPositive);
} else {
    console.log("No district has more than 27000 positive cases.");
}
]