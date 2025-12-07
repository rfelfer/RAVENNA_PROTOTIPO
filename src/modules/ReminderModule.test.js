import { jest, describe, beforeEach, it, expect } from '@jest/globals';

// As importações ocorrem após os mocks serem configurados pelo setup.js
const { default: ReminderModule } = await import('./ReminderModule.js');
const { default: logger } = await import('../logger.js');

describe('ReminderModule', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve registrar que está rodando e que um lembrete foi definido', () => {
    ReminderModule.run({});

    expect(logger.info).toHaveBeenCalledWith('Módulo de Lembretes está rodando.');
    expect(logger.info).toHaveBeenCalledWith('[Lembretes] Lembrete definido: Entregar o projeto amanhã.');
    expect(logger.info).toHaveBeenCalledTimes(2);
  });
});