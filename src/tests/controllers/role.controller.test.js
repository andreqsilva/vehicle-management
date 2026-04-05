import request from "supertest";
import app from "../../app.js";
import { userToken as token } from "../setup.js";

describe('POST /veiculos', () => {
    it('Should return 403 for insufficient permissions', async () => {
        const res = await request(app)
            .post('/veiculos')
            .set('Authorization', `Bearer ${token}`)
            .send({
                modelo: 'Fusca',
                placa: 'ABC-1234',
                marca: 'Volkswagen',
                ano: 1970,
                preco: 10000
            });
        expect(res.statusCode).toBe(403);
    });
});
