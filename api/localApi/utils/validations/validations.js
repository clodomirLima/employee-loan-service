/**
 * Validates if required fields are provided
 */
function validateRequiredParams(requestedAmount, cpf, state) {
  if (requestedAmount == null || !cpf || !state) {
    return {
      valid: false,
      message: 'Required parameters not provided',
    };
  }

  return { valid: true };
}

/**
 * Validates the requested amount range
 */
function validateRequestedAmount(amount) {
  if (amount < 50 || amount > 20000) {
    return {
      valid: false,
      message: 'Requested amount must be between R$ 50.00 and R$ 20,000.00',
    };
  }

  return { valid: true };
}

/**
 * Simple CPF validation (structure)
 */
function validateCPF(cpf) {
  if (!cpf) return { valid: false, message: 'CPF is required' };

  const cleanCPF = cpf.replace(/\D/g, '');
  if (!/^\d{11}$/.test(cleanCPF)) {
    return { valid: false, message: 'Invalid CPF' };
  }

  // Block repeated CPFs (11111111111, 22222222222, etc)
  if (/^(\d)\1+$/.test(cleanCPF)) {
    return { valid: false, message: 'Invalid CPF' };
  }

  // First check digit calculation
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
  }
  let digit1 = 11 - (sum % 11);
  if (digit1 >= 10) digit1 = 0;

  // Second check digit calculation
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
  }
  let digit2 = 11 - (sum % 11);
  if (digit2 >= 10) digit2 = 0;

  if (digit1 !== parseInt(cleanCPF.charAt(9)) || digit2 !== parseInt(cleanCPF.charAt(10))) {
    return { valid: false, message: 'Invalid CPF' };
  }

  return { valid: true };
}

/**
 * Validates Brazilian state (UF)
 */
function validateState(state) {
  const validStates = [
    'AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG',
    'PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'
  ];

  if (!state || !validStates.includes(state.toUpperCase())) {
    return { valid: false, message: 'Invalid state' };
  }

  return { valid: true };
}

module.exports = {
  validateRequiredParams,
  validateRequestedAmount,
  validateCPF,
  validateState,
};
