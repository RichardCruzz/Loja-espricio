const express = require("express");
const router = express.Router();
const { clienteController } = require("../controllers/clienteController");

// GET /cliente -> Lista todos os clientes
router.get("/cliente", clienteController.listarClientes);

// POST /cliente -> Criar um novo cliente
router.post("/cliente", clienteController.criarCliente);

module.exports = { clienteRoutes: router };