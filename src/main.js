import "./style.css";
import { api, definirToken } from "./api.js";
const app=document.querySelector('#app');
app.innerHTML=`<header class="topo"><div class="marca">🐾 PetConecta</div><nav aria-label="Navegação principal"><a href="#/inicio">Início</a><a href="#/doadores">Doadores</a><a href="#/doacoes">Doações</a><a href="#/login">Entrar</a></nav></header><main id="conteudo" class="container"></main><footer>Projeto Integrador Extensionista II · ADS · PetConecta</footer>`;
const tela=document.querySelector('#conteudo');
const botaoSair = document.createElement("button");
botaoSair.type = "button";
botaoSair.textContent = "Sair";
botaoSair.style.display = "none";

document.querySelector("nav").append(botaoSair);

botaoSair.addEventListener("click", () => {
  sair();
});
let usuarioLogado = null;
botaoSair.style.display = "none";
let tokenAcesso = null;
const el=(tag,texto='',classe='')=>{const n=document.createElement(tag);n.textContent=texto;if(classe)n.className=classe;return n;};
function aviso(texto,tipo='info'){const n=el('p',texto,`aviso ${tipo}`);n.setAttribute('role','status');return n;}
function titulo(texto,subtitulo){tela.replaceChildren(el('h1',texto),el('p',subtitulo,'subtitulo'));}
function input(rotulo,nome,tipo='text',obrigatorio=false){const label=el('label',rotulo);const c=document.createElement('input');c.name=nome;c.type=tipo;c.required=obrigatorio;c.id=nome;if(nome==='nome')c.maxLength=150;if(nome==='email')c.maxLength=100;if(nome==='telefone')c.maxLength=20;label.append(c);return label;}
function botao(texto,tipo='submit'){const b=el('button',texto);b.type=tipo;return b;}
function formatarData(data){if(!data)return 'Data não informada';const [a,m,d]=data.slice(0,10).split('-');return `${d}/${m}/${a}`;}
async function inicio(){titulo('Conectando solidariedade ao cuidado animal','Sistema de gerenciamento de doações para uma ONG fictícia de proteção animal em Porto Alegre.');const card=el('section','','painel');card.append(el('h2','Conexão com o servidor'));const estado=aviso('Verificando conexão...');card.append(estado);tela.append(card);try{const dado=await api.saude();estado.textContent=`API: ${dado.status} · Banco: ${dado.banco}`;estado.className=`aviso ${dado.banco==='ok'?'sucesso':'erro'}`;}catch(e){estado.textContent=e.message;estado.className='aviso erro';}}
async function doadores(){titulo('Doadores','Cadastre, consulte e organize os apoiadores do projeto.');const formulario=el('form','','painel');formulario.append(el('h2','Cadastrar doador'),input('Nome *','nome','text',true),input('E-mail','email','email'),input('Telefone','telefone','tel'));const enviar=botao('Salvar doador');formulario.append(enviar);const msg=aviso('');formulario.append(msg);tela.append(formulario);const secao=el('section','','painel');secao.append(el('h2','Doadores cadastrados'));const lista=el('div','Carregando...','lista');secao.append(lista);tela.append(secao);
 async function atualizar(){try{const dados=await api.doadores();lista.replaceChildren();if(!dados.length){lista.append(aviso('Nenhum doador cadastrado ainda.'));return;}for(const d of dados){const card=el('article','','registro');card.append(el('strong',d.nome),el('p',d.email || 'Sem e-mail'),el('p',d.telefone || 'Sem telefone'));const editar=botao('Editar','button');editar.addEventListener('click',async()=>{const nome=prompt('Nome:',d.nome);if(nome===null)return;const email=prompt('E-mail (opcional):',d.email||'');if(email===null)return;const telefone=prompt('Telefone (opcional):',d.telefone||'');if(telefone===null)return;try{await api.editarDoador(d.id_doador,{nome,email,telefone});msg.textContent='Cadastro atualizado.';msg.className='aviso sucesso';await atualizar();}catch(e){msg.textContent=e.message;msg.className='aviso erro';}});const excluir=botao('Excluir','button');excluir.addEventListener('click',async()=>{if(!confirm(`Excluir o doador ${d.nome}?`))return;try{await api.excluirDoador(d.id_doador);msg.textContent='Doador excluído.';msg.className='aviso sucesso';await atualizar();}catch(e){msg.textContent=e.message;msg.className='aviso erro';}});const acoes=el('div','','acoes');acoes.append(editar,excluir);card.append(acoes);lista.append(card);}}catch(e){lista.replaceChildren(aviso(e.message,'erro'));}}
 formulario.addEventListener('submit',async(ev)=>{ev.preventDefault();enviar.disabled=true;msg.textContent='Salvando...';try{const dados=Object.fromEntries(new FormData(formulario));await api.cadastrarDoador(dados);msg.textContent='Doador cadastrado com sucesso.';msg.className='aviso sucesso';formulario.reset();await atualizar();}catch(e){msg.textContent=e.message;msg.className='aviso erro';}finally{enviar.disabled=false;}});await atualizar();}
