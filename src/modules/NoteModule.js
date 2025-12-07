import logger from '../logger.js';

class NoteModule {
  static run(config) {
    logger.info(`Módulo de Notas está rodando com um máximo de ${config.maxNotes} notas.`);
    // Lógica para criar uma nota, por exemplo.
    this.createNote('Lembrar de comprar leite.');
  }

  static createNote(content) {
    logger.info(`[Notas] Nova nota criada: "${content}"`);
  }
}

export default NoteModule;