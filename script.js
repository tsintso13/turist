// Language toggle script
var BACKEND_URL = 'http://localhost:3000';

const translations = {
  en: {
    title: "Tourist Services",
    "nav-title": "Tourist Services",
    "nav-register": "Registration",
    "nav-login": "Login",
    "airport-title": "Airport Pickup",
    "airport-desc": "We will meet you at the airport and take you to your destination.",
    "batumi-title": "Batumi Tour",
    "batumi-desc": "Explore the Black Sea coast, modern architecture and vibrant nightlife.",
    "georgia-title": "Georgia Tour",
    "georgia-desc": "Discover historic sites, mountain villages and delicious cuisine.",
    "register-heading": "Registration",
    "register-desc": "Fill in the form to create an account.",
    "label-name": "Name and surname",
    "label-email": "Email",
    "label-phone": "Phone number",
    "label-personal": "Personal number (ID)",
    "label-password": "Password",
    "label-password2": "Repeat password",
    "hint-phone": "9 digits, e.g. 555123456",
    "hint-personal": "11 digits",
    "btn-submit": "Register",
    "error-phone-invalid": "Enter 9 digits only (e.g. 555123456)",
    "error-personal-invalid": "Personal number must be exactly 11 digits",
    "error-password-match": "Passwords do not match",
    "login-heading": "Login",
    "login-desc": "Enter your personal number and password.",
    "label-login-personal": "Personal number (ID)",
    "label-login-password": "Password",
    "hint-login-personal": "11 digits",
    "btn-login": "Login",
    "dashboard-title": "Dashboard",
    "dashboard-welcome": "Welcome. You are logged in.",
    "nav-dashboard": "Dashboard",
    "nav-logout": "Logout",
    "vehicle-section-title": "Choose your vehicle",
    "vehicle-jeep-title": "Batumi 50$",
    "vehicle-jeep-desc": "jeep SUV for small groups and adventure tours.",
    "vehicle-van-title": "Tbilisi 120$",
    "vehicle-van-desc": "Comfortable van for group transfers and city tours.",
    "vehicle-bus-title": "Georgia 700$",
    "vehicle-bus-desc": "Mini-bus for larger groups and long-distance tours.",
    "vehicle-camry-title": "Kutaisi 80$",
    "vehicle-camry-desc": "Comfortable sedan for city transfers and small groups.",
    "vehicle-vclass-title": "Kazbegi 200$",
    "vehicle-vclass-desc": "mini-van for comfortable group transfers and tours.",
    "btn-reservation-text": "Reservation",
    "reservation-modal-title": "Reservation",
    "label-tour-destination": "Where do you want to go?",
    "option-airport": "Airport pickup",
    "option-georgia": "Georgia tour",
    "option-batumi": "Batumi ",
    "label-vehicle-modal": "Choose vehicle",
    "label-reservation-date": "Date and year",
    "btn-reservation-submit-text": "Book now",
    "opt-vehicle-jeep": "Batumi 50$",
    "opt-vehicle-van": "Tbilisi 120$",
    "opt-vehicle-bus": "Georgia 700$",
    "opt-vehicle-camry": "Kutaisi 80$",
    "opt-vehicle-vclass": "Kazbegi 200$",
    "auth-required-title": "Authorization required",
    "auth-required-message": "Please log in first to make a reservation.",
    "auth-required-login-link": "Log in",
    "footer-contact-title": "Contact Us",
    "footer-phone-label": "WhatsApp:",
    "footer-email-label": "Email:",
    "footer-address-label": "Address:",
    "footer-address-value": "Batumi, Georgia",
    "footer-how-price-title": "How to check price",
    "footer-how-price-text": "Open reservation, choose the place where you want to pick up, choose your car — the current price is shown on the side.",
    "footer-copy": "© 2026 Company Name",
    "reservation-alert-booked": "Booked",
    "reservation-alert-failed": "Booking failed",
  },
  ka: {
    title: "ტურისტული სერვისები",
    "nav-title": "ტურისტული სერვისები",
    "nav-register": "რეგისტრაცია",
    "nav-login": "ავტორიზაცია",
    "airport-title": "აეროპორტში დახვედრა",
    "airport-desc": "ჩვენ გხვდებით აეროპორტში და გადაყავთ თქვენს ადგილსამყოფელზე.",
    "batumi-title": "ბათუმის ტურისტული მოგზაურობა",
    "batumi-desc": "აღმოაჩინეთ შავი ზღვის სანაპირო, თანამედროვე არქიტექტურა და ცოცხალი ღამის ცხოვრება.",
    "georgia-title": "საქართველოს ტურისტული მოგზაურობა",
    "georgia-desc": "აღმოაჩინეთ ისტორიული ადგილები, მთის სოფლები და გემრიელი სამზარეულო.",
    "register-heading": "რეგისტრაცია",
    "register-desc": "შეავსეთ ფორმა ანგარიშის შესაქმნელად.",
    "label-name": "სახელი და გვარი",
    "label-email": "ელფოსტა",
    "label-phone": "ვაცაპი",
    "label-personal": "პირადი ნომერი",
    "label-password": "პაროლი",
    "label-password2": "გაიმეორეთ პაროლი",
    "hint-phone": "9 ციფრი, მაგ. 555123456",
    "hint-personal": "11 ციფრი",
    "btn-submit": "რეგისტრაცია",
    "error-phone-invalid": "შეიყვანეთ მხოლოდ 9 ციფრი (მაგ. 555123456)",
    "error-personal-invalid": "პირადი ნომერი უნდა იყოს ზუსტად 11 ციფრი",
    "error-password-match": "პაროლები არ ემთხვევა",
    "login-heading": "ავტორიზაცია",
    "login-desc": "შეიყვანეთ პირადი ნომერი და პაროლი.",
    "label-login-personal": "პირადი ნომერი",
    "label-login-password": "პაროლი",
    "hint-login-personal": "11 ციფრი",
    "btn-login": "შესვლა",
    "dashboard-title": "პანელი",
    "dashboard-welcome": "მოგესალმებით. თქვენ შეხვედით ანგარიშში.",
    "nav-dashboard": "პანელი",
    "nav-logout": "გასვლა",
    "vehicle-section-title": "აირჩიეთ მანქანა",
    "vehicle-jeep-title": "ბათუმი 50$",
    "vehicle-jeep-desc": "ჯიპი SUV მცირე ჯგუფებისა და სათავგადასავლო ტურებისთვის.",
    "vehicle-van-title": "თბილისი 120$",
    "vehicle-van-desc": "კომფორტული ვანი ჯგუფური გადაყვანისა და ქალაქის ტურებისთვის.",
    "vehicle-bus-title": "საქართველო 700$",
    "vehicle-bus-desc": "მინი-ავტობუსი დიდი ჯგუფებისა და შორ მანძილის ტურებისთვის.",
    "vehicle-camry-title": "ქუთაისი 80$",
    "vehicle-camry-desc": "კომფორტული სედანი ქალაქის გადაყვანისა და მცირე ჯგუფებისთვის.",
    "vehicle-vclass-title": "ყაზბეგი 200$",
    "vehicle-vclass-desc": "მინივენი მიკროავტობუსი ჯგუფური გადაყვანისა და ტურებისთვის.",
    "btn-reservation-text": "ჯავშანი",
    "reservation-modal-title": "ჯავშანი",
    "label-tour-destination": "სად გსურთ ტური?",
    "option-airport": "აეროპორტში დახვედრა",
    "option-georgia": " საქართველო",
    "option-batumi": "ბათუმი ",
    "label-vehicle-modal": "აირჩიეთ მანქანა",
    "label-reservation-date": "თარიღი და წელი",
    "btn-reservation-submit-text": "დაჯავშნა",
    "opt-vehicle-jeep": "ბათუმი 50$",
    "opt-vehicle-van": "თბილისი 120$",
    "opt-vehicle-bus": "საქართველო 700$",
    "opt-vehicle-camry": "ქუთაისი 80$",
    "opt-vehicle-vclass": "ყაზბეგი 200$",
    "auth-required-title": "ავტორიზაცია",
    "auth-required-message": "გთხოვთ ჯერ გაიაროთ ავტორიზაცია ჯავშნისთვის.",
    "auth-required-login-link": "ავტორიზაცია",
    "footer-contact-title": "დაგვიკავშირდით",
    "footer-phone-label": "ვაცაპი:",
    "footer-email-label": "ელფოსტა:",
    "footer-address-label": "მისამართი:",
    "footer-address-value": "ბათუმი, საქართველო",
    "footer-how-price-title": "როგორ ვნახოთ ფასი",
    "footer-how-price-text": "გახსენით ჯავშანი, აირჩიეთ ადგილი სადაც გსურთ აღება, აირჩიეთ მანქანა — მიმდინარე ფასი ჩანს გვერდზე.",
    "footer-copy": "© 2026 Company Name",
    "reservation-alert-booked": "დაიჯავშნა",
    "reservation-alert-failed": "ვერ დაიჯავშნა",
  },
};

