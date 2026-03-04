/**
 * 美国地址生成器 - Chrome 插件弹窗逻辑
 * 与网站主体功能一致：虚拟/真实地址、州选择、免税州、虚拟身份、复制
 */
(function () {
  "use strict";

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
    return { fullName: fullName, phone: phone, email: email, dateOfBirth: dateOfBirth };
  }

  const IDENTITY_LABELS = { fullName: "姓名", phone: "电话", email: "邮箱", dateOfBirth: "出生日期" };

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

  let currentMode = "virtual";
  let currentAddress = null;
  let currentIdentity = null;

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

  function showResult(address, identity) {
    currentAddress = address;
    currentIdentity = identity;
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
    if (identity) {
      identitySection.classList.remove("hidden");
      ["fullName", "phone", "email", "dateOfBirth"].forEach(function (key) {
        const div = document.createElement("div");
        div.className = "identity-item";
        const copyBtn = "<button type=\"button\" class=\"btn-copy btn-copy-identity\" data-copy-id=\"" + key + "\" aria-label=\"复制" + IDENTITY_LABELS[key] + "\"><span class=\"icon-copy\"></span></button>";
        div.innerHTML =
          "<div class=\"field-head\"><span class=\"field-label\">" + IDENTITY_LABELS[key] + "</span>" + copyBtn + "</div>" +
          "<p class=\"field-value\">" + escapeHtml(identity[key]) + "</p>";
        identityGrid.appendChild(div);
      });
      resultContent.querySelectorAll(".btn-copy-identity").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-copy-id");
          if (currentIdentity && key) handleCopyIdentity(key, btn);
        });
      });
    } else {
      identitySection.classList.add("hidden");
    }

    document.querySelectorAll(".btn-copy").forEach(function (btn) {
      btn.classList.remove("copied");
      btn.querySelector(".icon-copy").setAttribute("aria-label", "复制");
    });
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function handleGenerate() {
    const stateCode = stateSelect.value === "any" ? undefined : stateSelect.value;
    const taxFree = taxFreeOnly.checked;
    const address = currentMode === "real"
      ? generateRealAddress(stateCode, taxFree)
      : generateVirtualAddress(stateCode, taxFree);
    const identity = currentMode === "virtual" ? generateIdentityFallback() : null;
    showResult(address, identity);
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
    if (!currentIdentity || !currentIdentity[key]) return;
    await copyToClipboard(currentIdentity[key], button);
  }

  function bindUi() {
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
