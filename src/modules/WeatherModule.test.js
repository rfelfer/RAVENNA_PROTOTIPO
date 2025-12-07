import { jest, describe, beforeEach, it, expect } from '@jest/globals';

// Mock do axios para simular chamadas de API
jest.unstable_mockModule('axios', () => ({
  default: {
    get: jest.fn(),
  },
}));

// Importa os módulos APÓS a configuração dos mocks
const { default: WeatherModule } = await import('./WeatherModule.js');
const { default: logger } = await import('../logger.js');
const { default: axios } = await import('axios');

describe('WeatherModule', () => {
  const originalApiKey = process.env.WEATHER_API_KEY;

  // Limpa os mocks e redefine a variável de ambiente antes de cada teste
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.WEATHER_API_KEY = originalApiKey || 'fake_api_key';
  });

  it('deve registrar um aviso se a chave de API não estiver configurada', async () => {
    // Salva a chave atual e a remove para este teste específico
    const currentApiKey = process.env.WEATHER_API_KEY;
    delete process.env.WEATHER_API_KEY;

    const config = { city: 'Lisboa' };

    await WeatherModule.run(config);

    expect(logger.warn).toHaveBeenCalledWith('[Clima] Chave de API não configurada. Pulando a busca de clima.');
    expect(axios.get).not.toHaveBeenCalled(); // Garante que a chamada de API não foi feita

    // Restaura a chave de API para não afetar outros testes
    process.env.WEATHER_API_KEY = currentApiKey;
  });

  it('deve buscar e registrar o clima em caso de sucesso', async () => {
    const config = { city: 'Lisboa' };
    const mockResponse = {
      data: {
        main: { temp: 15.5 },
        weather: [{ description: 'céu limpo' }],
      },
    };
    // Configura o mock do axios para retornar uma resposta de sucesso
    axios.get.mockResolvedValue(mockResponse);

    await WeatherModule.run(config);

    expect(logger.info).toHaveBeenCalledWith('Módulo de Clima está rodando para a cidade: Lisboa.');
    expect(logger.info).toHaveBeenCalledWith('[Clima] Buscando previsão do tempo para Lisboa...');
    expect(axios.get).toHaveBeenCalledWith(expect.stringContaining('q=Lisboa'));
    expect(logger.info).toHaveBeenCalledWith('[Clima] Temperatura atual em Lisboa: 15.5°C, céu limpo.');
    expect(logger.error).not.toHaveBeenCalled();
  });

  it('deve registrar um erro se a cidade não for encontrada (erro 404)', async () => {
    const config = { city: 'CidadeInexistente' };
    const mockError = {
      response: {
        status: 404,
      },
    };
    // Configura o mock do axios para rejeitar a promessa com um erro 404
    axios.get.mockRejectedValue(mockError);

    await WeatherModule.run(config);

    expect(logger.error).toHaveBeenCalledWith('[Clima] Erro: Cidade "CidadeInexistente" não encontrada.');
    expect(logger.info).not.toHaveBeenCalledWith(expect.stringContaining('Temperatura atual'));
  });

  it('deve registrar um erro se a chave de API for inválida (erro 401)', async () => {
    const config = { city: 'Lisboa' };
    const mockError = {
      response: {
        status: 401,
      },
    };
    // Configura o mock do axios para rejeitar a promessa com um erro 401
    axios.get.mockRejectedValue(mockError);

    await WeatherModule.run(config);

    expect(logger.error).toHaveBeenCalledWith('[Clima] Erro: Chave de API inválida. Verifique sua chave no arquivo .env.');
    expect(logger.info).not.toHaveBeenCalledWith(expect.stringContaining('Temperatura atual'));
  });

  it('deve registrar um erro genérico de API para outros códigos de status (erro 500)', async () => {
    const config = { city: 'Lisboa' };
    const mockError = {
      response: {
        status: 500,
        data: { message: 'Internal Server Error' },
      },
    };
    axios.get.mockRejectedValue(mockError);

    await WeatherModule.run(config);

    expect(logger.error).toHaveBeenCalledWith('[Clima] Erro de API: 500 - Internal Server Error');
  });

  it('deve registrar um erro de rede se não houver resposta da API', async () => {
    const config = { city: 'Lisboa' };
    const mockError = {
      request: {}, // A presença de 'request' e a ausência de 'response' simula este erro
    };
    axios.get.mockRejectedValue(mockError);

    await WeatherModule.run(config);

    expect(logger.error).toHaveBeenCalledWith('[Clima] Erro de rede: Não foi possível conectar à API de clima.');
  });

  it('deve registrar um erro de configuração da requisição', async () => {
    const config = { city: 'Lisboa' };
    const mockError = new Error('Erro ao configurar');
    axios.get.mockRejectedValue(mockError);

    await WeatherModule.run(config);

    expect(logger.error).toHaveBeenCalledWith('[Clima] Erro ao configurar a requisição: Erro ao configurar');
  });
});