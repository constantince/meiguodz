/**
 * 美国地址生成器 - Chrome 插件弹窗逻辑
 * 与网站一致：优先调用接口（randomuser.me / meiguodz.com API），失败时回退本地数据
 */
(function () {
  "use strict";

  var API_BASE = "https://meiguodz.com";

  const US_STATES = window.US_STATES;
  const TAX_FREE_STATES = window.TAX_FREE_STATES;
  const STREET_NAMES = window.STREET_NAMES;
  const STATE_CITIES = window.STATE_CITIES;
  const STATE_ZIP_RANGES = window.STATE_ZIP_RANGES;
  const REAL_ADDRESSES = window.REAL_ADDRESSES;
  const FIRST_NAMES = window.FIRST_NAMES;
  const LAST_NAMES = window.LAST_NAMES;
  const EMAIL_DOMAINS = window.EMAIL_DOMAINS;

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function randomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function computeAgeFromIsoDate(isoDate) {
    if (!isoDate || isoDate.length < 10) return 40;
    var y = parseInt(isoDate.slice(0, 4), 10);
    var m = parseInt(isoDate.slice(5, 7), 10);
    var d = parseInt(isoDate.slice(8, 10), 10);
    if (!y || !m || !d) return 40;
    var birth = new Date(y, m - 1, d);
    if (isNaN(birth.getTime())) return 40;
    var today = new Date();
    var age = today.getFullYear() - birth.getFullYear();
    var monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age -= 1;
    }
    if (age < 0) return 0;
    if (age > 120) return 120;
    return age;
  }

  function generateVirtualAddress(stateCode, taxFreeOnly) {
    let pool = US_STATES.slice();
    if (taxFreeOnly) pool = pool.filter(function (s) { return TAX_FREE_STATES.indexOf(s.value) !== -1; });
    const selectedState = stateCode
      ? US_STATES.find(function (s) { return s.value === stateCode; })
      : randomElement(pool);
    const code = selectedState.value;
    const streetNumber = randomInt(100, 9999);
    const streetName = randomElement(STREET_NAMES);
    const city = randomElement(STATE_CITIES[code]);
    const zipRange = STATE_ZIP_RANGES[code];
    const zip = String(randomInt(zipRange[0], zipRange[1])).padStart(5, "0");
    const street = streetNumber + " " + streetName;
    const fullAddress = street + ", " + city + ", " + selectedState.label + " " + zip;
    return {
      street: street,
      city: city,
      state: selectedState.label,
      stateCode: code,
      zipCode: zip,
      fullAddress: fullAddress,
      isReal: false
    };
  }

  function generateRealAddress(stateCode, taxFreeOnly) {
    let pool = US_STATES.slice();
    if (taxFreeOnly) pool = pool.filter(function (s) { return TAX_FREE_STATES.indexOf(s.value) !== -1; });
    const code = stateCode || randomElement(pool).value;
    const selectedState = US_STATES.find(function (s) { return s.value === code; });
    const addr = randomElement(REAL_ADDRESSES[code]);
    const fullAddress = addr.street + ", " + addr.city + ", " + selectedState.label + " " + addr.zipCode;
    return {
      street: addr.street,
      city: addr.city,
      state: selectedState.label,
      stateCode: code,
      zipCode: addr.zipCode,
      fullAddress: fullAddress,
      isReal: true
    };
  }

  function generateIdentityFallback() {
    const firstName = randomElement(FIRST_NAMES);
    const lastName = randomElement(LAST_NAMES);
    const fullName = firstName + " " + lastName;
    const gender = Math.random() < 0.5 ? "male" : "female";
    const areaCode = randomInt(200, 999);
    const prefix = randomInt(200, 999);
    const lineNumber = randomInt(1000, 9999);
    const phone = "(" + areaCode + ") " + prefix + "-" + lineNumber;
    const baseEmail = firstName.toLowerCase() + "." + lastName.toLowerCase();
    const suffix = randomInt(1, 999);
    const email = baseEmail + suffix + "@" + randomElement(EMAIL_DOMAINS);
    const year = randomInt(1950, 2000);
    const month = randomInt(1, 12);
    const daysInMonth = new Date(year, month, 0).getDate();
    const day = randomInt(1, daysInMonth);
    const dateOfBirth = year + "-" + String(month).padStart(2, "0") + "-" + String(day).padStart(2, "0");
    const age = computeAgeFromIsoDate(dateOfBirth);
    return { fullName: fullName, gender: gender, age: age, phone: phone, email: email, dateOfBirth: dateOfBirth };
  }

  function formatIdentityField(key, id) {
    if (!id) return "";
    if (key === "gender") {
      if (id.gender === "female") return "女";
      if (id.gender === "male") return "男";
      return "—";
    }
    if (key === "age") {
      if (typeof id.age === "number" && isFinite(id.age)) return String(id.age);
      if (id.dateOfBirth) return String(computeAgeFromIsoDate(id.dateOfBirth));
      return "—";
    }
    var v = id[key];
    return v == null ? "" : String(v);
  }

  function parseRandomUserToIdentity(user) {
    var first = (user.name && user.name.first) ? user.name.first : "Unknown";
    var last = (user.name && user.name.last) ? user.name.last : "User";
    var fullName = first + " " + last;
    var phone = (user.phone || user.cell) || "";
    var email = (user.email) || "";
    var dobDate = (user.dob && user.dob.date) ? user.dob.date : "";
    var dateOfBirth = dobDate.length >= 10 ? dobDate.slice(0, 10) : dobDate;
    var dobNorm = dateOfBirth || "1980-01-01";
    var apiAge = user.dob && typeof user.dob.age === "number" ? user.dob.age : null;
    var age = apiAge != null && isFinite(apiAge)
      ? Math.max(0, Math.min(120, Math.floor(apiAge)))
      : computeAgeFromIsoDate(dobNorm);
    var gender = user.gender === "female" ? "female" : "male";
    return { fullName: fullName, gender: gender, age: age, phone: phone, email: email, dateOfBirth: dobNorm };
  }

  function fetchVirtualFromApi(stateCode, taxFreeOnly) {
    var resultsCount = stateCode ? 50 : 1;
    return fetch("https://randomuser.me/api/?nat=us&results=" + resultsCount)
      .then(function (response) { return response.ok ? response.json() : Promise.reject(new Error("randomuser not ok")); })
      .then(function (data) {
        var results = data.results || [];
        var result = null;
        if (stateCode) {
          var targetStateLabel = US_STATES.find(function (s) { return s.value === stateCode; });
          targetStateLabel = targetStateLabel ? targetStateLabel.label.toLowerCase() : "";
          if (targetStateLabel)
            result = results.find(function (r) { return r.location && r.location.state && r.location.state.toLowerCase() === targetStateLabel; });
        } else if (taxFreeOnly) {
          result = results.find(function (r) {
            if (!r.location || !r.location.state) return false;
            var stateName = r.location.state.toLowerCase();
            var stateObj = US_STATES.find(function (s) { return s.label.toLowerCase() === stateName; });
            return stateObj && TAX_FREE_STATES.indexOf(stateObj.value) !== -1;
          });
        } else {
          result = results[0] || null;
        }
        if (!result || !result.location) return null;
        var loc = result.location;
        var stateName = loc.state;
        var stateObj = US_STATES.find(function (s) { return s.label.toLowerCase() === stateName.toLowerCase(); });
        var finalStateCode = stateObj ? stateObj.value : "CA";
        var street = (loc.street && (loc.street.number + " " + loc.street.name)) ? (loc.street.number + " " + loc.street.name) : "";
        var address = {
          street: street,
          city: loc.city || "",
          state: stateName,
          stateCode: finalStateCode,
          zipCode: String(loc.postcode || ""),
          fullAddress: street + ", " + (loc.city || "") + ", " + stateName + " " + (loc.postcode || ""),
          isReal: false
        };
        var identity = parseRandomUserToIdentity(result);
        return { address: address, identity: identity };
      })
      .catch(function () { return null; });
  }

  function fetchRealFromApi(stateCode, taxFreeOnly) {
    var targetState = stateCode;
    if (!targetState) {
      if (taxFreeOnly)
        targetState = TAX_FREE_STATES[Math.floor(Math.random() * TAX_FREE_STATES.length)];
      else
        targetState = US_STATES[Math.floor(Math.random() * US_STATES.length)].value;
    }
    var url = API_BASE + "/api/generate/query?state=" + encodeURIComponent(targetState) + "&limit=1&random=true";
    return fetch(url)
      .then(function (response) { return response.ok ? response.json() : Promise.reject(new Error("api not ok")); })
      .then(function (result) {
        if (!result.success || !result.data || result.data.length === 0) return null;
        var row = result.data[0];
        var zipMatch = (row.address || "").match(/\b\d{5}(?:-\d{4})?\b/);
        var zipCode = zipMatch ? zipMatch[0] : "";
        var stateObj = US_STATES.find(function (s) { return s.value === row.state; });
        var stateName = stateObj ? stateObj.label : row.state;
        return {
          street: row.street || "",
          city: row.city || "",
          state: stateName,
          stateCode: row.state || "",
          zipCode: zipCode,
          fullAddress: row.address || "",
          isReal: true
        };
      })
      .catch(function () { return null; });
  }

  const IDENTITY_LABELS = {
    fullName: "姓名",
    gender: "性别",
    age: "年龄",
    phone: "电话",
    email: "邮箱",
    dateOfBirth: "出生日期"
  };

  const IDENTITY_FIELD_KEYS = ["fullName", "gender", "age", "phone", "email", "dateOfBirth"];

  const emptyState = document.getElementById("emptyState");
  const resultContent = document.getElementById("resultContent");
  const addressTypeBadge = document.getElementById("addressTypeBadge");
  const identitySection = document.getElementById("identitySection");
  const identityGrid = document.getElementById("identityGrid");
  const stateSelect = document.getElementById("stateSelect");
  const taxFreeOnly = document.getElementById("taxFreeOnly");
  const btnGenerate = document.getElementById("btnGenerate");
  const valueStreet = document.getElementById("valueStreet");
  const valueCity = document.getElementById("valueCity");
  const valueState = document.getElementById("valueState");
  const valueZip = document.getElementById("valueZip");
  const valueFullAddress = document.getElementById("valueFullAddress");
  const realAddressTip = document.getElementById("realAddressTip");
  const googleMapsLink = document.getElementById("googleMapsLink");
  const loadingOverlay = document.getElementById("loadingOverlay");

  let currentMode = "virtual";
  let currentAddress = null;
  let currentIdentity = null;
  let savedAddressVirtual = null;
  let savedAddressReal = null;
  let savedIdentity = null;

  function fillStateSelect() {
    const taxFree = taxFreeOnly.checked;
    const options = taxFree
      ? US_STATES.filter(function (s) { return TAX_FREE_STATES.indexOf(s.value) !== -1; })
      : US_STATES;
    const firstOpt = stateSelect.querySelector("option");
    stateSelect.innerHTML = "";
    const anyLabel = taxFree ? "任意免税州（随机）" : "任意州（随机）";
    stateSelect.appendChild(new Option(anyLabel, "any"));
    options.forEach(function (s) {
      stateSelect.appendChild(new Option(s.label + " (" + s.value + ")", s.value));
    });
  }

  function updateTheme(mode) {
    var root = document.documentElement;
    root.setAttribute("data-theme", mode);
  }

  function saveToStorage() {
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.local.set({
        mode: currentMode,
        addressVirtual: savedAddressVirtual,
        addressReal: savedAddressReal,
        identity: savedIdentity
      });
    }
  }

  function loadFromStorage(callback) {
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.local.get(["mode", "addressVirtual", "addressReal", "identity"], function (result) {
        if (result.mode) currentMode = result.mode;
        if (result.addressVirtual) savedAddressVirtual = result.addressVirtual;
        if (result.addressReal) savedAddressReal = result.addressReal;
        if (result.identity) savedIdentity = result.identity;
        if (callback) callback();
      });
    } else {
      if (callback) callback();
    }
  }

  function showResult(address, identity) {
    currentAddress = address;
    if (address.isReal) {
      savedAddressReal = address;
    } else {
      savedAddressVirtual = address;
    }
    if (identity !== null && identity !== undefined) {
      currentIdentity = identity;
      savedIdentity = identity;
    }
    saveToStorage();
    renderCurrentResult();
  }

  function renderCurrentResult() {
    var address = currentMode === "real" ? savedAddressReal : savedAddressVirtual;
    if (!address) {
      emptyState.classList.remove("hidden");
      resultContent.classList.add("hidden");
      return;
    }
    currentAddress = address;
    emptyState.classList.add("hidden");
    resultContent.classList.remove("hidden");
    addressTypeBadge.textContent = address.isReal ? "真实地址" : "虚拟地址";
    addressTypeBadge.className = "badge " + (address.isReal ? "badge-default" : "badge-secondary");

    valueStreet.textContent = address.street;
    valueCity.textContent = address.city;
    valueState.textContent = address.state + " （" + address.stateCode + "）";
    valueZip.textContent = address.zipCode;
    valueFullAddress.textContent = address.fullAddress;

    identityGrid.innerHTML = "";
    if (savedIdentity) {
      identitySection.classList.remove("hidden");
      IDENTITY_FIELD_KEYS.forEach(function (key) {
        const div = document.createElement("div");
        div.className = "identity-item";
        var displayVal = formatIdentityField(key, savedIdentity);
        const copyBtn = "<button type=\"button\" class=\"btn-copy btn-copy-identity\" data-copy-id=\"" + key + "\" aria-label=\"复制" + IDENTITY_LABELS[key] + "\"><span class=\"icon-copy\"></span></button>";
        div.innerHTML =
          "<div class=\"field-head\"><span class=\"field-label\">" + IDENTITY_LABELS[key] + "</span>" + copyBtn + "</div>" +
          "<p class=\"field-value\">" + escapeHtml(displayVal) + "</p>";
        identityGrid.appendChild(div);
      });
      resultContent.querySelectorAll(".btn-copy-identity").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-copy-id");
          if (savedIdentity && key) handleCopyIdentity(key, btn);
        });
      });
    } else {
      identitySection.classList.add("hidden");
    }

    if (address.isReal && realAddressTip && googleMapsLink) {
      realAddressTip.classList.remove("hidden");
      googleMapsLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address.fullAddress);
    } else if (realAddressTip) {
      realAddressTip.classList.add("hidden");
    }

    document.querySelectorAll(".btn-copy").forEach(function (btn) {
      btn.classList.remove("copied");
      var icon = btn.querySelector(".icon-copy");
      if (icon) icon.setAttribute("aria-label", "复制");
    });
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function setGenerating(loading) {
    btnGenerate.disabled = loading;
    btnGenerate.textContent = loading ? "生成中…" : "生成地址";
    if (loadingOverlay) {
      if (loading) {
        loadingOverlay.classList.remove("hidden");
      } else {
        loadingOverlay.classList.add("hidden");
      }
    }
  }

  async function handleGenerate() {
    var stateCode = stateSelect.value === "any" ? undefined : stateSelect.value;
    var taxFree = taxFreeOnly.checked;
    setGenerating(true);
    var address = null;
    var identity = null;
    try {
      if (currentMode === "virtual") {
        var virtualResult = await fetchVirtualFromApi(stateCode, taxFree);
        if (virtualResult) {
          address = virtualResult.address;
          identity = virtualResult.identity;
        } else {
          address = generateVirtualAddress(stateCode, taxFree);
          identity = generateIdentityFallback();
        }
      } else {
        address = await fetchRealFromApi(stateCode, taxFree);
        if (!address) {
          address = generateRealAddress(stateCode, taxFree);
        }
        identity = savedIdentity || null;
      }
      showResult(address, identity);
    } catch (e) {
      console.warn("Generate error", e);
      if (currentMode === "virtual") {
        address = generateVirtualAddress(stateCode, taxFree);
        identity = generateIdentityFallback();
      } else {
        address = generateRealAddress(stateCode, taxFree);
        identity = savedIdentity || null;
      }
      showResult(address, identity);
    } finally {
      setGenerating(false);
    }
  }

  async function copyToClipboard(text, button) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      button.classList.add("copied");
      var icon = button.querySelector(".icon-copy");
      if (icon) icon.setAttribute("aria-label", "已复制");
      setTimeout(function () {
        button.classList.remove("copied");
        if (icon) icon.setAttribute("aria-label", "复制");
      }, 2000);
    } catch (e) {
      console.warn("Copy failed", e);
    }
  }

  async function handleCopy(field, button) {
    if (!currentAddress) return;
    var text = "";
    if (field === "street") text = currentAddress.street;
    else if (field === "city") text = currentAddress.city;
    else if (field === "state") text = currentAddress.state;
    else if (field === "zipCode") text = currentAddress.zipCode;
    else if (field === "fullAddress") text = currentAddress.fullAddress;
    await copyToClipboard(text, button);
  }

  async function handleCopyIdentity(key, button) {
    var identityToUse = savedIdentity;
    if (!identityToUse) return;
    var text = formatIdentityField(key, identityToUse);
    if (!text) return;
    await copyToClipboard(text, button);
  }

  function bindUi() {
    loadFromStorage(function () {
      updateTheme(currentMode);
      document.querySelectorAll(".tab").forEach(function (tab) {
        if (tab.getAttribute("data-mode") === currentMode) {
          tab.classList.add("active");
          tab.setAttribute("aria-selected", "true");
        } else {
          tab.classList.remove("active");
          tab.setAttribute("aria-selected", "false");
        }
      });
      renderCurrentResult();
    });
    fillStateSelect();
    taxFreeOnly.addEventListener("change", function () {
      fillStateSelect();
    });

    document.querySelectorAll(".tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        document.querySelectorAll(".tab").forEach(function (t) {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        currentMode = tab.getAttribute("data-mode");
        updateTheme(currentMode);
        saveToStorage();
        renderCurrentResult();
      });
    });

    btnGenerate.addEventListener("click", handleGenerate);

    document.querySelectorAll(".btn-copy").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-copy");
        if (key) handleCopy(key, btn);
      });
    });
  }

  bindUi();
})();
