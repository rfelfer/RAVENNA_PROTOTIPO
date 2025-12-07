import fs from 'fs/promises';
import path from 'path';
import dotenv from 'dotenv';
 
import logger from './logger.js';
// Carrega as variáveis de ambiente do arquivo .env
dotenv.config();

/**
 * Carrega a configuração do arquivo ravenna.config.json.
 * @returns {Promise<Object>} O objeto de configuração.
 */
async function loadConfig() {
  const configPath = path.resolve(process.cwd(), 'ravenna.config.json');
  const configFile = await fs.readFile(configPath, 'utf8');
  return JSON.parse(configFile);
}

/**
 * Ponto de entrada principal da aplicação.
 */
async function main() {
  logger.info('Iniciando a aplicação Ravenna...');
  const config = await loadConfig();

  const modulePromises = Object.entries(config.modules)
    .filter(([, moduleConfig]) => moduleConfig.enabled)
    .map(async ([moduleName, moduleConfig]) => {
      const modulePath = `./modules/${moduleName.charAt(0).toUpperCase() + moduleName.slice(1)}Module.js`;
      const module = await import(modulePath);
      // Executa o método run e aguarda sua conclusão se for assíncrono
      await module.default.run(moduleConfig);
      return { name: moduleName, status: 'fulfilled' };
    });

  const results = await Promise.allSettled(modulePromises);

  results.forEach(result => {
    if (result.status === 'rejected') {
      // O erro já é capturado no Promise.allSettled, mas podemos logar qual módulo falhou.
      // A extração do nome do módulo do erro pode ser complexa, então logamos o erro geral.
      logger.error(`Um módulo falhou ao carregar ou executar: ${result.reason}`);
    }
  });

  logger.info('Todos os módulos habilitados foram processados.');
}

main();