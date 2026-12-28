let buttonsInHeader = document.querySelector('.container .buttons');
let logedinInHeader = document.querySelector('.container .loged-in');
let logedinInHeaderParagraph = document.querySelector('.container .loged-in p');
let logOutBtn = document.getElementById('log-out-btn');
let booksContainer = document.getElementById("boxs");

let logedIn = localStorage.getItem("LogedIn");
let localStoragePersonLogIn = localStorage.getItem("PersonLogIn");
let personLogIn = JSON.parse(localStoragePersonLogIn);

// Loged In successfully
if(logedIn){
    // Bulding html
    buttonsInHeader.style.display = "none";
    let firstN = personLogIn["FirstName"];
    let lastN = personLogIn["LastName"];
    logedinInHeaderParagraph.innerHTML = `hello ${firstN} ${lastN}`;
    logedinInHeader.style.display = "flex";

    // Logic of the Page
    drowThaMainPage();
}else{
    buttonsInHeader.style.display = "block";
    logedinInHeader.style.display = "none";
}

// Log Out
logOutBtn.addEventListener('click', () => {
    logedinInHeader.innerHTML = "Log Out"
    for(let  i = 1;i<=3;i++){
        setTimeout(() => {
            logedinInHeader.textContent += '.';
        }, i * 1000);
    }
    setTimeout(() => {
        logedinInHeader.style.display = "none";
        buttonsInHeader.style.display = "block";
        window.location.href = "LogIn.html";
    }, 3100);
});

function drowThaMainPage() {
    const xmlhttp = new XMLHttpRequest();
    xmlhttp.open("GET", "./JS/books.json", true);
    xmlhttp.onreadystatechange = function() {
        if(this.readyState == 4){
            if(this.status == 200){
                const books = JSON.parse(this.responseText);
                booksContainer.innerHTML = books.map((book) => `
                    <div class="box">
                        <div class="front">
                            <img src="${book.coverUrl}" alt="${book.title}">
                        </div>
                        <div class="back">
                            <h3>${book.title}</h3>
                            <p>Price: $${book.price}</p>
                            <p>Category: ${book.category}</p>
                            <div class="cart">
                                <i class="fa-solid fa-heart"></i>
                                <button>Add To Cart</button>
                            </div>
                        </div>
                    </div>
                `).join("");
            }else
                console.error(`Conn't load the page ${this.status}`);
        }
    };
    xmlhttp.send();
}
