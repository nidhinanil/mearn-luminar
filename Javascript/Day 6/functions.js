ADD&SUB


function add(a,b)
{
    console.log(a+b);

}
add(4,5)

function addition(a,b)
{
    c=a+b;
    return c;
}

console.log(addition(6,7));

function sub(a,b)
{
    return a>b? a-b:b-a
}

console.log(sub(10,50));


function cube(a)
{
    return a*a*a
}

console.log(cube(10));


function odd(n)
{

  if(n%2==0){
    return(n+" is even");
  }
    else  {
        return (n + "is odd");
    }
}
result=odd(6)
console.log(result)

