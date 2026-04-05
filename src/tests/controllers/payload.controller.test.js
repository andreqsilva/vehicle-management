import request from "supertest";
import app from "../../app.js";
import { superUserToken as token } from "../setup.js";

describe('POST /veiculos payload validation', () => {
    it('should return a error for invalid payload', async () => {
        const res = await request(app)
            .post('/veiculos')
            .set('Authorization', `Bearer ${token}`)
            .send({
                marca: 'Toyota',
                placa: 'ABC123',
                cor: 'Prata',
                ano: 2020,
                preco: 50000
            });
        expect(res.body).toHaveProperty("error.message")
        expect(res.body).toHaveProperty("error.code")
    });
});