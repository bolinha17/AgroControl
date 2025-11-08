// Funções de validação para o formulário de plantações

export const validatePlantation = (plantation) => {
  const errors = {};

  if (!plantation.name || plantation.name.trim() === '') {
    errors.name = 'O nome da plantação é obrigatório';
  } else if (plantation.name.trim().length < 3) {
    errors.name = 'O nome deve ter pelo menos 3 caracteres';
  }

  if (!plantation.cropType || plantation.cropType === '') {
    errors.cropType = 'Selecione o tipo de cultura';
  }

  if (!plantation.area || plantation.area === '') {
    errors.area = 'A área é obrigatória';
  } else if (isNaN(plantation.area)) {
    errors.area = 'A área deve ser um número';
  } else if (parseFloat(plantation.area) <= 0) {
    errors.area = 'A área deve ser maior que zero';
  } else if (parseFloat(plantation.area) > 100000) {
    errors.area = 'A área não pode exceder 100.000 hectares';
  }

  // INÍCIO DA ALTERAÇÃO - Validação de data
  // Verifica se a data existe e se está no formato correto E se é uma data válida
  if (plantation.plantingDate && !isValidDisplayDate(plantation.plantingDate)) {
    errors.plantingDate = 'Data inválida. Use o formato DD/MM/AAAA';
  }
  // FIM DA ALTERAÇÃO

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// FUNÇÃO DE VALIDAÇÃO DE DATA MODIFICADA
const isValidDisplayDate = (dateString) => {
  // 1. Verifica o formato DD/MM/AAAA
  const regex = /^\d{2}\/\d{2}\/\d{4}$/;
  if (!regex.test(dateString)) return false;
  
  // 2. Extrai partes
  const parts = dateString.split("/");
  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  const year = parseInt(parts[2], 10);

  // 3. Verifica limites (ano, mês)
  if(year < 1900 || year > 2100 || month === 0 || month > 12) return false;

  const monthLength = [ 31, (year % 400 === 0 || (year % 100 !== 0 && year % 4 === 0)) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 ];

  // 4. Verifica se o dia é válido para o mês
  return day > 0 && day <= monthLength[month - 1];
};

// FORMATDATE MODIFICADO para ser mais robusto
export const formatDate = (dateString) => {
  if (!dateString) return '';
  
  // Se já estiver em DD/MM/AAAA (vindo do estado)
  if (dateString.includes('/')) {
    return dateString;
  }

  // Se estiver em AAAA-MM-DD (vindo do storage antigo ou API)
  const date = new Date(dateString);
  // Garante que a data é válida antes de tentar formatar
  if (date instanceof Date && !isNaN(date)) {
    return date.toLocaleDateString('pt-BR'); // Converte AAAA-MM-DD para DD/MM/AAAA
  }

  return ''; // Retorna vazio se a data for inválida
};

export const formatArea = (area) => {
  return parseFloat(area).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};