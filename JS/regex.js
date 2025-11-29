const yourName = document.querySelector("#name");
const phone = document.querySelector("#phone");
const email = document.querySelector("#email");
const age = document.querySelector("#age");
const password = document.querySelector("#password");
const rePassword = document.querySelector("#rePassword");
const warning = document.querySelector(".warning");
const btn = document.querySelector("#btn");

const nameRegex = /^[a-zA-Z]{3,15}$/;
const phoneRegex = /^\+?[0-9]{10,14}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ageRegex = /^(1[89]|[2-9]\d)$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
const rePasswordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

function validation(input, regex) {
  let value = input.value;
  if (regex.test(value)) {
    input.nextElementSibling.classList.replace("opacity-100", "opacity-0");
    btn.classList.replace("bg-danger", "bg-black")
  } else {
    input.nextElementSibling.classList.replace("opacity-0", "opacity-100");
    btn.classList.add("animate__shakeX");
    btn.classList.replace("bg-black", "bg-danger");
  }
}
  if(password.value !== rePassword.value){
    warning.nextElementSibling.classList.replace("opacity-0", "opacity-100");
    btn.classList.add("animate__shakeX");
    btn.classList.replace("bg-black", "bg-danger");
  }

  function allValid() {
  return (
    nameRegex.test(yourName.value) &&
    phoneRegex.test(phone.value) &&
    emailRegex.test(email.value) &&
    ageRegex.test(age.value) &&
    passwordRegex.test(password.value) &&
    rePasswordRegex.test(rePassword.value) &&
    password.value === rePassword.value
  );
}
btn.addEventListener("click", function (e) {
  e.preventDefault(); 

  if (allValid()) {

    btn.classList.replace("bg-danger", "bg-black");
    btn.classList.remove("animate__shakeX");

    console.log("Form Submitted Successfully!");
  } else {
    
    btn.classList.replace("bg-black", "bg-danger");
    btn.classList.add("animate__shakeX");
    console.log("Fix errors before submitting!");
  }
});
