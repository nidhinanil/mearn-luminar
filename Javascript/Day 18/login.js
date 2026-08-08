function login() {
    const user = document.getElementById('Uname').value
     const pass = document.getElementById('Pass').value
    console.log(user);
    if (Uname == "") {
        alert("Enter Valid username");
    }
    else{
        window.localStorage.setItem('Uname', user);
        window.localStorage.setItem('Pass', pass);
        window.location = './home.html';
    }
}