// ფასები: Airport pickup (ბათუმი) — ნაკლები; Georgia — მეტი
const vehiclePrices = {
  airport: { jeep: 200, camry: 100, bus: 400, vclass: 250, van: 150 },
  georgia: { jeep: 600, camry: 480, bus: 1000, vclass: 650, van: 550 },
  batumi:  { jeep: 300, camry: 200, bus: 500, vclass: 350, van: 250 },
};
const vehicleKeys = ['jeep', 'van', 'bus', 'camry', 'vclass'];
const vehicleNames = {
  en: { jeep: 'Jeep', van: 'Van', bus: 'Mini bus', camry: 'Sedan', vclass: 'Mini-van' },
  ka: { jeep: 'ჯიპი', van: 'ვანი', bus: 'მინი ავტობუსი', camry: 'სედანი', vclass: 'მინი-ვანი' },
};

function getVehicleOptionText(vehicleKey, destination, lang) {
  const langKey = lang in vehicleNames ? lang : 'en';
  const name = vehicleNames[langKey][vehicleKey] || vehicleKey;
  const prices = vehiclePrices[destination] || vehiclePrices.airport;
  const price = prices[vehicleKey] != null ? prices[vehicleKey] : 0;
  return name + ' ' + price + '$';
}

function updateReservationVehicleOptions(destination, lang) {
  const select = document.getElementById('reservation-vehicle');
  if (!select) return;
  const dest = destination && vehiclePrices[destination] ? destination : 'airport';
  const langKey = lang || (document.getElementById('lang-select') && document.getElementById('lang-select').value) || 'en';
  const saved = select.value;
  select.innerHTML = '';
  vehicleKeys.forEach(function (key) {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = getVehicleOptionText(key, dest, langKey);
    opt.id = 'opt-vehicle-' + key;
    select.appendChild(opt);
  });
  if (vehicleKeys.indexOf(saved) !== -1) select.value = saved;
  else select.value = vehicleKeys[0];
}

