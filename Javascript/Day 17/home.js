//local storage

//to get the data from local storage ->getItem(key:string)
const user=window.localStorage.getItem('Uname');
console.log(user);
head1.innerHTML=`Welcome ${user}`;

function logout()
{
    localStorage.clear()
    window.location = './login.html';
}