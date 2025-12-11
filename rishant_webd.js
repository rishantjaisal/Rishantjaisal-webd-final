script.js (Login Validation)
function validateLogin() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;

  if (email === "" || pass === "") {
    alert("Please fill all fields!");
    return false;
  }

  if (!email.includes("@")) {
    alert("Invalid Email Format!");
    return false;
  }

  if (pass.length < 6) {
    alert("Password must be at least 6 characters!");
    return false;
  }

  alert("Login Successful!");
  return true;
}
