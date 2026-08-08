// // 4
// // 44
// // 444
// // 4444




// var input=4;
// var str="";

// for(var i=0;i<input;i++)
// {
//     str+=input;
//     console.log(str);
// }   



// 1111
// 2222
// 3333
// 4444


// var str="";
// for(var i=1;i<=4;i++)
// {
//   for(var j=1;j<=4;j++)
//     {
//       str += i;
      
//     }  
//     console.log(str);
//     str="";
// }



// var str="";
// for(var r=1;r<=4;r++)
// {
//     str="";
//   for(var c=1;c<=4;c++)
//     {
//       str += "#";

//     }
//     console.log(str) ; 
// }


var str="";
for (var r = 1; r <= 4; r++ )
{
    str="";
for (var c = 1; c <= r; c++) {
    str+="*";
}
    console.log(str);
}

Reverse

input=123
str=""
while(input!=0)
{
    ltd=input%10; 
    str+=ltd;
    input=Math.floor(input/10);

}

console.log(str);
