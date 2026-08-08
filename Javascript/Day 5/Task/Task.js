
// 1. Find HCF / GCD

 var a=10, b=2; 
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;

console.log("1. HCF(12, 36) =", getHCF(12, 36));


// 2. Armstrong Number Check

  var num = 10
  const str = String(num);
  const power = str.length;
  const sum = [...str].reduce((acc, digit) => acc + Math.pow(Number(digit), power), 0);
  return sum === num;
}


// 3. Number Half-Pyramid


  let output = "";
  for (let i = 1; i <= rows; i++) {
    output += String(i).repeat(i) + "\n";
  


// 4. Full Star Pyramid


  let output = "";
  for (let i = 1; i <= rows; i++) {
    const spaces = " ".repeat(rows - i);
    const stars = "*".repeat(2 * i - 1);
    output += spaces + stars + "\n";
  }

}

console.log("1. HCF(12, 36) =", getHCF(12, 36));

console.log("\n2. Is 153 Armstrong?", isArmstrong(153));

console.log("\n3. Number Half-Pyramid:");
console.log(printHalfPyramid(4));

console.log("\n4. Full Star Pyramid:");
console.log(printFullPyramid(4));