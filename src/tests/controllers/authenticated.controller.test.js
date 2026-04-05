import request from "supertest";
import app from "../../app.js";
import { userToken, superUserToken } from "../setup.js";

describe('POST /usuarios', () => {
    it("should return 403 for unauthorized access", async () => {
        const res = await request(app)
            .post('/user')
            .set('Authorization', `Bearer ${userToken}`)
            .send({
                nome: 'Teste',
                email: 'teste2@email.com',
                senha: '123456'
            });
        await expect(res.statusCode).toBe(403);
    });
});