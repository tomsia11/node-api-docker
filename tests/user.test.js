const request = require('supertest');
const { app, resetUsers } = require('../src/app');

beforeEach(() => {
  resetUsers();
});

describe('GET /api/users', () => {
  it('grąžina visų vartotojų sąrašą', async () => {
    const res = await request(app).get('/api/users');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveLength(2);
  });
});

describe('GET /api/users/:id', () => {
  it('grąžina vartotoją pagal id', async () => {
    const res = await request(app).get('/api/users/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Jonas Doe');
  });

  it('grąžina 404, jei vartotojo nėra', async () => {
    const res = await request(app).get('/api/users/999');
    expect(res.statusCode).toBe(404);
  });
});

describe('POST /api/users', () => {
  it('sukuria naują vartotoją', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ name: 'Petras', email: 'petras@example.com' });

    expect(res.statusCode).toBe(201);
    expect(res.body).toMatchObject({ id: 3, name: 'Petras' });

    const list = await request(app).get('/api/users');
    expect(list.body).toHaveLength(3);
  });

  it('grąžina 400, jei trūksta laukų', async () => {
    const res = await request(app).post('/api/users').send({ name: 'Petras' });
    expect(res.statusCode).toBe(400);
  });

  it('nesukuria pasikartojančio id po ištrynimo', async () => {
    await request(app).delete('/api/users/1');
    const res = await request(app)
      .post('/api/users')
      .send({ name: 'Naujas', email: 'new@example.com' });
    expect(res.body.id).toBe(3);
  });
});

describe('PUT /api/users/:id', () => {
  it('atnaujina vartotoją', async () => {
    const res = await request(app)
      .put('/api/users/2')
      .send({ name: 'Jane Updated', email: 'jane2@example.com' });

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Jane Updated');
  });

  it('grąžina 404, jei vartotojo nėra', async () => {
    const res = await request(app)
      .put('/api/users/999')
      .send({ name: 'X', email: 'x@example.com' });
    expect(res.statusCode).toBe(404);
  });
});

describe('DELETE /api/users/:id', () => {
  it('ištrina vartotoją', async () => {
    const res = await request(app).delete('/api/users/1');
    expect(res.statusCode).toBe(200);

    const check = await request(app).get('/api/users/1');
    expect(check.statusCode).toBe(404);
  });

  it('grąžina 404, jei vartotojo nėra', async () => {
    const res = await request(app).delete('/api/users/999');
    expect(res.statusCode).toBe(404);
  });
});
