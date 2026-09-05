(function () {
  var params = new URLSearchParams(window.location.search);
  var vehicleType = (params.get('type') || '').toLowerCase();
  var CUSTOM_VEHICLES_KEY = vehicleType ? ('tourist_custom_vehicles_' + vehicleType) : 'tourist_custom_vehicles';
  var BACKEND_URL = (typeof window !== 'undefined' && window.BACKEND_URL) ? window.BACKEND_URL : 'http://localhost:3000';

  var vehicleTypeTitles = {
    jeep: { en: 'Jeep', ka: 'ჯიპი' },
    van: { en: 'Van', ka: 'ვანი' },
    bus: { en: 'Mini bus', ka: 'მინი ავტობუსი' },
    camry: { en: 'Sedan', ka: 'სედანი' },
    vclass: { en: 'Mini-van', ka: 'მინი-ვანი' }
  };

  var defaultVehicles = [];
  var approvedVehiclesFromApi = [];

  function getLang() {
    var sel = document.getElementById('lang-select');
    return (sel && sel.value) ? sel.value : 'en';
  }

  function getAuthToken() {
    return typeof localStorage !== 'undefined' ? localStorage.getItem('authToken') : null;
  }

  function getCustomVehicles() {
    try {
      var raw = localStorage.getItem(CUSTOM_VEHICLES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomVehicles(list) {
    try {
      localStorage.setItem(CUSTOM_VEHICLES_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function fetchApprovedVehicles(callback) {
    if (!vehicleType) {
      if (callback) callback([]);
      return;
    }
    var url = BACKEND_URL + '/vehicle-photos?vehicleType=' + encodeURIComponent(vehicleType);
    var xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.onload = function () {
      try {
        var data = JSON.parse(xhr.responseText);
        var list = (data.data && data.data.photos) ? data.data.photos : [];
        approvedVehiclesFromApi = list;
        if (callback) callback(list);
      } catch (e) {
        if (callback) callback([]);
      }
    };
    xhr.onerror = function () { if (callback) callback([]); };
    xhr.send();
  }

  function escapeHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function renderVehicleList() {
    var listEl = document.getElementById('vehicle-list');
    if (!listEl) return;
    var lang = getLang();
    var isKa = lang === 'ka';
    var custom = getCustomVehicles();
    var fromApi = approvedVehiclesFromApi || [];

    listEl.innerHTML = '';

    defaultVehicles.forEach(function (v) {
      var li = document.createElement('li');
      li.className = 'vehicle-list-item';
      li.innerHTML = '<strong class="vehicle-list-name">' + (isKa ? v.nameKa : v.nameEn) + '</strong>' +
        '<span class="vehicle-list-desc">' + (isKa ? v.descKa : v.descEn) + '</span>';
      listEl.appendChild(li);
    });

    function appendVehicleItem(item) {
      var li = document.createElement('li');
      li.className = 'vehicle-list-item vehicle-list-item--custom';
      if (item.photo) {
        var wrap = document.createElement('div');
        wrap.className = 'vehicle-list-item-photo-wrap';
        var img = document.createElement('img');
        img.src = item.photo;
        img.alt = '';
        img.className = 'vehicle-list-item-photo';
        wrap.appendChild(img);
        li.appendChild(wrap);
      }
      var details = document.createElement('div');
      details.className = 'vehicle-list-item-details';
      var phoneLine = document.createElement('div');
      phoneLine.className = 'vehicle-list-item-phone-line';
      var phoneSpan = document.createElement('span');
      phoneSpan.className = 'vehicle-list-item-phone';
      phoneSpan.textContent = item.phone || '';
      var whatsappLink = document.createElement('a');
      whatsappLink.href = 'https://wa.me/' + (item.phone || '').replace(/\D/g, '');
      whatsappLink.target = '_blank';
      whatsappLink.rel = 'noopener noreferrer';
      whatsappLink.textContent = 'WhatsApp';
      whatsappLink.className = 'vehicle-list-item-whatsapp';
      phoneLine.appendChild(phoneSpan);
      phoneLine.appendChild(document.createTextNode(' — '));
      phoneLine.appendChild(whatsappLink);
      details.appendChild(phoneLine);
      li.appendChild(details);
      listEl.appendChild(li);
    }

    custom.forEach(appendVehicleItem);
    fromApi.forEach(appendVehicleItem);
  }

  function readFileAsDataURL(file, callback) {
    var reader = new FileReader();
    reader.onload = function () { callback(reader.result); };
    reader.onerror = function () { callback(''); };
    reader.readAsDataURL(file);
  }

  function initAddVehicleModal() {
    var modal = document.getElementById('add-vehicle-modal');
    var addBtn = document.getElementById('btn-add-vehicle');
    var form = document.getElementById('add-vehicle-form');
    var photoInput = document.getElementById('add-vehicle-photo');
    var phoneInput = document.getElementById('add-vehicle-phone');
    var personalInput = document.getElementById('add-vehicle-personal');
    var backdrop = document.querySelector('.add-vehicle-modal-backdrop');
    var closeBtn = document.querySelector('.add-vehicle-modal-close');

    function closeModal() {
      if (modal) modal.classList.add('view-hidden');
      document.body.style.overflow = '';
      if (form) form.reset();
    }

    function openModal() {
      if (modal) modal.classList.remove('view-hidden');
      document.body.style.overflow = 'hidden';
      if (phoneInput) phoneInput.focus();
    }

    if (addBtn) {
      addBtn.addEventListener('click', openModal);
    }
    if (backdrop) backdrop.addEventListener('click', closeModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    if (form && photoInput && phoneInput && personalInput) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var phone = (phoneInput.value || '').trim();
        var personalNumber = (personalInput.value || '').trim();
        if (!phone || !personalNumber) return;

        var token = getAuthToken();
        if (!token) {
          alert('მანქანის ფოტოს დასამატებლად გთხოვთ ჯერ გაიაროთ ავტორიზაცია (Login).');
          return;
        }
        if (!vehicleType || !vehicleTypeTitles[vehicleType]) {
          alert('მანქანის ტიპი ვერ გაირკვა.');
          return;
        }

        var payload = { vehicleType: vehicleType, phone: phone, personalNumber: personalNumber, photo: '' };
        var files = photoInput.files;
        var sendRequest = function (photoData) {
          payload.photo = photoData || '';
          var xhr = new XMLHttpRequest();
          xhr.open('POST', BACKEND_URL + '/vehicle-photos');
          xhr.setRequestHeader('Content-Type', 'application/json');
          xhr.setRequestHeader('Authorization', 'Bearer ' + token);
          xhr.onload = function () {
            try {
              var data = JSON.parse(xhr.responseText);
              closeModal();
              if (data.success) {
                alert(data.message || 'ფოტო გაგზავნილია. გამოჩნდება ადმინის დამოწმების შემდეგ.');
                fetchApprovedVehicles(function () { renderVehicleList(); });
              } else {
                alert(data.message || 'შეცდომა.');
              }
            } catch (err) {
              alert('შეცდომა სერვთან კავშირისას.');
            }
          };
          xhr.onerror = function () { alert('სერვერთან კავშირის შეცდომა.'); };
          xhr.send(JSON.stringify(payload));
        };

        if (files && files.length > 0) {
          readFileAsDataURL(files[0], sendRequest);
        } else {
          sendRequest('');
        }
      });
    }
  }

  function setPageTitleForType() {
    if (!vehicleType || !vehicleTypeTitles[vehicleType]) return;
    var lang = getLang();
    var titles = vehicleTypeTitles[vehicleType];
    var name = lang === 'ka' ? titles.ka : titles.en;
    var titleEl = document.getElementById('vehicles-page-title');
    if (titleEl) titleEl.textContent = name;
    document.title = name + ' - Tourist Services';
  }

  function initVehiclesPage() {
    var langSelect = document.getElementById('lang-select');

    setPageTitleForType();
    fetchApprovedVehicles(function () {
      renderVehicleList();
    });
    initAddVehicleModal();

    if (langSelect) {
      langSelect.addEventListener('change', function () {
        setPageTitleForType();
        renderVehicleList();
      });
    }
  }

  function refreshVehicleListFromApi() {
    fetchApprovedVehicles(function () { renderVehicleList(); });
  }
  window.refreshVehicleListFromApi = refreshVehicleListFromApi;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVehiclesPage);
  } else {
    initVehiclesPage();
  }
})();
