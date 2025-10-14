const { sql, getConnection } = require("../config/DB");

const clienteModel = {
    //------------------------------
    // BUSCAR TODOS OS CLIENTES
    //------------------------------
    buscarTodos: async () => {
        try {
            const pool = await getConnection(); // Conecta com o DB
            const sqlQuery = 'SELECT * FROM Cliente'; 
            const result = await pool.request().query(sqlQuery);
            return result.recordset;
        } catch (error) {
            console.error('Erro ao buscar clientes:', error);
            throw error; // controller trata o erro
        }
    },

    //------------------------------
    // INSERIR CLIENTE
    //------------------------------
    inserirCliente: async (nomeCliente, cpfCliente) => {
        try {
            const pool = await getConnection();

            const querySQL = `
                INSERT INTO Cliente (nomeCliente, cpfCliente)
                VALUES (@nomeCliente, @cpfCliente)
            `;

            await pool.request()
                .input("nomeCliente", sql.VarChar(100), nomeCliente)
                .input("cpfCliente", sql.Char(14), cpfCliente)
                .query(querySQL);

        } catch (error) {
            console.error("Erro ao inserir cliente:", error);
            throw error; // controller trata o erro
        }
    }
};

module.exports = { clienteModel };

