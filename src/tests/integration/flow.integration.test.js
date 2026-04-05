import request from "supertest";
import app from "../../app.js";
import { superUserToken as token } from "../setup.js";

describe('Integration tests for vehicle flow', () => {
    it('should complete full vehicle flow', async () => {
        const createRes = await request(app)
            .post('/veiculos')
            .set('Authorization', `Bearer ${token}`)
            .send({
                marca: 'Honda',
                placa: 'ZZZ888',
                cor: 'Preto',
                ano: 2021,
                preco: 80000
            });

        expect(createRes.statusCode).toBe(201);

        const id = createRes.body.data.id;

        const getRes = await request(app)
            .get(`/veiculos/${id}`)
            .set('Authorization', `Bearer ${token}`);

        expect(getRes.statusCode).toBe(200);
        expect(getRes.body.data).toHaveProperty('id', id);

        const updateRes = await request(app)
            .put(`/veiculos/${id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                marca: 'Honda',
                placa: 'PPP123',
                cor: 'Preto',
                ano: 2021,
                preco: 75000
            });

        expect(updateRes.statusCode).toBe(200);
        expect(updateRes.body.data).toHaveProperty('preco', 75000);

        const deleteRes = await request(app)
            .delete(`/veiculos/${id}`)
            .set('Authorization', `Bearer ${token}`);

        expect(deleteRes.statusCode).toBe(204);
    });

});