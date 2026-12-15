// Validación de formulario de aplicación de TrackFlow

const form = document.getElementById('application-form');
const inputs = form.querySelectorAll('input, textarea, select');
const successMessage = document.getElementById('form-success');

// Objeto con reglas de validación para cada campo
const validationRules = {
  contact_name: {
    type: 'text',
    required: true,
    minLength: 2,
    errorMessages: {
      required: 'El nombre es obligatorio.',
      minLength: 'El nombre debe tener al menos 2 caracteres.'
    }
  },
  email: {
    type: 'email',
    required: true,
    errorMessages: {
      required: 'El correo es obligatorio.',
      invalid: 'Ingresa un correo válido, por ejemplo nombre@dominio.com.'
    }
  },
  phone: {
    type: 'phone',
    required: true,
    minLength: 10,
    errorMessages: {
      required: 'El teléfono es obligatorio.',
      invalid: 'El teléfono solo puede contener números, espacios, +, -, y paréntesis.',
      minLength: 'El teléfono debe tener al menos 10 caracteres.'
    }
  },
  company_name: {
    type: 'text',
    required: true,
    minLength: 2,
    errorMessages: {
      required: 'El nombre de la empresa es obligatorio.',
      minLength: 'El nombre debe tener al menos 2 caracteres.'
    }
  },
  country: {
    type: 'select',
    required: true,
    errorMessages: {
      required: 'Debes seleccionar un país.'
    }
  },
  ecommerce_sector: {
    type: 'select',
    required: true,
    errorMessages: {
      required: 'Debes seleccionar un sector de e-commerce.'
    }
  },
  estimated_volume: {
    type: 'number',
    required: false,
    min: 1,
    max: 100000,
    errorMessages: {
      min: 'El volumen debe ser al menos 1.',
      max: 'El volumen no puede exceder 100,000.'
    }
  },
  needs_description: {
    type: 'textarea',
    required: false,
    maxLength: 1000,
    errorMessages: {
      maxLength: 'La descripción no puede exceder 1,000 caracteres.'
    }
  },
  accept_terms: {
    type: 'checkbox',
    required: true,
    errorMessages: {
      required: 'Debes aceptar los Términos y Condiciones.'
    }
  }
};

// Función: validar email
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Función: validar teléfono
function validatePhone(phone) {
  const phoneRegex = /^[0-9\s+\-()]+$/;
  return phoneRegex.test(phone) && phone.length >= 10;
}

// Función: validar un campo individual
function validateField(fieldName) {
  const field = document.getElementById(fieldName);
  const rule = validationRules[fieldName];
  const errorElement = document.getElementById(`error-${fieldName}`);
  let isValid = true;
  let errorMessage = '';

  if (!rule) return true;

  // Obtener el valor del campo
  let value = field.value.trim();

  // Validación de requerido
  if (rule.required) {
    if (field.type === 'checkbox') {
      if (!field.checked) {
        isValid = false;
        errorMessage = rule.errorMessages.required;
      }
    } else {
      if (value === '') {
        isValid = false;
        errorMessage = rule.errorMessages.required;
      }
    }
  }

  // Si el campo es requerido pero está vacío, mostrar error y retornar
  if (!isValid) {
    showError(field, errorElement, errorMessage);
    return false;
  }

  // Si el campo no es requerido y está vacío, es válido
  if (!rule.required && value === '') {
    clearError(field, errorElement);
    return true;
  }

  // Validaciones específicas según el tipo
  switch (rule.type) {
    case 'email':
      if (value && !validateEmail(value)) {
        isValid = false;
        errorMessage = rule.errorMessages.invalid;
      }
      break;

    case 'phone':
      if (value && !validatePhone(value)) {
        isValid = false;
        errorMessage = rule.errorMessages.invalid;
      } else if (value && value.length < (rule.minLength || 0)) {
        isValid = false;
        errorMessage = rule.errorMessages.minLength;
      }
      break;

    case 'text':
      if (value && value.length < (rule.minLength || 0)) {
        isValid = false;
        errorMessage = rule.errorMessages.minLength;
      }
      break;

    case 'number':
      if (value) {
        const num = parseInt(value, 10);
        if (rule.min !== undefined && num < rule.min) {
          isValid = false;
          errorMessage = rule.errorMessages.min;
        } else if (rule.max !== undefined && num > rule.max) {
          isValid = false;
          errorMessage = rule.errorMessages.max;
        }
      }
      break;

    case 'textarea':
      if (value && rule.maxLength && value.length > rule.maxLength) {
        isValid = false;
        errorMessage = rule.errorMessages.maxLength;
      }
      break;

    case 'select':
      if (value === '') {
        isValid = false;
        errorMessage = rule.errorMessages.required;
      }
      break;
  }

  // Mostrar o limpiar error
  if (!isValid) {
    showError(field, errorElement, errorMessage);
  } else {
    clearError(field, errorElement);
  }

  return isValid;
}

// Función: mostrar error
function showError(field, errorElement, message) {
  field.classList.add('border-red-500', 'bg-red-50');
  field.classList.remove('border-gray-300');
  field.setAttribute('aria-invalid', 'true');
  errorElement.textContent = message;
  errorElement.classList.remove('hidden');
}

// Función: limpiar error
function clearError(field, errorElement) {
  field.classList.remove('border-red-500', 'bg-red-50');
  field.classList.add('border-gray-300');
  field.setAttribute('aria-invalid', 'false');
  errorElement.textContent = '';
  errorElement.classList.add('hidden');
}

// Event Listeners: validación en blur (perder el foco)
inputs.forEach(input => {
  input.addEventListener('blur', () => {
    validateField(input.name);
  });
});

// Event Listeners: revalidación en input (mientras se escribe, solo si ya tiene error)
inputs.forEach(input => {
  input.addEventListener('input', () => {
    const errorElement = document.getElementById(`error-${input.name}`);
    // Solo revalidar si el campo ya tiene un error mostrado
    if (errorElement && !errorElement.classList.contains('hidden')) {
      validateField(input.name);
    }
  });
});

// Event Listener: limpiar el formulario (reset)
form.addEventListener('reset', () => {
  // Limpiar todos los errores
  inputs.forEach(input => {
    const errorElement = document.getElementById(`error-${input.name}`);
    clearError(input, errorElement);
  });
  // Ocultar mensaje de éxito
  successMessage.classList.add('hidden');
});

// Event Listener: envío del formulario
form.addEventListener('submit', (event) => {
  event.preventDefault();

  // Validar todos los campos
  const fieldsToValidate = Object.keys(validationRules);
  let allValid = true;
  let firstInvalidField = null;

  fieldsToValidate.forEach(fieldName => {
    const isValid = validateField(fieldName);
    if (!isValid && !firstInvalidField) {
      firstInvalidField = document.getElementById(fieldName);
    }
    if (!isValid) {
      allValid = false;
    }
  });

  // Si hay errores, llevar el foco al primer campo inválido
  if (!allValid) {
    if (firstInvalidField) {
      firstInvalidField.focus();
      firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  // Si todo es válido, mostrar mensaje de éxito y limpiar el formulario
  successMessage.classList.remove('hidden');
  form.reset();

  // Scroll al mensaje de éxito
  successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  // Ocultar el mensaje después de 5 segundos (opcional)
  setTimeout(() => {
    successMessage.classList.add('hidden');
  }, 5000);
});
