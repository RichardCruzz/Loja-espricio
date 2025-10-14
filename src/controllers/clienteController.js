const { clienteModel } = require("../models/clienteModel");

const clienteController = {
    //----------------------
    // LISTAR TODOS OS CLIENTES
    // GET /cliente
    //----------------------
    listarClientes: async (req, res) => {
        try {
            const clientes = await clienteModel.buscarTodos(); 
            res.status(200).json(clientes);
        } catch (error) {
            console.error("Erro ao listar clientes:", error);
            res.status(500).json({ message: "Erro ao buscar clientes." });
        }
    },

    //----------------------
    // CRIAR UM CLIENTE NOVO
    // POST /cliente
    //----------------------
    criarCliente: async (req, res) => {
        try {
            const { nomeCliente, cpfCliente } = req.body;

        
            if (nomeCliente || cpfCliente) {
                return res.status(400).json({ message: "Nome e CPF do cliente são obrigatórios." });
            }

            await clienteModel.inserirCliente(nomeCliente, cpfCliente);

            res.status(201).json({
                message: "Cadastro feito com sucesso!",
                cliente: { nomeCliente, cpfCliente }
            });

        } catch (error) {
            console.error("Erro, cliente não cadastrado:", error);
            res.status(500).json({ message: "Erro ao cadastrar cliente." });
        }
    }
};

module.exports = { clienteController };

