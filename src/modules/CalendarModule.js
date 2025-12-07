import logger from '../logger.js';

class CalendarModule {
  static run(config) {
    logger.info('Módulo de Calendário está rodando.');
    // Lógica para adicionar um evento, por exemplo.
    this.addEvent('Reunião de equipe às 10h');
  }

  static addEvent(event) {
    logger.info(`[Calendário] Evento adicionado: ${event}`);
  }
}

export default CalendarModule;