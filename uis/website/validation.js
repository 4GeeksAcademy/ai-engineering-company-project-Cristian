const form = document.getElementById("application-form");
const statusMessage = document.getElementById("form-status");
const maxFileSize = 5000000;
const pdfSignature = [0x25, 0x50, 0x44, 0x46, 0x2d];
const requiredFields = Array.from(form.querySelectorAll("[required]"));
const formFields = Array.from(form.querySelectorAll("input, select, textarea"));
const submitButton = form.querySelector("button[type='submit']");

function clearStatus() {
  statusMessage.textContent = "";
  statusMessage.className = "hidden rounded-sm border px-4 py-3 text-sm font-medium";
}

function setStatus(message, kind) {
  statusMessage.textContent = message;
  statusMessage.className = kind === "success"
    ? "rounded-sm border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900"
    : "rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-900";
}

function setFieldError(field, message) {
  const error = document.getElementById(`${field.id}-error`);
  error.textContent = message;
  error.classList.remove("hidden");
  field.setAttribute("aria-invalid", "true");
}

function clearFieldError(field) {
  const error = document.getElementById(`${field.id}-error`);
  if (error) {
    error.textContent = "";
    error.classList.add("hidden");
  }
  field.removeAttribute("aria-invalid");
}

function validateField(field) {
  clearFieldError(field);
  if (field.type === "checkbox" && field.required) {
    if (!field.checked) {
      setFieldError(field, "Debes aceptar la política de privacidad para continuar.");
      return false;
    }
    return true;
  }

  if (field.required && !field.value.trim()) {
    setFieldError(field, "Este campo es obligatorio.");
    return false;
  }

  if (field.type === "email" && field.value && field.validity.typeMismatch) {
    setFieldError(field, "Introduce un correo electrónico válido.");
    return false;
  }

  if (field.type === "number" && field.value && field.validity.rangeUnderflow) {
    setFieldError(field, "El valor no puede ser negativo.");
    return false;
  }

  return true;
}

async function validateCv(field) {
  clearFieldError(field);
  const file = field.files[0];
  if (!file) {
    setFieldError(field, "Adjunta tu currículum en PDF.");
    return false;
  }

  const hasPdfExtension = file.name.toLowerCase().endsWith(".pdf");
  const hasPdfMimeType = !file.type || file.type === "application/pdf";
  if (!hasPdfExtension || !hasPdfMimeType) {
    setFieldError(field, "El archivo debe ser un PDF.");
    return false;
  }

  if (file.size > maxFileSize) {
    setFieldError(field, "El archivo no puede superar los 5.000.000 bytes (5 MB).");
    return false;
  }

  let header;
  try {
    header = new Uint8Array(await file.slice(0, pdfSignature.length).arrayBuffer());
  } catch {
    setFieldError(field, "No se pudo leer el archivo. Selecciona de nuevo un PDF válido.");
    return false;
  }

  if (field.files[0] !== file) {
    setFieldError(field, "El archivo cambió durante la validación. Selecciónalo de nuevo.");
    return false;
  }

  const hasPdfSignature = pdfSignature.every((byte, index) => header[index] === byte);
  if (!hasPdfSignature) {
    setFieldError(field, "El archivo no contiene una firma PDF válida.");
    return false;
  }

  return true;
}

function validateControl(field) {
  if (field.type === "file") {
    void validateCv(field);
    return;
  }
  validateField(field);
}

for (const field of formFields) {
  field.addEventListener("blur", () => validateControl(field));
  field.addEventListener("input", () => {
    validateControl(field);
    clearStatus();
  });
  field.addEventListener("change", () => {
    validateControl(field);
    clearStatus();
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearStatus();
  submitButton.disabled = true;

  const invalidFields = [];
  for (const field of requiredFields) {
    const valid = field.type === "file" ? await validateCv(field) : validateField(field);
    if (!valid) {
      invalidFields.push(field);
    }
  }

  const optionalFields = Array.from(form.querySelectorAll("input[type='number']"))
    .filter((field) => field.value && !validateField(field));

  if (invalidFields.length || optionalFields.length) {
    setStatus("Revisa los campos indicados antes de continuar.", "error");
    (invalidFields[0] || optionalFields[0]).focus();
    submitButton.disabled = false;
    return;
  }

  setStatus("Validación completada. Esta demostración no envía ni almacena tus datos.", "success");
  submitButton.disabled = false;
});

form.addEventListener("reset", () => {
  window.setTimeout(() => {
    requiredFields.forEach(clearFieldError);
    form.querySelectorAll("[aria-invalid='true']").forEach(clearFieldError);
    clearStatus();
  }, 0);
});