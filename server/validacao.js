const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validarDoador(dados={}) {
 if (!dados || typeof dados !== "object" || Array.isArray(dados)) return "Dados inválidos";
 if (typeof dados.nome !== "string" || !dados.nome.trim()) return "Nome é obrigatório";
 if (dados.nome.trim().length > 150) return "Nome deve ter no máximo 150 caracteres";
 if (dados.email != null && dados.email !== "" && (typeof dados.email !== "string" || dados.email.length > 100 || !EMAIL.test(dados.email))) return "E-mail inválido";
 if (dados.telefone != null && dados.telefone !== "" && (typeof dados.telefone !== "string" || dados.telefone.length > 20)) return "Telefone inválido";
 return null;
}
export function validarDoacao(dados={}) {
 if (!dados || !Number.isInteger(dados.id_doador) || dados.id_doador < 1) return "Selecione um doador válido";
 if (typeof dados.data_doacao !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dados.data_doacao)) return "Data deve estar no formato AAAA-MM-DD";
 const [ano,mes,dia]=dados.data_doacao.split('-').map(Number);
 const data=new Date(Date.UTC(ano,mes-1,dia));
 if (data.getUTCFullYear()!==ano || data.getUTCMonth()!==mes-1 || data.getUTCDate()!==dia) return "Data inválida";
 if (dados.observacao != null && (typeof dados.observacao !== "string" || dados.observacao.length > 255)) return "Observação deve ter no máximo 255 caracteres";
 if (!Array.isArray(dados.itens) || !dados.itens.length) return "Informe pelo menos um item";
 const ids=new Set();
 for (const item of dados.itens) {
  if (!item || !Number.isInteger(item.id_item) || item.id_item < 1) return "Selecione um item válido";
  if (!Number.isInteger(item.quantidade) || item.quantidade < 1) return "Quantidade deve ser um inteiro maior que zero";
  if (ids.has(item.id_item)) return "O mesmo item aparece mais de uma vez";
  ids.add(item.id_item);
 }
 return null;
}
