/*
File: assets/js/contact-form.js
Purpose: Validates the contact form, persists inputs, and handles enquiry prefill.
Targets: #contactForm, #contactFormWrapper, #contactSuccess, #submitBtn, .enquire-btn, #contactProgram
*/

function initContactForm() {
  var fieldIds = [
    "contactName",
    "contactPhone",
    "contactEmail",
    "contactAge",
    "contactProgram",
    "contactMessage"
  ];

  fieldIds.forEach(function (fieldId) {
    var field = document.getElementById(fieldId);
    if (!field) {
      return;
    }

    var storedValue = localStorage.getItem("bpss_form_" + fieldId);
    if (storedValue !== null) {
      field.value = storedValue;
    }

    field.addEventListener("input", function () {
      localStorage.setItem("bpss_form_" + fieldId, field.value);
    });
  });

  function clearFormPersistence() {
    fieldIds.forEach(function (fieldId) {
      localStorage.removeItem("bpss_form_" + fieldId);
    });
  }

  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var isValid = true;
      var fields = form.querySelectorAll(".form-control, .form-select");

      fields.forEach(function (field) {
        field.classList.remove("is-valid");
        field.classList.remove("is-invalid");
      });

      var nameField = document.getElementById("contactName");
      if (nameField) {
        if (nameField.value.trim().length < 2) {
          nameField.classList.add("is-invalid");
          isValid = false;
        } else {
          nameField.classList.add("is-valid");
        }
      }

      var phoneField = document.getElementById("contactPhone");
      var phonePattern = /^[0-9+\s-]{10,15}$/;
      if (phoneField) {
        if (!phonePattern.test(phoneField.value.trim())) {
          phoneField.classList.add("is-invalid");
          isValid = false;
        } else {
          phoneField.classList.add("is-valid");
        }
      }

      var emailField = document.getElementById("contactEmail");
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailField) {
        if (!emailPattern.test(emailField.value.trim())) {
          emailField.classList.add("is-invalid");
          isValid = false;
        } else {
          emailField.classList.add("is-valid");
        }
      }

      if (isValid) {
        var formWrapper = document.getElementById("contactFormWrapper");
        var successState = document.getElementById("contactSuccess");

        if (formWrapper) {
          formWrapper.classList.add("d-none");
        }

        if (successState) {
          successState.classList.remove("d-none");
          successState.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        clearFormPersistence();

        var submitButton = document.getElementById("submitBtn");
        if (submitButton) {
          submitButton.disabled = true;
        }
      } else {
        var firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) {
          firstInvalid.focus();
        }
      }
    });
  }

  var enquireButtons = document.querySelectorAll(".enquire-btn");
  enquireButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var programValue = button.getAttribute("data-program");
      var programSelect = document.getElementById("contactProgram");
      if (programSelect && programValue) {
        programSelect.value = programValue;
      }
    });
  });
}

window.initContactForm = initContactForm;
