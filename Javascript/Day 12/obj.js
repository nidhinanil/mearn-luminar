weatherdata = [
    { district: 'Thrissur', weather: 28 },
    { district: 'Palakkad', weather: 36 },
    { district: 'Kozhikod', weather: 28 },
    { district: 'Thrissur', weather: 29 },
    { district: 'Palakkad', weather: 31 },
    { district: 'Kozhikod', weather: 34 },

] //array of objects.


// print district with its highest temp
output={};
for(let data of weatherdata)
{
    let distName=data["district"];
   // console.log(distName);
    
    let currentTemp = data["weather"];
   //console.log(currentTemp);

   
    if(distName in output)
    {
    let oldtemp = output[distName];
        //console.log(oldtemp);
    if(currentTemp>oldtemp)
    {
        output[distName] = currentTemp;
        //console.log(output);

    }
    }
    else {
        output[distName]=currentTemp;
       // console.log(output);
        

}

}
console.log(output);

// {t:29,p:36,k:34} 
// print district with its highest temp