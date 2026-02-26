const request = require('supertest');
const app = require('../src/server');  // ← ¡CAMBIA ESTO!

describe('API Tests', () => {
    let token;

    test('Registro de usuario', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                username: 'testuser',
                email: 'test@test.com',
                password: '123456'
            });
        
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('token');
        token = res.body.token;
    });

    test('Login de usuario', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'test@test.com',
                password: '123456'
            });
        
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('token');
    });

    test('Crear producto', async () => {
        const res = await request(app)
            .post('/api/products')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: 'Producto Test',
                price: 100,
                description: 'Descripción test'
            });
        
        expect(res.statusCode).toBe(201);
    });
});