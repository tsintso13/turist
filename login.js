(function () {
  var messages = {
    en: {
      personalInvalid: "Personal number must be exactly 11 digits",
      loginFailed: "Something is wrong. Check your personal number and password.",
    },
    ka: {
      personalInvalid: "პირადი ნომერი უნდა იყოს ზუსტად 11 ციფრი",
      loginFailed: "რამე არასწორია. შეამოწმეთ პირადი ნომერი და პაროლი.",
    },
  };

  var BACKEND_URL = (typeof window !== 'undefined' && window.BACKEND_URL) ? window.BACKEND_URL : 'http://localhost:3000';

  function getLang() {
    var sel = document.getElementById("lang-select");
    return sel ? sel.value : "en";
  }

  function onlyDigits(value) {
    return value.replace(/\D/g, "");
  }

  var form = document.getElementById("login-form");
  var personalInput = document.getElementById("login-personal");
  var passwordInput = document.getElementById("login-password");
  var errorPersonal = document.getElementById("error-login-personal");
  var formErrorRow = document.getElementById("login-form-error-row");
  var formError = document.getElementById("login-form-error");

  if (!form) return;

  function hideFormError() {
    if (formErrorRow) formErrorRow.style.display = "none";
    if (formError) formError.textContent = "";
  }

  personalInput.addEventListener("input", function () {
    var digits = onlyDigits(this.value);
    this.value = digits.slice(0, 11);
    if (errorPersonal) {
      errorPersonal.textContent = "";
      this.classList.remove("invalid");
    }
    hideFormError();
  });

  personalInput.addEventListener("keypress", function (e) {
    if (e.key !== "Backspace" && e.key !== "Delete" && e.key !== "Tab" && isNaN(parseInt(e.key, 10))) {
      e.preventDefault();
    }
  });

  passwordInput.addEventListener("input", hideFormError);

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

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    hideFormError();

    if (!validatePersonal()) return;
    if (!passwordInput.value.trim()) {
      passwordInput.classList.add("invalid");
      return;
    }
    passwordInput.classList.remove("invalid");

    var personal = onlyDigits(personalInput.value);
    var password = passwordInput.value;

    try {
      var response = await fetch(BACKEND_URL + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personalId: personal,
          password: password
        })
      });

      var data = await response.json();

      if (data.success) {
        // შენახვა Token და User
        try {
          localStorage.setItem("authToken", data.data.token);
          localStorage.setItem("tourist_current_user", JSON.stringify(data.data.user));
        } catch (err) {}
        window.location.href = "index.html";
        return;
      }

      if (formErrorRow) formErrorRow.style.display = "block";
      if (formError) formError.textContent = data.message || messages[getLang()].loginFailed;
    } catch (err) {
      if (formErrorRow) formErrorRow.style.display = "block";
      if (formError) formError.textContent = "❌ შეცდომა ინტერნეტის კავშირში";
    }
  });
})();
