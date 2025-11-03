let form = document.querySelector("form");
let emailinput = document.querySelector("#email");
let passwordinput = document.querySelector("#Password");
let smallem = document.querySelector("#smallem");
let smallpw = document.querySelector("#smallpw");
let success = document.querySelector("#success");

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

form.addEventListener("submit", function (dets) {
  dets.preventDefault();

  const emailValid = emailRegex.test(emailinput.value);
  const passwordValid = passwordRegex.test(passwordinput.value);


  smallem.style.display = emailValid ? "none" : "block";
  smallpw.style.display = passwordValid ? "none" : "block";

  if (!emailValid && !passwordValid) {
    form.style.paddingTop = "19px"; 
  } else if (!emailValid || !passwordValid) {
    form.style.paddingTop = "40px"; 
  } else {
    form.style.paddingTop = "48px";
  }

  // ✅ Success message
  if (emailValid && passwordValid) {
    success.style.display = "block";
    form.style.gap = "14px";
  } else {
    success.style.display = "none";
    form.style.gap = "16px";
  }
});

