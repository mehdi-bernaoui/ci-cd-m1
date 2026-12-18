const request = require('supertest');
const createApp = require('../src/app');
let app;
beforeEach(() => { app = createApp(); });

test('GET /health returns ok', async () => {
  const res = await request(app).get('/health');
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ status: 'ok' });
});
test('GET /tasks returns an empty list initially', async () => {
  const res = await request(app).get('/tasks');
  expect(res.status).toBe(200);
  expect(res.body).toEqual([]);
});
test('POST /tasks creates a task', async () => {
  const res = await request(app).post('/tasks').send({ title: 'Test CI' });
  expect(res.status).toBe(201);
  expect(res.body).toEqual({ id: 1, title: 'Test CI', completed: false });
  const list = await request(app).get('/tasks');
  expect(list.body).toContainEqual(res.body);
});
test('POST /tasks rejects an empty title', async () => {
  const res = await request(app).post('/tasks').send({ title: '' });
  expect(res.status).toBe(400);
});
