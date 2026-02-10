const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const password = document.getElementById("password");
  const success = document.getElementById("success");

  let valid = true;

  if (name.value.length < 3) {
    showError(name, "Name must be at least 3 characters");
    valid = false;
  } else {
    clearError(name);
  }

  if (!email.value.includes("@") || !email.value.includes(".")) {
    showError(email, "Enter a valid email");
    valid = false;
  } else {
    clearError(email);
  }

  if (!/^\d{10}$/.test(phone.value)) {
    showError(phone, "Phone must be 10 digits");
    valid = false;
  } else {
    clearError(phone);
  }

  if (password.value.length < 6) {
    showError(password, "Password must be at least 6 characters");
    valid = false;
  } else {
    clearError(password);
  }

  if (valid) {
    success.textContent = "Registration Successful!";
    form.reset();
  }
});

function showError(input, message) {
  input.nextElementSibling.textContent = message;
  input.style.borderColor = "red";
}

function clearError(input) {
  input.nextElementSibling.textContent = "";
  input.style.borderColor = "green";
}
