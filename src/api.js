
let tokenAtual = null;

export function definirToken(token) {
  tokenAtual = token || null;
}

async function requisitar(caminho,opcoes={}){
 let resposta;

try {
  resposta = await fetch(`/api${caminho}`, {
    ...opcoes,
    headers: {
      ...(opcoes.body ? { "Content-Type": "application/json" } : {}),
      ...(tokenAtual ? { Authorization: `Bearer ${tokenAtual}` } : {}),
      ...opcoes.headers
    }
  });
}
 catch{throw new Error("Não foi possível conectar ao servidor. Confirme se a API está em execução.");}
 const dados=resposta.status===204?null:await resposta.json().catch(()=>null);
 if(!resposta.ok)throw new Error(dados?.erro || `Erro na operação (${resposta.status})`);
 return dados;
}
export const api={
 saude:()=>requisitar('/health'),
  login:(email,senha)=>requisitar('/auth/login',{
  method:'POST',
  body:JSON.stringify({email,senha})
 }),
 doadores:()=>requisitar('/doadores'),
 cadastrarDoador:(dados)=>requisitar('/doadores',{method:'POST',body:JSON.stringify(dados)}),
 editarDoador:(id,dados)=>requisitar(`/doadores/${id}`,{method:'PUT',body:JSON.stringify(dados)}),
 excluirDoador:(id)=>requisitar(`/doadores/${id}`,{method:'DELETE'}),
 itens:()=>requisitar('/itens'),
 doacoes:()=>requisitar('/doacoes'),
 cadastrarDoacao:(dados)=>requisitar('/doacoes',{method:'POST',body:JSON.stringify(dados)}),
};
