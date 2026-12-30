import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../app';

const post = () => request(app).post('/validate-card');

describe('POST /validate-card', () => {
  it('returns only the last four digits', async () => {
    const res = await post().send({ cardNumber: '4532015112830366' });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ valid: true, cardNumber: '************0366' });
  });

  it('rejects a missing body', async () => {
    const res = await post();
    expect(res.status).toBe(400);
  });

  it('does not leak details for malformed JSON', async () => {
    const res = await post().set('Content-Type', 'application/json').send('{"cardNumber":');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid request' });
  });

  it('rejects oversized bodies', async () => {
    const res = await post().send({ cardNumber: '1'.repeat(2000) });
    expect(res.status).toBe(413);
  });

  it('does not advertise the framework', async () => {
    const res = await post().send({ cardNumber: '4532015112830366' });
    expect(res.headers['x-powered-by']).toBeUndefined();
  });
});
