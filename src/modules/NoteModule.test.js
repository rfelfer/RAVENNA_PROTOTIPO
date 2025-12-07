import { jest, describe, beforeEach, it, expect } from '@jest/globals';

// As importações ocorrem após os mocks serem configurados pelo setup.js
const { default: NoteModule } = await import('./NoteModule.js');
const { default: logger } = await import('../logger.js');

describe('NoteModule', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve registrar que está rodando e que uma nota foi criada', () => {
    const config = { maxNotes: 100 };
    NoteModule.run(config);

    expect(logger.info).toHaveBeenCalledWith('Módulo de Notas está rodando com um máximo de 100 notas.');
    expect(logger.info).toHaveBeenCalledWith('[Notas] Nova nota criada: "Lembrar de comprar leite."');
    expect(logger.info).toHaveBeenCalledTimes(2);
  });
});