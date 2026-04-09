import { jest } from '@jest/globals';
import request from 'supertest';

// Mock the DB module before importing the app
jest.unstable_mockModule('../db.js', () => {
  return {
    initDb: jest.fn(),
    docClient: {
      send: jest.fn()
    }
  };
});

// Since we are mocking ES modules natively (vitest/jest with modules), 
// we must dynamic import the app after the mock.
const { default: app } = await import('../index.js');
const { docClient } = await import('../db.js');

describe('Player API Endpoints', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /player/:name', () => {
    it('should return existing player if found in DB', async () => {
      const mockPlayer = { playerName: 'TestUser', wins: 5, losses: 2 };
      docClient.send.mockResolvedValueOnce({ Item: mockPlayer });

      const response = await request(app).get('/player/TestUser');
      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockPlayer);
    });

    it('should create and return new player with 0 wins/losses if not found', async () => {
      docClient.send
        .mockResolvedValueOnce({}) // GetCommand returns no Item
        .mockResolvedValueOnce({}); // PutCommand succeeds

      const response = await request(app).get('/player/NewUser');
      expect(response.status).toBe(201);
      expect(response.body).toEqual({ playerName: 'NewUser', wins: 0, losses: 0 });
    });
  });

  describe('PUT /player/:name', () => {
    it('should update player stats successfully when given valid numbers', async () => {
      docClient.send.mockResolvedValueOnce({}); // PutCommand succeeds

      const response = await request(app)
        .put('/player/TestUser')
        .send({ wins: 6, losses: 2 });
      
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Player stats updated successfully');
    });

    it('should return 400 if wins or losses are missing', async () => {
      const response = await request(app)
        .put('/player/TestUser')
        .send({ wins: 6 }); // Missing losses

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Wins and losses must be numbers');
    });
  });
});
