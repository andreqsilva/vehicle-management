# 🚗 Vehicle Manager API

API REST para gerenciamento de veículos, com autenticação, controle de acesso por papéis, integração com API externa de câmbio e boas práticas de arquitetura (Controller → Service → Repository).

---

## 📌 Funcionalidades

- CRUD de veículos
- Filtros por marca, ano, cor e faixa de preço
- Relatórios por marca
- Autenticação com JWT
- Controle de acesso (ADMIN)
- Conversão automática de moeda (BRL → USD)
- Tratamento de erros padronizado
- Testes automatizados

---

## 🏗️ Arquitetura

Controller → Service → Repository → Database (PostgreSQL)
↓
External APIs (câmbio)

## ⚙️ Tecnologias utilizadas

- Node.js
- Express
- Prisma ORM
- PostgreSQL
- JWT (autenticação)
- Jest (testes)
- Axios (requisições externas)

---

## 🚀 Como rodar o projeto

### 1. Clonar o repositório

```bash
git clone <repo-url>
cd car-manager
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar variáveis de ambiente

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/db"
JWT_SECRET="supersecret"
```

### 4. Rodar migrações
```bash
npx prisma migrate dev
```

### 5. Gerar Prisma Client
```bash
npx prisma generate
```

### 6. Rodar Aplicação
```bash
npm run dev
```

---

## 🔐 Autenticação (LOGIN)

### 📌 Endpoint

```
POST/login
```

### 📦 Body da requisição

```json
{
    "email": "admin@email.com"
    "senha": "123456"
}
```

### ✅ Resposta

```json
{
  "data": {
    "token": "SEU_TOKEN_AQUI"
  }
}
```

### 🔑 Como usar o token

Após fazer login, você deve enviar o token no header:

```
Authorization: Bearer SEU_TOKEN_AQUI
```

### 📌 Exemplo com curl

```bash
curl -X GET http://localhost:3000/veiculos \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

---

## 🚗 Endpoints

- `GET /veiculos` - Listar veículos (filtros: marca, ano, cor, valorMaximo e valorMinimo)
- `POST /veiculos` - Criar veículo (ADMIN)
- `PUT /veiculos/:id` - Atualizar os dados de um veículo (ADMIN)
- `PATCH /veiculos/:id` - Atualizar parcialmente os dados de um veículo (ADMIN)
- `DELETE /veiculos/:id` - Deletar veículo (ADMIN)
- `GET /veiculos/relatorios/por-marca` - Relatório por marca
- `POST /usuarios` - Criar usuário (ADMIN)
- `POST /login` - Login e obtenção de token

## 🧪 Testes

### Rodar testes
```bash
npm test
```

### Cobertura de testes
```bash
npm test -- --coverage
```

--- 

## 🧠 Boas práticas aplicadas

* Separação de responsabilidades (Controller/Service/Repository)
* Validação de dados
* Tratamento de erros centralizado
* Uso de variáveis de ambiente
* Integração com API externa com fallback
* Controle de acesso com JWT
* Testes automatizados

---

## 📌 Observações

* Apenas usuários com role ADMIN podem criar, atualizar ou deletar veículos
* Tokens JWT expiram automaticamente após 1 hora
* O sistema utiliza soft delete para remoção de veículos

## 👨‍💻 Autor
André Silva - [LinkedIn](https://www.linkedin.com/in/andreq-silva/) - [GitHub](https://github.com/andreqsilva)