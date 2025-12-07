import logger from '../logger.js';

class ReminderModule {
  static run(config) {
    logger.info('Módulo de Lembretes está rodando.');
    // Lógica para definir um lembrete, por exemplo.
    this.setReminder('Entregar o projeto amanhã.');
  }

  static setReminder(reminderText) {
    logger.info(`[Lembretes] Lembrete definido: ${reminderText}`);
  }
}

export default ReminderModule;