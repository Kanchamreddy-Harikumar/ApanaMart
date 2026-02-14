
let Name = document.getElementById("name");
let email = document.getElementById("email");
let password = document.getElementById("password");
let gender=document.getElementById("genderSelect");


let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");

let signupBtn = document.getElementById("signupBtn");
let signupmsg = document.getElementById("signupmsg");

let cardContainer = document.getElementById("cardContainer");
let successContainer = document.getElementById("successContainer");

let successPara = document.getElementById("successPara");

Name.addEventListener("blur", function () {
    if (Name.value.trim() === "") {
        nameError.textContent = "Required*";
    }
    else {
        nameError.textContent = "";
    }
});

email.addEventListener("blur", function () {
    if (email.value.trim() === "") {
        emailError.textContent = "Required*";
    }
    else {
        if (!email.value.includes("@")) {
            emailError.textContent = "Invalid Email";
        }
        else {
            emailError.textContent = "";
        }   
    }
});

password.addEventListener("blur", function () {
    if (password.value.trim() === "") {
        passwordError.textContent = "Required*";
    }
    else {
        if (password.value.includes("@") || password.value.includes("#") || password.value.includes("$")) {
            passwordError.textContent = "";
        }
        else {
            passwordError.textContent = "create strong password";
        }
    }
});


signupBtn.addEventListener("click", function (e) {
    e.preventDefault();
    if (Name.value.trim() === "") {
        nameError.textContent = "Required*";
    }
    if (email.value.trim() === "") {
        emailError.textContent = "Required*";
    }
    if (password.value.trim() === "") {
        passwordError.textContent = "Required*";
    }

    let data = {
        name: Name.value,
        email: email.value,
        gender: gender.value,
        password: password.value
    };
    console.log(data);



 // If backend is on port 3000
fetch("http://localhost:3000/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
})
.then(response => response.json())   // directly parse JSON
    .then(result => {
        console.log(result);
        if (result.message === "Account created successfully") {

            cardContainer.style.display = "none";
            successContainer.style.display = "block";

            successPara.textContent = result.message;



        } else {
            signupmsg.style.color = "red";
            signupmsg.textContent = result.message;
        }
})
.catch(error => {
    console.error(error);
    signupmsg.textContent = error.message || "Something went wrong!";
});
});
