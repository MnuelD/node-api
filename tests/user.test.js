const request = require('supertest');
const app = require('../src/index');

describe('User API', () => {
  it('GET /users should return array', async () => {
    const res = await request(app).get('/users');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /users should register user', async () => {
    const payload = { name: 'Bob', email: 'bob@example.com' };
    const res = await request(app).post('/users').send(payload);
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.email).toBe(payload.email);
  });

  it('POST /users invalid should return 400', async () => {
    const res = await request(app).post('/users').send({ name: 'X' });
    expect(res.statusCode).toBe(400);
  });
});
