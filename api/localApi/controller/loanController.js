const LoanService = require("../service/loanService");

class LoanController {
  async saveCondition({ requestedAmount, cpf, state }) {
    const loanService = new LoanService();

    const result = await loanService.saveCondition({ requestedAmount, cpf, state });
    return result;
  }

  async calculateLoan(requestedAmount, cpf, state) {
    const loanService = new LoanService();

    const result = await loanService.calculateLoan(requestedAmount, cpf, state);
    return result;
  }
}

module.exports = LoanController;
