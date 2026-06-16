const request = require('supertest');
const fs = require('fs');
const path = require('path');
const { createApp } = require('./server');

const testDataFile = path.join(__dirname, 'server-data.test.json');
const testUploadDir = path.join(__dirname, 'test-uploads');

function cleanup() {
  if (fs.existsSync(testDataFile)) {
    fs.unlinkSync(testDataFile);
  }
  if (fs.existsSync(testUploadDir)) {
    fs.rmSync(testUploadDir, { recursive: true, force: true });
  }
}

describe('ktchn-z backend API', () => {
  let app;

  beforeEach(() => {
    cleanup();
    app = createApp({ dataFile: testDataFile, uploadDir: testUploadDir });
  });

  afterAll(() => {
    cleanup();
  });

  test('returns status ok', async () => {
    const response = await request(app).get('/api/status');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  test('can register and login a user', async () => {
    const registerResponse = await request(app)
      .post('/api/auth/register')
      .send({ email: 'chef@example.com', password: 'Password123', role: 'chef', name: 'Chef Example', profile: { bio: 'Test chef' } });

    expect(registerResponse.status).toBe(201);
    expect(registerResponse.body.user.email).toBe('chef@example.com');
    expect(registerResponse.body.user.role).toBe('chef');

    const loginResponse = await request(app)
      .post('/api/auth/login')
      .send({ email: 'chef@example.com', password: 'Password123' });

    expect(loginResponse.status).toBe(200);
    expect(loginResponse.body.user.email).toBe('chef@example.com');
  });

  test('can upload a file and return a public URL', async () => {
    const response = await request(app)
      .post('/api/uploads')
      .attach('file', Buffer.from('hello world'), 'hello.txt');

    expect(response.status).toBe(200);
    expect(response.body.url).toMatch(/^\/uploads\//);
    expect(fs.existsSync(path.join(testUploadDir, response.body.url.replace('/uploads/', '')))).toBe(true);
  });
});
