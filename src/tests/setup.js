import prisma from "../database/prisma.js";
import bcrypt from "bcrypt";
import request from "supertest";
import app from "../app.js";

let userToken;
let superUserToken;
let user;
let superUser;

beforeAll(async () => {
    await prisma.veiculo.deleteMany();
    await prisma.usuario.deleteMany();

    const senhaHash = await bcrypt.hash('123456', 10);

    user = await prisma.usuario.create({
        data: {
            nome: 'Teste',
            email: 'teste@teste.com',
            senha: senhaHash,
            role: 'USER'
        }
    });

    superUser = await prisma.usuario.create({
        data: {
            nome: 'Admin',
            email: 'admin@teste.com',
            senha: senhaHash,
            role: 'ADMIN'
        }
    });

    const resUser = await request(app)
        .post('/login')
        .send({
            email: 'teste@teste.com',
            senha: '123456'
        });

    const superUserRes = await request(app)
        .post('/login')
        .send({
            email: 'admin@teste.com',
            senha: '123456'
        });

    userToken = resUser.body.data.token;
    superUserToken = superUserRes.body.data.token;
});

beforeEach(async () => {
    await prisma.veiculo.deleteMany();

    await prisma.veiculo.createMany({
        data: [
            { marca: 'Toyota', placa: 'ABC123', cor: 'Prata', ano: 2020, preco: 50000 },
            { marca: 'Toyota', placa: 'DEF456', cor: 'Preto', ano: 2021, preco: 60000 },
            { marca: 'Honda', placa: 'GHI789', cor: 'Branco', ano: 2020, preco: 45000 },
        ]
    });
});

afterAll(async () => {
    await prisma.$disconnect();
});

export { user, superUser, userToken, superUserToken };