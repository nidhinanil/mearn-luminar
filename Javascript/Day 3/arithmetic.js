// Operators




//Assignment Opoerator

 
var a=10
console.log(a);//10

a+=5;//a=a+5=15
console.log(a);

a-=5
console.log(a);


a*=5;
console.log(a);


a%=5
console.log(a);


a**=5;
console.log(a);




//arithmetic Operations


let x=5
let y=3;

// //  /// Addication


console.log('x+y=',x+y);//8//x+y

console.log('x-y=',x-y);//2

console.log('x*y=',x*y);//15

console.log('x/y=',x/y);//1.66666666

console.log('x%y=',x%y);//8


 


// increment ++ (+1) - x++, ++x=x=x+1;

var x=5; //x=x+1//6

console.log(x);

console.log('++x=', ++x);//x is mow 6 x=x+1

console.log('x=',x);

// // // x=6;

console.log('x++=',x++) //print 6 and then increased to 7
console.log('x=',x); //7


//decrement 
var x+7;
console.log(x);

console.log('--x=', --x);//x is mow 6 x=x-1

console.log('x=',x);

// // // x=6;

console.log('x--=',x--) //print 6 and then decreased to 5
console.log('x=',x); //7


//Exponentation

var x=3;
var y=4;

console.log('x**y=',x**y);



var n1=8;
var n2=8;

console.log(n1<n2);
console.log(n1<=n2);
console.log(n1>n2);
console.log(n1>=n2);
console.log(n1>=n2);
console.log(n1==n2);
console.log(n1!=n2);


//equal operator 
console.log(2==2); //true
console.log(2 == 2);

//not equal operator 

console.log(2!=2);

console.log('hello'!='hello');//true


//strict equal operator

console.log(2==2);
console.log(2==='2');

//////strict not equal operator


console.log(2!=='2');//true

console.log(2!==2);//false




a=5;
b=5;

console.log(a>b)&&(a==b);

console.log(true && true);//true
console.log(true && false);//false
console.log(false && true);//false
console.log(false && false);//false



// Logical OR
a=5;
b=5;

console.log(a>b)||(a==b);

console.log(true || true);//true
console.log(true || false);//true
console.log(false || true);//true
console.log(false || false);//false

//logical NOT

console.log(!true);//false
console.log(!false);//true

console.log(!1);
console.log(!0)

console.log(!"hello");//fasle
console.log(!"");//true
console.log(!null);//true
console.log(!udefined);//true
 */

// //Other operators


//ternary operator or conditional operaror

var n=8;
var result= (n%2 == 0)? "even" : "odd";

console.log(`number is ${result} `);

