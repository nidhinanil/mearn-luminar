function login() {
    const user = document.getElementById('Uname').value;
    console.log(user);

    // Add details to local storage
    window.localStorage.setItem('Uname', user);

    // Go to home page
    window.location = './home.html';
}