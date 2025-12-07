// Para usar este módulo, instale o axios: npm install axios
import axios from 'axios';
import logger from '../logger.js';

class WeatherModule {
  static async run(config) {
    const apiKey = process.env.WEATHER_API_KEY; // Carrega a chave do ambiente
    logger.info(`Módulo de Clima está rodando para a cidade: ${config.city}.`);

    if (!apiKey || apiKey === 'SUA_CHAVE_DE_API_REAL_AQUI') {
      logger.warn('[Clima] Chave de API não configurada. Pulando a busca de clima.');
      return;
    }
    await this.fetchWeather(config.city, apiKey);
  }

  static async fetchWeather(city, apiKey) {
    logger.info(`[Clima] Buscando previsão do tempo para ${city}...`);
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;
      const response = await axios.get(url);
      logger.info(`[Clima] Temperatura atual em ${city}: ${response.data.main.temp}°C, ${response.data.weather[0].description}.`);
    } catch (error) {
      if (error.response) {
        // A requisição foi feita e o servidor respondeu com um status de erro
        switch (error.response.status) {
          case 401:
            logger.error('[Clima] Erro: Chave de API inválida. Verifique sua chave no arquivo .env.');
            break;
          case 404:
            logger.error(`[Clima] Erro: Cidade "${city}" não encontrada.`);
            break;
          default:
            logger.error(`[Clima] Erro de API: ${error.response.status} - ${error.response.data.message}`);
        }
      } else if (error.request) {
        // A requisição foi feita mas não houve resposta
        logger.error('[Clima] Erro de rede: Não foi possível conectar à API de clima.');
      } else {
        // Um erro ocorreu ao configurar a requisição
        logger.error(`[Clima] Erro ao configurar a requisição: ${error.message}`);
      }
    }
  }
}

export default WeatherModule;