/*
 * TCS website: send the Quote, Contact and Careers forms to the Google Apps
 * Script web app (see Code.gs and README.md).
 *
 * Add to the three form pages, after main.js:
 *   <script src="/tcsiowa-redesign/assets/js/forms.js" defer></script>
 * (Use /assets/js/forms.js once the site lives at tcsiowa.com.)
 */
(function () {
  "use strict";

  // Paste the web app URL from Deploy > Manage deployments here.
  // TEST deployment (luisgarmir98@gmail.com). Replace with the TCS account's URL at launch.
  var ENDPOINT = "https://script.google.com/macros/s/AKfycbyZKdfABi7CssxAzop_yaRLYhDkN7HiHkkRepsx_hFATrqDRTf28AwTsP2Kh9mIyLuX/exec";

  var MAX_FILES = 5;
  var MAX_TOTAL_MB = 15; // keep in step with CONFIG.MAX_TOTAL_MB in Code.gs

  // Which form is which, from the success message each form already points at.
  var TYPE_BY_SUCCESS = {
    quoteFormSuccess: "quote",
    contactFormSuccess: "contact",
    careersFormSuccess: "careers"
  };

  var FALLBACK = {
    quote: "call 712.476.5315 or email sales@tcsiowa.com",
    contact: "call 712.476.5315 or email info@tcsiowa.com",
    careers: "email hr@tcsiowa.com"
  };

  var MESSAGES = {
    files_too_large: "Your files are over " + MAX_TOTAL_MB + " MB in total.",
    too_many_files: "Please attach no more than " + MAX_FILES + " files.",
    file_type: "One of the files is a type we can't accept. Please use PDF, STEP, DWG, DXF, IGES, images, Office files or ZIP.",
    bad_email: "Please check your email address.",
    rate_limited: "We've received several messages from this address in the last hour."
  };

  var loadedAt = Date.now();

  document.querySelectorAll("form[data-static-form]").forEach(function (form) {
    var type = form.getAttribute("data-form-type") ||
      TYPE_BY_SUCCESS[form.getAttribute("data-success-target")];
    if (!type) return;
    form.setAttribute("data-form-type", type);

    // Honeypot: invisible to people, often filled in by bots.
    var trap = document.createElement("div");
    trap.setAttribute("aria-hidden", "true");
    trap.style.cssText = "position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden";
    trap.innerHTML = '<label>Leave this empty<input type="text" name="website_url" tabindex="-1" autocomplete="off"></label>';
    form.appendChild(trap);

    // Error line under the submit button, read out by screen readers.
    var status = document.createElement("p");
    status.className = "form-status";
    status.setAttribute("role", "alert");
    status.style.cssText = "grid-column:1/-1;color:#b42318;margin:0;min-height:1.2em";
    form.appendChild(status);
  });

  // Capture phase, so this runs before (and instead of) the old preview
  // handler in main.js that only showed the thank-you message.
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form.matches || !form.matches("form[data-form-type]")) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    send(form);
  }, true);

  function send(form) {
    var type = form.getAttribute("data-form-type");
    var button = form.querySelector('[type="submit"]');
    var status = form.querySelector(".form-status");
    var label = button ? button.textContent : "";

    function fail(msg) {
      status.textContent = (msg ? msg + " " : "Sorry, your message didn't go through. ") +
        "You can also " + FALLBACK[type] + ".";
      if (button) { button.disabled = false; button.textContent = label; }
    }

    if (ENDPOINT.indexOf("https://script.google.com/") !== 0) {
      fail("The form isn't connected yet.");
      return;
    }

    status.textContent = "";
    if (button) { button.disabled = true; button.textContent = "Sending…"; }

    var fields = {};
    var fileInputs = [];
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.disabled) return;
      if (el.type === "file") { fileInputs.push(el); return; }
      if ((el.type === "checkbox" || el.type === "radio") && !el.checked) return;
      if (el.tagName === "BUTTON") return;
      fields[el.name] = el.value;
    });

    var files = [];
    fileInputs.forEach(function (input) {
      Array.prototype.forEach.call(input.files || [], function (f) { files.push(f); });
    });

    var total = files.reduce(function (n, f) { return n + f.size; }, 0);
    if (files.length > MAX_FILES) return fail(MESSAGES.too_many_files);
    if (total > MAX_TOTAL_MB * 1024 * 1024) {
      return fail(MESSAGES.files_too_large + " Send the form without them and email the files,");
    }

    Promise.all(files.map(readFile)).then(function (encoded) {
      var payload = {
        formType: type,
        fields: fields,
        files: encoded,
        website_url: fields.website_url || "",
        elapsedMs: Date.now() - loadedAt,
        page: location.pathname
      };
      delete payload.fields.website_url;

      // text/plain keeps this a "simple" request, so the browser sends it
      // straight to Apps Script without a CORS preflight.
      return fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        redirect: "follow"
      });
    }).then(function (res) {
      return res.json();
    }).then(function (result) {
      if (result && result.ok) {
        showSuccess(form);
      } else {
        fail(MESSAGES[result && result.error] || null);
      }
    }).catch(function () {
      fail(null);
    });
  }

  function readFile(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var s = String(reader.result);
        resolve({ name: file.name, type: file.type, data: s.slice(s.indexOf(",") + 1) });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function showSuccess(form) {
    var success = document.getElementById(form.getAttribute("data-success-target"));
    form.style.display = "none";
    if (success) {
      success.classList.add("is-visible");
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
})();
