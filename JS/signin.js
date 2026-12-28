let emailInput = document.getElementById('email-input');
let passwordInput = document.getElementById('password-input');
let checkboxbtn = document.getElementById('checkboxbtn');
let submit = document.getElementById('submitbtn');
let error = document.querySelector('.error');

submit.addEventListener('click', () => {
    let errorstr = '';
    let checkLogIn = '';
    let email = emailInput.value.trim();
    if(email === '')
        errorstr += `<p>Enter Email</p>`;
    let pass = passwordInput.value.trim()
    if(pass === '')
        errorstr += `<p>Enter password</p>`;
    if (!checkboxbtn.checked) 
        errorstr += '<p>Please accept Remember Me</p>';
    if(errorstr !== ''){
        error.style.display = 'block';
        error.innerHTML = errorstr;
        return;
    }else{
        error.innerHTML = '';
        error.style.display = 'none';
    }
    let personLogIn = localStorage.getItem("PersonLogIn") || '';
    if(personLogIn === ''){
        error.style.display = 'block';
        error.innerHTML = `You don't have an account <br>Please, sign up first.`;
        setTimeout(() => {
            window.location.href = "signUp.html";
            error.style.display = 'none';
        }, 3000);
        return;
    }
    let localStorageLogedIn = JSON.parse(personLogIn);
    let getEmail = localStorageLogedIn["Email"];
    let getPass = localStorageLogedIn["Password"];
    if(getEmail !== email)
        checkLogIn += `<p>The Email Not found</p>`;
    if(getPass !== pass)
        checkLogIn += `<p>the password Not found</p>`;
    if(getEmail === email && getPass === pass){
        error.style.display = 'block';
        error.innerHTML = 'loged In successfully';
        localStorage.setItem("LogedIn", true);
        for(let i = 1;i<=2;i++){
            setTimeout(() => {
                error.textContent += '.';
            }, 1000 * i);
        }
        setTimeout(() => {
            window.location.href = "index.html";
        }, 2100);
    }else{
        error.style.display = 'block';
        error.innerHTML = checkLogIn;
        localStorage.setItem("LogedIn", false);
        return;
    }
})