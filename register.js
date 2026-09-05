(function () {
  var messages = {
    en: {
      phoneInvalid: "Enter 9 digits only (e.g. 555123456)",
      personalInvalid: "Personal number must be exactly 11 digits",
      passwordMatch: "Passwords do not match",
    },
    ka: {
      phoneInvalid: "შეიყვანეთ მხოლოდ 9 ციფრი (მაგ. 555123456)",
      personalInvalid: "პირადი ნომერი უნდა იყოს ზუსტად 11 ციფრი",
      passwordMatch: "პაროლები არ ემთხვევა",
    },
  };

  function getLang() {
    var sel = document.getElementById("lang-select");
    return sel ? sel.value : "en";
  }

  function onlyDigits(value) {
    return value.replace(/\D/g, "");
  }

  var form = document.getElementById("register-form");
  var phoneInput = document.getElementById("reg-phone");
  var personalInput = document.getElementById("reg-personal");
  var passwordInput = document.getElementById("reg-password");
  var password2Input = document.getElementById("reg-password2");
  var errorPhone = document.getElementById("error-phone");
  var errorPersonal = document.getElementById("error-personal");
  var errorPassword2 = document.getElementById("error-password2");

  if (!form) return;

  // Allow only digits in phone, max 9
  phoneInput.addEventListener("input", function () {
    var digits = onlyDigits(this.value);
    this.value = digits.slice(0, 9);
    if (errorPhone) {
      errorPhone.textContent = "";
      this.classList.remove("invalid");
    }
  });

  phoneInput.addEventListener("keypress", function (e) {
    if (e.key !== "Backspace" && e.key !== "Delete" && e.key !== "Tab" && e.key !== "-" && isNaN(parseInt(e.key, 10))) {
      e.preventDefault();
    }
  });

  // Allow only digits in personal number, max 11
  personalInput.addEventListener("input", function () {
    var digits = onlyDigits(this.value);
    this.value = digits.slice(0, 11);
    if (errorPersonal) {
      errorPersonal.textContent = "";
      this.classList.remove("invalid");
    }
  });

  personalInput.addEventListener("keypress", function (e) {
    if (e.key !== "Backspace" && e.key !== "Delete" && e.key !== "Tab" && isNaN(parseInt(e.key, 10))) {
      e.preventDefault();
    }
  });

  function validatePhone() {
    var val = onlyDigits(phoneInput.value);
    if (val.length !== 9) {
      phoneInput.classList.add("invalid");
      if (errorPhone) errorPhone.textContent = messages[getLang()].phoneInvalid;
      return false;
    }
    phoneInput.classList.remove("invalid");
    if (errorPhone) errorPhone.textContent = "";
    return true;
  }

  function validatePersonal() {
    var val = onlyDigits(personalInput.value);
    if (val.length !== 11) {
      personalInput.classList.add("invalid");
      if (errorPersonal) errorPersonal.textContent = messages[getLang()].personalInvalid;
      return false;
    }
    personalInput.classList.remove("invalid");
    if (errorPersonal) errorPersonal.textContent = "";
    return true;
  }

  function validatePasswords() {
    if (passwordInput.value !== password2Input.value) {
      password2Input.classList.add("invalid");
      if (errorPassword2) errorPassword2.textContent = messages[getLang()].passwordMatch;
      return false;
    }
    password2Input.classList.remove("invalid");
    if (errorPassword2) errorPassword2.textContent = "";
    return true;
  }

  phoneInput.addEventListener("blur", validatePhone);
  personalInput.addEventListener("blur", validatePersonal);
  password2Input.addEventListener("input", function () {
    if (passwordInput.value && password2Input.value) validatePasswords();
    else {
      password2Input.classList.remove("invalid");
      if (errorPassword2) errorPassword2.textContent = "";
    }
  });

  var BACKEND_URL = (typeof window !== 'undefined' && window.BACKEND_URL) ? window.BACKEND_URL : 'http://localhost:3000';

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var ok = true;
    if (!validatePhone()) ok = false;
    if (!validatePersonal()) ok = false;
    if (!validatePasswords()) ok = false;
    if (!ok) return;

    var phone = onlyDigits(phoneInput.value);
    var personalId = onlyDigits(personalInput.value);
    var password = passwordInput.value;

    // ბეკენდი იღებს 9 ციფრს (5XXXXXXXX) ან 9955XXXXXXXX
    try {
      var response = await fetch(BACKEND_URL + "/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personalId: personalId,
          phoneNumber: phone,
          firstName: "",
          lastName: "",
          password: password,
          passwordConfirm: password
        })
      });

      var data = await response.json();

      if (data.success) {
        alert("✅ წარმატებით დარეგისტრირდით!");
        window.location.href = "login.html";
      } else {
        alert("❌ შეცდომა: " + data.message);
      }
    } catch (err) {
      alert("❌ შეცდომა ინტერნეტის კავშირში: " + err.message);
    }
  });
})();
