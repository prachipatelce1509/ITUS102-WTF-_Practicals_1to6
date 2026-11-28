const form = document.getElementById("patientForm");
const today = new Date().toISOString().split("T")[0];
document.getElementById("dob").max = today;
document.getElementById("appointment").min = today;

function setError(id, message) {
  document.getElementById(id + "Error").textContent = message;
}
function clearErrors() {
  ["name","email","mobile","dob","password","confirm","department","appointment","gender","consent"].forEach(function (id) {
    setError(id, "");
  });
}
function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}
function validName(value) {
  return /^[A-Za-z][A-Za-z .'-]{1,49}$/.test(value);
}
function validMobile(value) {
  return /^[6-9]\d{9}$/.test(value);
}
function strongPassword(value) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/.test(value);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  clearErrors();
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const dob = document.getElementById("dob").value;
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  const department = document.getElementById("department").value;
  const appointment = document.getElementById("appointment").value;
  const gender = document.querySelector('input[name="gender"]:checked');
  let valid = true;

  if (!validName(name)) { setError("name", "Use 2–50 letters; spaces and . ' - are allowed."); valid = false; }
  if (!validEmail(email)) { setError("email", "Enter a valid email address."); valid = false; }
  if (!validMobile(mobile)) { setError("mobile", "Enter a valid 10-digit Indian mobile number."); valid = false; }
  if (!dob || dob >= today) { setError("dob", "Enter a valid date of birth in the past."); valid = false; }
  if (!strongPassword(password)) { setError("password", "Use 8+ characters with uppercase, lowercase, number and special character."); valid = false; }
  if (confirm !== password || !confirm) { setError("confirm", "Passwords do not match."); valid = false; }
  if (!department) { setError("department", "Select a department."); valid = false; }
  if (!appointment || appointment < today) { setError("appointment", "Choose today or a future date."); valid = false; }
  if (!gender) { setError("gender", "Select a gender option."); valid = false; }
  if (!document.getElementById("consent").checked) { setError("consent", "Consent is required."); valid = false; }

  const message = document.getElementById("formMessage");
  if (valid) {
    message.className = "";
    message.textContent = "All checks passed! Patient registration form is valid (demo only).";
    form.reset();
  } else {
    message.className = "error";
    message.textContent = "Please correct the highlighted fields and submit again.";
  }
});

// Trim leading/trailing spaces when a field loses focus.
["fullName","email","mobile"].forEach(function (id) {
  document.getElementById(id).addEventListener("blur", function () {
    this.value = this.value.trim();
  });
});
