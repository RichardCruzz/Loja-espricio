const {sql, getConnection} = require("../config/DB");

const produtoModel = {
    buscarTodos: async ()=>{
        try {
            
            const pool = await getConnection(); //cria conexao com o DB

            let sql = 'SELECT * FROM Produtos';

            const result = await pool.request().query(sql);

            return result.recordset;

        } catch (error) {
            console.error('Erro ao buscar produtos:', error);
            throw error; // passa o erro para o controller tratar
        }
    }
}

module.exports = {produtoModel}