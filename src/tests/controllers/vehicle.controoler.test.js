import request from "supertest";
import app from "../../app.js";
import { userToken } from "../setup.js";

describe('GET /veiculos', () => {
    it('should return 401 for unauthenticated access', async () => {
        const res = await request(app).get('/veiculos');
        await expect(res.statusCode).toBe(401);
    });

    it('should return 200 for authenticated access', async () => {
        const res = await request(app)
            .get('/veiculos')
            .set('Authorization', `Bearer ${userToken}`);
        await expect(res.statusCode).toBe(200);
    });

    it('should return 200 for filtered access', async () => {
        const res = await request(app)
            .get('/veiculos?marca=Toyota')
            .set('Authorization', `Bearer ${userToken}`);
        await expect(res.statusCode).toBe(200);
    });
});