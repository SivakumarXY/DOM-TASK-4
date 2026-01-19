// const locked = document.getElementById("lock")
// const unLocked = document.getElementById("unlock")
// const createPassword = document.getElementById("Password")
// const confirmPassword = document.getElementById("confirmPassword")



// locked.addEventListener("click", () => {

//     unLocked.style.display = "block"
//     locked.style.display = "none"
// })

// unLocked.addEventListener("click", () => {

//     locked.style.display = "block"
//     unLocked.style.display = "none"



// })



// confirmPassword.addEventListener("blur", () => {



//     if (createPassword.value === confirmPassword.value
//     ) {

//         alert("Password matced")
//     }

//     else {

//         alert("password does not match")
//     }


//     unLocked.addEventListener("click", () => {

//         confirmPassword.style.display = "block"
//     })


// })


const locked = document.getElementById("lock");
const unLocked = document.getElementById("unlock");
const createPassword = document.getElementById("Password");
const confirmPassword = document.getElementById("confirmPassword");

locked.style.display = "block";
unLocked.style.display = "none";
confirmPassword.type = "password";

locked.addEventListener("click", () => {
    confirmPassword.type = "text"; // hide password
    locked.style.display = "none";
    unLocked.style.display = "block";
});

unLocked.addEventListener("click", () => {
    confirmPassword.type = "password"; // show password
    unLocked.style.display = "none";
    locked.style.display = "block";
});

confirmPassword.addEventListener("blur", () => {
    if (createPassword.value === confirmPassword.value) {
        alert("Password matched");
    } else {
        alert("Passwords do not match, Please enter the correct password");
    }
});
