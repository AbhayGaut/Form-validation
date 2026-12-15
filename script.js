const form = document.querySelector("#myForm");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const phone = document.querySelector("#Mnumber").value.trim();
    const password1 = document.querySelector("#password1").value.trim();
    const password2 = document.querySelector("#password2").value.trim();
    const gender = document.querySelector('input[name = "gender"]:checked');
    const checkbox = document.querySelector("#checkbox");


    if(name === ""){
        alert("Please enter tour name");
        return;
    }

    const emialPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emialPattern.test(email)){
        alert("Please enter a valid email");
        return;
    }

    const phonePattern = /^[0-9]{10}$/;
    if(!phonePattern.test(phone)){
        alert("Please number must be 10 digits");
        return;
    }

    if(password1.length < 8){
        alert("Password must be at least 8 characters");
        return;
    }

    if(password1 !== password2){
        alert("Password do not match");
        return;
    }

    if(!gender){
        alert("Please select your gender");
        return;
    }

    if(!checkbox.checked){
        alert("Please accept Terms & conditions");
        return;
    }

    alert("Form submitted successfully!");

    form.reset();
});