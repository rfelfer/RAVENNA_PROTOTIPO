import { jest, describe, beforeEach, it, expect } from '@jest/globals';

// As importações devem ocorrer APÓS a chamada de mock
const { default: CalendarModule } = await import('./CalendarModule.js');
const { default: logger } = await import('../logger.js');

describe('CalendarModule', () => {
  // Clear any previous mock calls before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });
 
  it('should log that it is running and that an event was added', () => {
    CalendarModule.run({}); // Pass an empty config object
 
    expect(logger.info).toHaveBeenCalledWith('Módulo de Calendário está rodando.');
    expect(logger.info).toHaveBeenCalledWith('[Calendário] Evento adicionado: Reunião de equipe às 10h');
    expect(logger.info).toHaveBeenCalledTimes(2);
  });
});