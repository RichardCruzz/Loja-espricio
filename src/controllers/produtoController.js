const { produtoModel } = require("../models/produtoModel");

const produtoController = {
    //----------------------
    // LISTAR TODOS OS PRODUTOS
    // GET /produtos
    //----------------------
    listarProdutos: async (req, res) => {
        try {
            const produtos = await produtoModel.buscarTodos(); 
            res.status(200).json(produtos);
        } catch (error) {
            console.error("Erro ao listar produtos:", error);
            res.status(500).json({ message: "Erro ao buscar produtos" });
        }
    },

    //----------------------
    // CRIAR UM PRODUTO NOVO
    // POST /produtos

/*{"nomeProduto": "valor",
"precoProduto: "}*/ 

    //----------------------
    criarProduto: async (req, res) => {
        try {
            const { nomeProduto, precoProduto } = req.body;

            if (nomeProduto == undefined || precoProduto == undefined || isNaN(precoProduto)) {
                return res.status(400).json({ message: "Nome e preço do produto são obrigatórios." });
            }

            await produtoModel.inserirProduto();


            res.status(201).json({message: "Cadastro feito com sucesso!",
                produto: novoProduto
            });

        } catch (error) {
            console.error("Erro, produto não cadastrado:", error);
            res.status(500).json({ message: "Erro ao cadastrar produto." });
        }
    }
};

module.exports = { produtoController };
