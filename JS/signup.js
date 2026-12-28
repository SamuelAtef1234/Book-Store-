let firstName = document.getElementById('firstName');
let lastName = document.getElementById('lastName');
let emailInput = document.getElementById('email-input');
let password = document.getElementById('password-input');
let submit = document.getElementById('submitbtn');
let checkboxbtn = document.getElementById('checkboxbtn');
let error = document.querySelector('.error');

let personLogIn = {};
submit.addEventListener('click', (e) => {
    let errorstr = '';
    e.preventDefault();
    let firstN = firstName.value.trim()
    if(firstN === '')
        errorstr += `<p>fill first the first name</p>`;
    let lastN = lastName.value.trim();
    if(lastN === '')
        errorstr += `<p>fill first the last name</p>`;
    let email = emailInput.value.trim();
    if(email === '')
        errorstr += `<p>Enter Email</p>`;
    let pass = password.value.trim()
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
    personLogIn["FirstName"] = firstN;
    personLogIn["LastName"] = lastN;
    personLogIn["Email"] = email;
    personLogIn["Password"] = pass;
    let localStorageLogedIn = JSON.stringify(personLogIn);
    console.log(localStorageLogedIn);
    localStorage.setItem("PersonLogIn", localStorageLogedIn);
    error.style.display = 'block';
    error.innerHTML = 'Registered successfully';
    for(let i = 1;i<=2;i++){
        setTimeout(() => {
            error.textContent += '.';
        }, 1000 * i);
    }
    setTimeout(() => {
        window.location.href = "logIn.html";
    }, 2100);
});