const form = document.querySelector("#myForm");
const successToast = document.querySelector("#successToast");

successToast.classList.remove("show");

form.addEventListener("submit", (event) => {

    event.preventDefault();
    successToast.classList.add("show");

    setTimeout(() => {
        successToast.classList.remove("show");
    }, 3000);

});

form.addEventListener("submit", (event) => {

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const phone = document.querySelector("#Mnumber").value.trim();
    const password1 = document.querySelector("#password1").value.trim();
    const password2 = document.querySelector("#password2").value.trim();
    const gender = document.querySelector('input[name = "gender"]:checked');
    const checkbox = document.querySelector("#checkbox");


    if(name === ""){
        event.preventDefault();
        alert("Please enter tour name");
        return;
    }

    const emialPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emialPattern.test(email)){
        event.preventDefault();
        alert("Please enter a valid email");
        return;
    }

    const phonePattern = /^[0-9]{10}$/;
    if(!phonePattern.test(phone)){
        event.preventDefault();
        alert("Please number must be 10 digits");
        return;
    }

    if(password1.length < 8){
        event.preventDefault();
        alert("Password must be at least 8 characters");
        return;
    }

    if(password1 !== password2){
        event.preventDefault();
        alert("Password do not match");
        return;
    }

    if(!gender){
        event.preventDefault();
        alert("Please select your gender");
        return;
    }

    if(!checkbox.checked){
        event.preventDefault();
        alert("Please accept Terms & conditions");
        return;
    }

    const successToast = document.querySelector("#successToast");

    successToast.classList.add("show");

    setTimeout(() => {
        successToast.classList.remove("show");
    }, 3000);
    // alert("Form submitted successfully!");

});