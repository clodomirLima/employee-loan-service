const Condition = require('../models/conditionTB');
const Database = require("../database/conectDB");
const {
  validateRequiredParams,
  validateRequestedAmount,
  validateCPF,
  validateState,
} = require('../utils/validations/validations');

const REGIONS = {
  SOUTH: ['PR', 'SC', 'RS'],
  SOUTHEAST: ['SP', 'RJ', 'MG', 'ES'],
  NORTHEAST: ['BA', 'SE', 'AL', 'PE', 'PB', 'RN', 'CE', 'PI', 'MA'],
};

class LoanService {
  async calculateLoan(requestedAmount, cpf, state) {
    try {
      let result;

      result = validateRequiredParams(requestedAmount, cpf, state);
      if (!result.valid) throw new Error(result.message);

      result = validateRequestedAmount(requestedAmount);
      if (!result.valid) throw new Error(result.message);

      result = validateCPF(cpf);
      if (!result.valid) throw new Error(result.message);

      result = validateState(state);
      if (!result.valid) throw new Error(result.message);

      let monthlyRate = 0;
      let contractFee = 0;
      let region = 'OTHER';

      if (REGIONS.SOUTH.includes(state)) {
        region = 'SOUTH';
        monthlyRate = 0.07;
      } else if (REGIONS.SOUTHEAST.includes(state)) {
        region = 'SOUTHEAST';
        monthlyRate = 0.06;
      } else if (REGIONS.NORTHEAST.includes(state)) {
        region = 'NORTHEAST';
        monthlyRate = 0.04;
        contractFee = 18;
      } else {
        monthlyRate = 0.05;
        contractFee = 20;
      }

      const simulations = [];

      for (let installments = 1; installments <= 12; installments++) {
        const totalAmount =
          requestedAmount * Math.pow(1 + monthlyRate, installments) +
          contractFee;

        simulations.push({
          installments,
          installmentValue: Number((totalAmount / installments).toFixed(2)),
          totalAmount: Number(totalAmount.toFixed(2)),
        });
      }

      return {
        requestedAmount,
        cpf,
        state,
        region,
        simulations,
      };
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async saveCondition({ requestedAmount, cpf, state }) {
    const db = new Database();
    db.init();
    try {
      let result;

      result = validateRequiredParams(requestedAmount, cpf, state);
      if (!result.valid) throw new Error(result.message);

      result = validateRequestedAmount(requestedAmount);
      if (!result.valid) throw new Error(result.message);

      result = validateCPF(cpf);
      if (!result.valid) throw new Error(result.message);

      result = validateState(state);
      if (!result.valid) throw new Error(result.message);

      console.log('Requested amount:', requestedAmount);

      const condition = await Condition.create({
        valor_solicitado: requestedAmount,
        cpf,
        uf: state,
      });

      return condition;
    } catch (error) {
      throw new Error(error.message);
    } finally {
      db.close();
    }
  }
}

module.exports = LoanService;
