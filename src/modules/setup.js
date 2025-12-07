import { jest } from '@jest/globals';

// Este arquivo é executado antes de cada arquivo de teste.
// Centralizamos aqui os mocks que são comuns a vários testes.

jest.unstable_mockModule('../logger.js', () => ({
  default: {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  },
}));