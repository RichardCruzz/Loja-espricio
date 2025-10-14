## API Reference

### Produto

#### GET /produtos
- **Descrição**: Obtém uma lista de produtos
- **Response**: Array de produtos

#### POST /produtos
- **Descrição**: Cria um novo produto
- **Body**: 
---
{
*nomeProduto*: "produtoExemplo",
"precoProduto": 0.00
}
---
- **Response**:
---
{
    "message": "Produto cadastrado com sucesso!"
}
---

### clientes 
## API

### clientes

### GET /clientes
-**Descrição**: lista de clientes
-**Responde**: Array

#### POST /clientes
-**Descrição**: Novo cliente
---

{
    "nomeCliente": "clienteUm"
    "cpfCliente": "12345678901"
}
---

-**response**:
---
{
    "message": "cadastro do cliente concluído!"
}