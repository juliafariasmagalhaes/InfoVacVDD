// src/utils/constants.js

// Códigos de status HTTP
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
};

// Status possíveis para vacinas
const VACINA_STATUS = {
  DISPONIVEL: 'disponivel',
  INDISPONIVEL: 'indisponivel',
  EM_FALTA: 'em_falta'
};

// Status de funcionamento das UBS
const UBS_STATUS = {
  ABERTO: 'aberto',
  FECHADO: 'fechado'
};

// Horários de funcionamento padrão
const HORARIOS_UBS = {
  ABERTURA: '07:00:00',
  FECHAMENTO: '18:00:00'
};

// Mensagens de erro padronizadas
const ERROR_MESSAGES = {
  UBS_NOT_FOUND: 'UBS não encontrada',
  FUNCIONARIO_NOT_FOUND: 'Funcionário não pertence a esta UBS',
  VACINA_NOT_FOUND: 'Vacina não disponível nesta UBS',
  INTERNAL_ERROR: 'Erro interno do servidor',
  INVALID_DATA: 'Dados inválidos fornecidos'
};

// Mensagens de sucesso padronizadas
const SUCCESS_MESSAGES = {
  STATUS_UPDATED: 'Status da vacina atualizado com sucesso.',
  DATA_RETRIEVED: 'Dados recuperados com sucesso'
};

module.exports = {
  HTTP_STATUS,
  VACINA_STATUS,
  UBS_STATUS,
  HORARIOS_UBS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES
};
