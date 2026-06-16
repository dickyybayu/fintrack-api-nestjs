import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';

import { AppModule } from './../src/app.module';

interface LoginResponse {
  access_token?: string;
}

describe('Auth E2E', () => {
  let app: INestApplication;
  let httpServer: Parameters<typeof request>[0];
  let accessToken: string;

  const email = `test-${Date.now()}@example.com`;
  const password = '123456';

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    await app.init();
    httpServer = app.getHttpServer() as Parameters<typeof request>[0];
  });

  afterAll(async () => {
    await app.close();
  });

  it('should register user', async () => {
    await request(httpServer)
      .post('/auth/register')
      .send({
        name: 'Test User',
        email,
        password,
      })
      .expect(201);
  });

  it('should login user', async () => {
    const response = await request(httpServer)
      .post('/auth/login')
      .send({
        email,
        password,
      })
      .expect(201);

    const body = response.body as LoginResponse;
    accessToken = body.access_token ?? '';

    expect(accessToken).toBeTruthy();
  });

  it('should reject request without token', async () => {
    await request(httpServer).get('/wallets').expect(401);
  });

  it('should allow request with valid token', async () => {
    await request(httpServer)
      .get('/wallets')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);
  });
});
