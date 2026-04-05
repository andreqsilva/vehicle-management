import request from "supertest";
import app from "../../app.js";
import { superUserToken as token } from "../setup.js";

describe('POST /veiculos with constraints', () => {
    it('should return 409 for duplicate', async () => {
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
        await expect(res.statusCode).toBe(409);
    });
});