// pro is object of promise class

var pro = new Promise((resolve,reject)=>{

    let lotnum= 1;
    let prizenum = Math.floor(Math.random()*5);
    if(lotnum==prizenum){
        resolve('you won the lottery');
    }
    else{
        reject('better luck next time');
    }
})


pro.then(msg=>console.log(msg)).catch(err=>console.log(err));