async function doacoes(){titulo('Doações','Registre os itens recebidos e consulte o histórico.');const formulario=el('form','','painel');formulario.append(el('h2','Registrar doação'));const doadorLabel=el('label','Doador *');const selDoador=document.createElement('select');selDoador.required=true;selDoador.name='id_doador';doadorLabel.append(selDoador);const dataLabel=input('Data da doação *','data_doacao','date',true);dataLabel.querySelector('input').value=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);const campoObs=input('Observação','observacao');campoObs.querySelector('input').maxLength=255;const itensGrupo=el('fieldset');itensGrupo.append(el('legend','Itens da doação'));const itensArea=el('div','','itens-area');itensGrupo.append(itensArea);const adicionar=botao('Adicionar item','button');itensGrupo.append(adicionar);const salvar=botao('Registrar doação');const msg=aviso('');formulario.append(doadorLabel,dataLabel,campoObs,itensGrupo,salvar,msg);tela.append(formulario);const secao=el('section','','painel');secao.append(el('h2','Histórico de doações'));const lista=el('div','Carregando...','lista');secao.append(lista);tela.append(secao);
 let catalogo=[];function linhaItem(){const linha=el('div','','linha-item');const select=document.createElement('select');select.required=true;select.setAttribute('aria-label','Item');for(const i of catalogo){const opt=document.createElement('option');opt.value=i.id_item;opt.textContent=`${i.nome} (${i.unidade})`;select.append(opt);}const qtd=document.createElement('input');qtd.type='number';qtd.min=1;qtd.step=1;qtd.value=1;qtd.required=true;qtd.setAttribute('aria-label','Quantidade');const remover=botao('Remover','button');remover.addEventListener('click',()=>{if(itensArea.children.length>1)linha.remove();});linha.append(select,qtd,remover);itensArea.append(linha);}
 async function atualizar(){try{const dados=await api.doacoes();lista.replaceChildren();if(!dados.length){lista.append(aviso('Nenhuma doação registrada ainda.'));return;}for(const d of dados){const card=el('article','','registro');card.append(el('strong',`${formatarData(d.data_doacao)} · ${d.doador.nome}`));if(d.observacao)card.append(el('p',d.observacao));const ul=el('ul');for(const i of d.itens)ul.append(el('li',`${i.quantidade} ${i.unidade} — ${i.nome}`));card.append(ul);lista.append(card);}}catch(e){lista.replaceChildren(aviso(e.message,'erro'));}}
 try{const [doadores,itens]=await Promise.all([api.doadores(),api.itens()]);catalogo=itens;if(!doadores.length||!itens.length){formulario.append(aviso('Cadastre um doador e verifique se o catálogo de itens está disponível.','erro'));salvar.disabled=true;adicionar.disabled=true;}else{for(const d of doadores){const opt=document.createElement('option');opt.value=d.id_doador;opt.textContent=d.nome;selDoador.append(opt);}linhaItem();adicionar.addEventListener('click',linhaItem);}}catch(e){salvar.disabled=true;adicionar.disabled=true;msg.textContent=e.message;msg.className='aviso erro';}
 formulario.addEventListener('submit',async(ev)=>{ev.preventDefault();salvar.disabled=true;msg.textContent='Registrando...';try{const itens=[...itensArea.children].map(l=>({id_item:Number(l.querySelector('select').value),quantidade:Number(l.querySelector('input').value)}));await api.cadastrarDoacao({id_doador:Number(selDoador.value),data_doacao:dataLabel.querySelector('input').value,observacao:campoObs.querySelector('input').value,itens});msg.textContent='Doação registrada com sucesso.';msg.className='aviso sucesso';itensArea.replaceChildren();linhaItem();await atualizar();}catch(e){msg.textContent=e.message;msg.className='aviso erro';}finally{salvar.disabled=false;}});await atualizar();}

function sair() {
  tokenAcesso = null;
  definirToken(null);
  usuarioLogado = null;
  location.hash = "#/login";
  void navegar();
}

 const paginas={'#/inicio':inicio,'#/login':login,'#/doadores':doadores,'#/doacoes':doacoes};

async function login() {
  titulo(
    "Entrar no PetConecta",
    "Informe seu e-mail e senha para acessar o sistema."
  );

  const formulario = el("form", "", "painel");
  formulario.append(
    el("h2", "Acesso ao sistema"),
    input("E-mail *", "email", "email", true),
    input("Senha *", "senha", "password", true)
  );

  const entrar = botao("Entrar");
  const mensagem = aviso("");

  formulario.append(entrar, mensagem);
  tela.append(formulario);

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    entrar.disabled = true;
    mensagem.textContent = "Verificando acesso...";

    const dados = new FormData(formulario);

    try {
      const resposta = await api.login(
        dados.get("email"),
        dados.get("senha")
      );

      tokenAcesso = resposta.token;
      definirToken(tokenAcesso);
      usuarioLogado = resposta.usuario;
      botaoSair.style.display = "";

      mensagem.textContent = "Login realizado com sucesso!";
      mensagem.className = "aviso sucesso";

      location.hash = "#/inicio";
      if (location.hash === "#/inicio") {
        await navegar();
      }
    } catch (erro) {
      mensagem.textContent = erro.message;
      mensagem.className = "aviso erro";
    } finally {
      entrar.disabled = false;
    }
  });
}

async function navegar(){const rota=location.hash||'#/inicio';for(const a of document.querySelectorAll('nav a')){if(a.getAttribute('href')===rota)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}try{await (paginas[rota]||inicio)();}catch(e){tela.replaceChildren(aviso(e.message,'erro'));}}
window.addEventListener('hashchange',()=>{void navegar();});void navegar();
