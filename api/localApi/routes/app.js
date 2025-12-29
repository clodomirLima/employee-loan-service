const express = require("express");
const app = express();
const LoanController = require("../controller/loanController");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/loan-calculation', async (req, res) => {
  const { requestedAmount, cpf, state } = req.body;
  const loanController = new LoanController();

  try {
    const result = await loanController.calculateLoan(requestedAmount, cpf, state);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

app.post("/condition", async (req, res) => {
  const { requestedAmount, cpf, state } = req.body;

  if (!requestedAmount || !cpf || !state) {
    return res.status(400).json({ error: "Required parameters not provided" });
  }

  const loanController = new LoanController();

  try {
    const result = await loanController.saveCondition({ requestedAmount, cpf, state });
    return res.status(201).json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

module.exports = app;