function setLanguage(lang) {
  const elems = document.querySelectorAll('[id]');
  elems.forEach((el) => {
    const key = el.id;
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  // ჯავშნის მოდალში ვეჰიკლის ფასები არჩეული მიმართულების მიხედვით
  var destRadio = document.querySelector('input[name="tour_destination"]:checked');
  if (destRadio) updateReservationVehicleOptions(destRadio.value, lang);
}

const LANG_STORAGE_KEY = 'tourist_lang';
const LANG_OPTIONS = ['en', 'ka'];

const langSelect = document.getElementById('lang-select');
if (langSelect) {
  // გვერდის ჩატვირთვაზე აღვადგენთ შენახულ ენას
  var savedLang = null;
  try {
    savedLang = localStorage.getItem(LANG_STORAGE_KEY);
  } catch (e) {}
  if (savedLang && LANG_OPTIONS.indexOf(savedLang) !== -1) {
    langSelect.value = savedLang;
  }
  setLanguage(langSelect.value);

  langSelect.addEventListener('change', (e) => {
    var lang = e.target.value;
    setLanguage(lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (e) {}
  });
}

// Auth: show home or dashboard on index.html
function isLoggedIn() {
  try {
    return !!localStorage.getItem('tourist_current_user');
  } catch (e) {
    return false;
  }
}

function showView() {
  const dashboardView = document.getElementById('dashboard-view');
  const navGuest = document.getElementById('nav-guest');
  const navAuth = document.getElementById('nav-auth');
  if (!dashboardView) return;
  const loggedIn = isLoggedIn();
  // ტურები და მანქანები ყოველთვის ჩანს; იცვლება მხოლოდ ნავი
  dashboardView.classList.remove('view-hidden');
  initVehicleSelection();
  if (loggedIn) {
    if (navGuest) navGuest.classList.add('view-hidden');
    if (navAuth) navAuth.classList.remove('view-hidden');
    initLogout();
  } else {
    if (navGuest) navGuest.classList.remove('view-hidden');
    if (navAuth) navAuth.classList.add('view-hidden');
  }
}

function initLogout() {
  const logoutLink = document.getElementById('nav-logout');
  if (logoutLink) {
    logoutLink.addEventListener('click', function (e) {
      e.preventDefault();
      localStorage.removeItem('tourist_current_user');
      window.location.reload();
    });
  }
}

function initVehicleSelection() {
  const vehicleCards = document.querySelectorAll('.card-vehicle');
  const savedVehicle = localStorage.getItem('tourist_selected_vehicle');
  vehicleCards.forEach(function (card) {
    const key = card.getAttribute('data-vehicle');
    if (savedVehicle === key) card.classList.add('card-selected');
    card.addEventListener('click', function () {
      vehicleCards.forEach(function (c) { c.classList.remove('card-selected'); });
      card.classList.add('card-selected');
      localStorage.setItem('tourist_selected_vehicle', key);
    });
  });
}

// ავტორიზაციის მოთხოვნის მოდალი
function initAuthRequiredModal() {
  const authModal = document.getElementById('auth-required-modal');
  const authBackdrop = document.getElementById('auth-required-backdrop');
  const authClose = document.getElementById('auth-required-close');
  if (!authModal) return;

  function closeAuthModal() {
    authModal.classList.add('view-hidden');
    document.body.style.overflow = '';
  }

  if (authBackdrop) authBackdrop.addEventListener('click', closeAuthModal);
  if (authClose) authClose.addEventListener('click', closeAuthModal);
}

// ჯავშნის მოდალი
function initReservationModal() {
  const btnReservation = document.getElementById('btn-reservation');
  const modal = document.getElementById('reservation-modal');
  const authRequiredModal = document.getElementById('auth-required-modal');
  const backdrop = document.getElementById('reservation-modal-backdrop');
  const closeBtn = document.getElementById('reservation-modal-close');
  const form = document.getElementById('reservation-form');
  const vehicleSelect = document.getElementById('reservation-vehicle');
  const alertPopup = document.getElementById('reservation-alert-popup');
  const alertMessage = document.getElementById('reservation-alert-message');
  const alertBox = alertPopup ? alertPopup.querySelector('.reservation-alert-box') : null;

  if (!btnReservation || !modal || !form) return;

  function showAlertPopup(message, isSuccess) {
    if (!alertPopup || !alertMessage || !alertBox) return;
    closeModal();
    alertMessage.textContent = message;
    alertBox.className = 'reservation-alert-box reservation-alert-box--' + (isSuccess ? 'success' : 'error');
    alertPopup.classList.remove('view-hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      alertPopup.classList.add('view-hidden');
      document.body.style.overflow = '';
    }, 2000);
  }

  function openModal() {
    modal.classList.remove('view-hidden');
    var destRadio = document.querySelector('input[name="tour_destination"]:checked');
    var dest = destRadio ? destRadio.value : 'airport';
    var lang = document.getElementById('lang-select') ? document.getElementById('lang-select').value : 'en';
    updateReservationVehicleOptions(dest, lang);
    var saved = localStorage.getItem('tourist_selected_vehicle');
    if (saved && vehicleSelect && vehicleKeys.indexOf(saved) !== -1) vehicleSelect.value = saved;
    var dateInput = document.getElementById('reservation-date');
    if (dateInput) {
      var today = new Date();
      dateInput.min = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
    }
    document.body.style.overflow = 'hidden';
  }

  var tourDestinationRadios = form.querySelectorAll('input[name="tour_destination"]');
  tourDestinationRadios.forEach(function (radio) {
    radio.addEventListener('change', function () {
      updateReservationVehicleOptions(radio.value, document.getElementById('lang-select') ? document.getElementById('lang-select').value : 'en');
    });
  });

  function closeModal() {
    modal.classList.add('view-hidden');
    document.body.style.overflow = '';
  }

  btnReservation.addEventListener('click', function () {
    if (!isLoggedIn()) {
      if (authRequiredModal) {
        authRequiredModal.classList.remove('view-hidden');
        document.body.style.overflow = 'hidden';
      }
      return;
    }
    openModal();
  });
  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var destination = (form.querySelector('input[name="tour_destination"]:checked') || {}).value;
    var vehicle = vehicleSelect ? vehicleSelect.value : '';
    if (!destination || !vehicle) return;
    localStorage.setItem('tourist_selected_vehicle', vehicle);
    try {
      var list = JSON.parse(localStorage.getItem('tourist_reservations') || '[]');
      list.push({ destination: destination, vehicle: vehicle, at: new Date().toISOString() });
      localStorage.setItem('tourist_reservations', JSON.stringify(list));
    } catch (err) {}
    // ფორმის მონაცემები სერვერზე (მხოლოდ name-იანი ველები)
    var body = new URLSearchParams(new FormData(form));
    fetch(BACKEND_URL + '/send-reservation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body
    }).then(function (res) { return res.json().then(function (data) { return { ok: res.ok, data: data }; }); })
      .then(function (result) {
        var lang = document.getElementById('lang-select') ? document.getElementById('lang-select').value : 'en';
        var t = translations[lang] || translations.en;
        if (result.ok) {
          showAlertPopup(t['reservation-alert-booked'], true);
        } else {
          var msg = (result.data && result.data.message) ? result.data.message : t['reservation-alert-failed'];
          showAlertPopup(msg, false);
        }
      })
      .catch(function () {
        var lang = document.getElementById('lang-select') ? document.getElementById('lang-select').value : 'en';
        var t = translations[lang] || translations.en;
        showAlertPopup(t['reservation-alert-failed'], false);
      });
  });
}

initAuthRequiredModal();
initReservationModal();
showView();
