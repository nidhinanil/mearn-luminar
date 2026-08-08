
const user=window.localStorage.getItem('Uname');
const user = window.localStorage.getItem('Uname');
console.log(user);
head1.innerHTML=`Welcome ${user}`;

function logout()
{
    localStorage.clear()
    window.location = './login.html';
}