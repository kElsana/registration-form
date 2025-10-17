let username=document.getElementById("name")
let email=document.getElementById("email")
let password=document.getElementById("password")
let nameResult= document.getElementById("nameResult")
let emailResult= document.getElementById("emailResult")
let passwordResult= document.getElementById("passwordResult")
let submit= document.getElementById("submit")


submit.addEventListener("click", function(e){
    e.preventDefault()

    let inputName=username.value.trim()
    let inputEmail=email.value.trim()
    let inputPassword=password.value.trim()

    let isValid= true;

    if(inputName === ""){
        nameResult.textContent="please enter your name"
        isValid=false
    }
    else{
        nameResult.textContent=""
    }
     if(inputEmail === ""){
        emailResult.textContent="invalid email address"
        isValid=false
    }
    else{
        emailResult.textContent=""
    }
     if( inputPassword.length < 6){
        passwordResult.textContent="password must be atleast 6 characters"
        isValid=false;
    }
    else{
       passwordResult .textContent=""
    }
    if(isValid){
        alert("User Successfully registered")
        document.querySelector("form").reset()
    }
})
