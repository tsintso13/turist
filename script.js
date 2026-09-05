// Language toggle script
var BACKEND_URL = (typeof window !== 'undefined' && window.BACKEND_URL) ? window.BACKEND_URL : 'http://localhost:3000';

const translations = {
  en: {
    title: "Tourist Services",
    "nav-title": "Tourist Services",
    "nav-register": "Registration",
    "nav-login": "Login",
    "airport-title": "Airport Pickup",
    "airport-desc": "We will meet you at the airport and take you to your destination.",
    "batumi-title": "Batumi Tour",
    "batumi-desc": "Explore the Pearl of the Black Sea",
    "georgia-title": "Georgian Tour",
    "georgia-desc": "Discover the beauty of Georgia",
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
    "nav-admin": "Admin Dashboard",
    "nav-admin-text": "Admin Dashboard",
    "nav-dashboard": "Dashboard",
    "nav-logout": "Logout",
    "nav-logout-text": "Logout",
    "main-subtitle": "Select your preferred service",
    "vehicle-section-subtitle": "Select the perfect vehicle for your journey",
    "vehicle-jeep-title": "Jeep",
    "vehicle-van-title": "Van",
    "vehicle-bus-title": "Mini-Bus",
    "vehicle-camry-title": "Sedan",
    "vehicle-vclass-title": "Mini-Van",
    "vehicle-jeep-passengers": "4 passengers",
    "vehicle-bus-passengers": "15 passengers",
    "vehicle-camry-passengers": "3 passengers",
    "vehicle-vclass-passengers": "6 passengers",
    "vehicle-section-title": "Choose your vehicle",
    "vehicle-jeep-desc": "Perfect for mountain adventures",
    "vehicle-van-passengers": "8 passengers",
    "vehicle-van-desc": "Comfortable group travel",
    "vehicle-bus-desc": "Ideal for larger groups",
    "vehicle-camry-desc": "Luxury & comfort",
    "vehicle-vclass-desc": "Family friendly option",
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
    "nav-back": "← Back",
    "tour-back-link": "← Back to main",
    "tour-page-subtitle": "Places you can visit",
    "batumi-tour-title": "Batumi Tour",
    "georgia-tour-title": "Georgia Tour",
    "batumi-place-1": "Batumi",
    "batumi-place-2": "Botanical Garden",
    "batumi-place-3": "Alphabet Tower",
    "batumi-place-4": "Europe Square",
    "batumi-place-5": "Lighthouse",
    "batumi-place-6": "Dolphinarium",
    "batumi-place-7": "Batumi Beach",
    "batumi-place-8": "Batumi Aquarium",
    "batumi-place-9": "Mtirala National Park",
    "batumi-place-10": "Gonio Fortress",
    "georgia-place-1": "Tbilisi – Old Town & Sulfur Baths",
    "georgia-place-2": "Mtskheta – Svetitskhoveli Cathedral",
    "georgia-place-3": "Kazbegi – Gergeti Trinity Church",
    "georgia-place-4": "Uplistsikhe Cave Town",
    "georgia-place-5": "Vardzia Cave Monastery",
    "georgia-place-6": "Borjomi – National Park & Mineral Water",
    "georgia-place-7": "Martvili Canyon",
    "georgia-place-8": "Prometheus Cave",
    "georgia-place-9": "Mestia – Svaneti Towers",
    "georgia-place-10": "Gudauri – Ski Resort & Panoramic Road",
    "label-georgia-select-all": "Select all",
    "label-batumi-select-all": "Select all",
    "vehicles-page-title": "Vehicles",
    "add-vehicle-modal-title": "Add vehicle",
    "add-vehicle-label-photo": "Vehicle photo",
    "add-vehicle-label-phone": "Phone number",
    "add-vehicle-label-personal": "Personal number (ID)",
    "add-vehicle-btn-submit": "Add",
  },
  ka: {
    title: "ტურისტული სერვისები",
    "nav-title": "ტურისტული სერვისები",
    "nav-register": "რეგისტრაცია",
    "nav-login": "ავტორიზაცია",
    "airport-title": "აეროპორტში დახვედრა",
    "airport-desc": "ჩვენ გხვდებით აეროპორტში და გადაყავთ თქვენს ადგილსამყოფელზე.",
    "batumi-title": "ბათუმის ტურისტული მოგზაურობა",
    "batumi-desc": "გაეცანით შავი ზღვის მარგალიტს",
    "georgia-title": "საქართველოს ტური",
    "georgia-desc": "აღმოაჩინეთ საქართველოს მშვენიერება",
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
    "nav-admin": "ადმინ პანელი",
    "nav-admin-text": "ადმინ პანელი",
    "nav-dashboard": "პანელი",
    "nav-logout": "გასვლა",
    "nav-logout-text": "გასვლა",
    "main-subtitle": "აირჩიეთ სასურველი სერვისი",
    "vehicle-section-subtitle": "აირჩიეთ იდეალური მანქანა თქვენი მოგზაურობისთვის",
    "vehicle-jeep-title": "ჯიპი",
    "vehicle-van-title": "ვანი",
    "vehicle-bus-title": "მინი-ავტობუსი",
    "vehicle-camry-title": "სედანი",
    "vehicle-vclass-title": "მინი-ვანი",
    "vehicle-jeep-passengers": "4 მგზავრი",
    "vehicle-bus-passengers": "15 მგზავრი",
    "vehicle-camry-passengers": "3 მგზავრი",
    "vehicle-vclass-passengers": "6 მგზავრი",
    "vehicle-section-title": "აირჩიეთ მანქანა",
    "vehicle-jeep-desc": "იდეალური მთის სათავგადასავლოდ",
    "vehicle-van-passengers": "8 მგზავრი",
    "vehicle-van-desc": "კომფორტული ჯგუფური მოგზაურობა",
    "vehicle-bus-desc": "იდეალური დიდი ჯგუფებისთვის",
    "vehicle-camry-desc": "ფუფუნება და კომფორტი",
    "vehicle-vclass-desc": "ოჯახური ვარიანტი",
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
    "nav-back": "← უკან",
    "tour-back-link": "← მთავარზე",
    "tour-page-subtitle": "ადგილები სადაც წასვლა შეიძლება",
    "batumi-tour-title": "ბათუმის ტური",
    "georgia-tour-title": "საქართველოს ტური",
    "batumi-place-1": "ბათუმი",
    "batumi-place-2": "ბოტანიკური ბაღი",
    "batumi-place-3": "ანბანის კოშკი",
    "batumi-place-4": "ევროპის მოედანი",
    "batumi-place-5": "შუქურა",
    "batumi-place-6": "დელფინარიუმი",
    "batumi-place-7": "ბათუმი პლაჟი",
    "batumi-place-8": "ბათუმის აკვარიუმი",
    "batumi-place-9": "მტირაალას ევორნული პარკი",
    "batumi-place-10": "გონიოს ციხე",
    "georgia-place-1": "თბილისი – ძველი ქალაქი და გოგირდის აბანოები",
    "georgia-place-2": "მცხეთა – სვეტიცხოვლის საკათედრო ტაძარი",
    "georgia-place-3": "ყაზბეგი – გერგეტის სამების ეკლესია",
    "georgia-place-4": "უფლისციხის მღვიმე-ქალაქი",
    "georgia-place-5": "ვარძიის მღვიმე-მონასტერი",
    "georgia-place-6": "ბორჯომი – ეროვნული პარკი და მინერალური წყალი",
    "georgia-place-7": "მარტვილის კანიონი",
    "georgia-place-8": "პრომეთეს მღვიმე",
    "georgia-place-9": "მესტია – სვანური კოშკები",
    "georgia-place-10": "გუდაური – სათხილამურო კურორტი და პანორამული გზა",
    "label-georgia-select-all": "ყველას მონიშვნა",
    "label-batumi-select-all": "ყველას მონიშვნა",
    "vehicles-page-title": "მანქანები",
    "add-vehicle-modal-title": "მანქანის დამატება",
    "add-vehicle-label-photo": "მანქანის ფოტო",
    "add-vehicle-label-phone": "ტელეფონის ნომერი",
    "add-vehicle-label-personal": "პირადი ნომერი",
    "add-vehicle-btn-submit": "დამატება",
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
  // მოდალში ტურის ადგილების ტექსტები (modal-georgia-place-N -> georgia-place-N)
  var i;
  for (i = 1; i <= 10; i++) {
    var gel = document.getElementById('modal-georgia-place-' + i);
    if (gel && translations[lang]['georgia-place-' + i]) gel.textContent = translations[lang]['georgia-place-' + i];
    var bel = document.getElementById('modal-batumi-place-' + i);
    if (bel && translations[lang]['batumi-place-' + i]) bel.textContent = translations[lang]['batumi-place-' + i];
  }
  var labelGeorgia = document.getElementById('label-tour-places-georgia');
  var labelBatumi = document.getElementById('label-tour-places-batumi');
  if (labelGeorgia && translations[lang]['tour-page-subtitle']) labelGeorgia.textContent = translations[lang]['tour-page-subtitle'];
  if (labelBatumi && translations[lang]['tour-page-subtitle']) labelBatumi.textContent = translations[lang]['tour-page-subtitle'];
  var labelGeorgiaSelectAll = document.getElementById('label-georgia-select-all');
  var labelBatumiSelectAll = document.getElementById('label-batumi-select-all');
  if (labelGeorgiaSelectAll && translations[lang]['label-georgia-select-all']) labelGeorgiaSelectAll.textContent = translations[lang]['label-georgia-select-all'];
  if (labelBatumiSelectAll && translations[lang]['label-batumi-select-all']) labelBatumiSelectAll.textContent = translations[lang]['label-batumi-select-all'];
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
  const loggedIn = isLoggedIn();
  if (dashboardView) {
    dashboardView.classList.remove('view-hidden');
    initVehicleSelection();
  }
  if (loggedIn) {
    if (navGuest) navGuest.classList.add('view-hidden');
    if (navAuth) navAuth.classList.remove('view-hidden');
    var adminLink = document.getElementById('nav-admin');
    if (adminLink) {
      try {
        var user = JSON.parse(localStorage.getItem('tourist_current_user') || '{}');
        var backendUrl = (typeof window.BACKEND_URL !== 'undefined' ? window.BACKEND_URL : 'http://localhost:3000');
        if (user && user.isAdmin) {
          adminLink.classList.remove('view-hidden');
          adminLink.href = backendUrl + '/admin.html';
        } else {
          adminLink.classList.add('view-hidden');
        }
      } catch (e) {
        adminLink.classList.add('view-hidden');
      }
    }
    initLogout();
  } else {
    if (navGuest) navGuest.classList.remove('view-hidden');
    if (navAuth) navAuth.classList.add('view-hidden');
  }
}

function initTourPage() {
  showView();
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
  vehicleCards.forEach(function (card) {
    const key = card.getAttribute('data-vehicle');
    card.addEventListener('click', function () {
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
    updateTourPlacesVisibility(dest);
    var saved = localStorage.getItem('tourist_selected_vehicle');
    if (saved && vehicleSelect && vehicleKeys.indexOf(saved) !== -1) vehicleSelect.value = saved;
    var dateInput = document.getElementById('reservation-date');
    if (dateInput) {
      var today = new Date();
      dateInput.min = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
    }
    document.body.style.overflow = 'hidden';
  }

  function updateTourPlacesVisibility(destination) {
    var georgiaBlock = document.getElementById('reservation-tour-places-georgia');
    var batumiBlock = document.getElementById('reservation-tour-places-batumi');
    // მხოლოდ საქართველოს ტურისას იხსნება ადგილების სია; ბათუმი და აეროპორტი — სია არ იხსნება
    if (georgiaBlock) {
      if (destination === 'georgia') {
        georgiaBlock.classList.remove('view-hidden');
        georgiaBlock.setAttribute('aria-hidden', 'false');
      } else {
        georgiaBlock.classList.add('view-hidden');
        georgiaBlock.setAttribute('aria-hidden', 'true');
      }
    }
    if (batumiBlock) {
      batumiBlock.classList.add('view-hidden');
      batumiBlock.setAttribute('aria-hidden', 'true');
    }
  }

  var tourDestinationRadios = form.querySelectorAll('input[name="tour_destination"]');
  tourDestinationRadios.forEach(function (radio) {
    radio.addEventListener('change', function () {
      var dest = radio.value;
      updateReservationVehicleOptions(dest, document.getElementById('lang-select') ? document.getElementById('lang-select').value : 'en');
      updateTourPlacesVisibility(dest);
    });
  });

  function updateSelectAllState(blockId, selectAllId, itemSelector) {
    var block = document.getElementById(blockId);
    var selectAll = document.getElementById(selectAllId);
    if (!block || !selectAll) return;
    var checkboxes = block.querySelectorAll(itemSelector);
    var checked = 0;
    checkboxes.forEach(function (cb) { if (cb.checked) checked++; });
    selectAll.checked = checked === checkboxes.length;
    selectAll.indeterminate = checked > 0 && checked < checkboxes.length;
  }

  function initSelectAll(blockId, selectAllId, itemName) {
    var block = document.getElementById(blockId);
    var selectAll = document.getElementById(selectAllId);
    if (!block || !selectAll) return;
    var itemSelector = 'input[name="' + itemName + '"]';
    var checkboxes = block.querySelectorAll(itemSelector);
    selectAll.addEventListener('change', function () {
      var checked = selectAll.checked;
      checkboxes.forEach(function (cb) { cb.checked = checked; });
      selectAll.indeterminate = false;
    });
    checkboxes.forEach(function (cb) {
      cb.addEventListener('change', function () {
        updateSelectAllState(blockId, selectAllId, itemSelector);
      });
    });
  }

  initSelectAll('reservation-tour-places-georgia', 'georgia-select-all', 'georgia_places[]');
  initSelectAll('reservation-tour-places-batumi', 'batumi-select-all', 'batumi_places[]');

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
