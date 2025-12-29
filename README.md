# Employee Loan Service

Node.js service to manage employee loans, calculate installments, and save loan conditions. Built with **Express**, **Sequelize**, and **MySQL**.

---

## Table of Contents

- [Installation](#installation)  
- [Configuration](#configuration)  
- [Running the Application](#running-the-application)  
- [API Endpoints](#api-endpoints)  
  - [POST /loan-calculation](#post-loan-calculation)  
  - [POST /condition](#post-condition)  
- [Validation Rules](#validation-rules)  
- [Database](#database)  

---

## Installation

Clone the repository:

```bash
git clone https://github.com/clodomirLima/desafio-funcionario.git
cd employee-loan-service


Install dependencies:

npm install

Configuration

Create a .env file in the project root with the database configuration:

DB_NAME=desafio
DB_USER=root
DB_PASSWORD=
DB_HOST=localhost
DB_PORT=3306

Running the Application

Start the server:

npm start


The server will run on port 3000 by default. You can change the port using:

PORT=4000 npm start

API Endpoints
POST /loan-calculation

Description: Calculates loan simulations based on requested amount, CPF, and state (UF).

Request Body:

{
  "requestedAmount": 1500,
  "cpf": "06602979140",
  "state": "SC"
}


Response (200 OK):

{
  "requestedAmount": 1500,
  "cpf": "06602979140",
  "state": "SC",
  "region": "SOUTH",
  "simulations": [
    { "installments": 1, "installmentValue": 1605.00, "totalAmount": 1605.00 },
    { "installments": 2, "installmentValue": 810.00, "totalAmount": 1620.00 },
    ...
  ]
}


Errors:

400 Bad Request if any required parameter is missing or invalid.

POST /condition

Description: Saves a loan condition in the database.

Request Body:

{
  "requestedAmount": 1500,
  "cpf": "06602979140",
  "state": "SC"
}


Response (201 Created):

{
  "id": 1,
  "valor_solicitado": 1500,
  "cpf": "06602979140",
  "uf": "SC",
  "data_criacao": "2025-12-29T10:15:00.000Z"
}


Errors:

400 Bad Request if required parameters are missing.

500 Internal Server Error if saving fails.

Validation Rules

requestedAmount: must be between R$50.00 and R$20,000.00

CPF: must be valid (11 digits, not repeated numbers, correct check digits)

state: must be a valid Brazilian state (UF)

Database

MySQL database desafio

Table: condicao_escolhida

Columns:

Column	Type	Notes
id	INT AUTO_INCREMENT	Primary key
valor_solicitado	DECIMAL(10,2)	Requested loan value
cpf	VARCHAR(14)	CPF
uf	CHAR(2)	Brazilian state
data_criacao	DATETIME	Creation timestamp

Example Insert:

INSERT INTO condicao_escolhida (valor_solicitado, cpf, uf, data_criacao)
VALUES (1500, '06602979140', 'SC', NOW());