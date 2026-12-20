const C=window.CONFIG, KEY='jmEscritorioV1';
const $=s=>document.querySelector(s), app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const moeda=v=>Number(v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const hoje=()=>new Date().toISOString().slice(0,10);
let salaAtual='home', abaGerador='tendencias', pecaAberta=null, cardAtual=0, installPrompt=null;

const CAMPOS={
 video:[['titulo','Título','text'],['status','Status','select',['Ideia','Roteiro pronto','Aguardando aprovação','Aprovado para editar','Editando','Pronto','Publicado']],['data','Data','date'],['roteiro','Roteiro cena a cena','textarea'],['takes','Takes necessários','textarea'],['musica','Música livre de direitos','text'],['legenda','Legenda e hashtags','textarea']],
 vendas:[['cliente','Cliente','text'],['produto','Produto','text'],['valor','Valor (R$)','number'],['status','Status','select',['Conversando','Aguardando escolha','Aguardando pagamento','Pago','Enviado','Concluído','Perdido']],['data','Data','date'],['observacao','Observação','textarea']],
 estoque:[['produto','Produto','text'],['cor','Cor','text'],['tamanho','Tamanho','text'],['quantidade','Quantidade','number'],['preco','Preço (R$)','number'],['status','Status','select',['Disponível','Baixo estoque','Esgotado','Repor']],['observacao','Observação','textarea']],
 anuncios:[['campanha','Campanha','text'],['canal','Canal','select',['Instagram','TikTok','Google','Outro']],['orcamento','Orçamento (R$)','number'],['resultado','Resultado','text'],['status','Status','select',['Planejada','Aguardando aprovação','Ativa','Pausada','Encerrada']],['data','Data','date'],['observacao','Observação','textarea']],
 parcerias:[['academia','Academia','text'],['contato','Contato','text'],['cidade','Cidade','text'],['seguidores','Seguidores','number'],['status','Status','select',['Para abordar','Abordada','Conversando','Parceira','Recusou','Pausada']],['proximaAcao','Próxima ação','text'],['data','Data','date']],
 tendencias:[['titulo','Tendência','text'],['fonte','Fonte','text'],['nota','Nota 0–100','number'],['status','Status','select',['Aguardando análise','Selecionada','Descartada','Virou pauta']],['data','Data','date'],['justificativa','Justificativa','textarea']]
};
function seed(){
 const estoque=C.produtos.map((p,i)=>({id:'prod-'+i,produto:p.nome,cor:p.cores,tamanho:p.tamanhos,quantidade:0,preco:p.precoPromo||p.preco,status:'Disponível',observacao:(p.promo?'Em promoção: de '+moeda(p.preco)+' por '+moeda(p.precoPromo)+'. '+C.promocao+'.':'Fora da promoção, sem desconto.')+' Ajuste a quantidade real aqui.'}));
 return {video:[{id:uid(),titulo:'Exemplo: camisa que não gruda no treino',status:'Ideia',data:hoje(),roteiro:'0–2s gancho: camisa grudando no peito.\n2–8s produto em uso, cortes a cada 1–2s.\nFechamento 3s: CTA WhatsApp.',takes:'Treino de frente, detalhe do tecido, caimento de lado.',musica:'Escolher faixa livre de direitos',legenda:'Exemplo marcado. Edite ou apague.',exemplo:true}],
 vendas:[{id:uid(),cliente:'Exemplo de cliente',produto:'Kit camisa + shorts',valor:72.09,status:'Conversando',data:hoje(),observacao:'Exemplo marcado, sem dado pessoal real.',exemplo:true}],
 estoque,
 anuncios:[{id:uid(),campanha:'Exemplo: tráfego pago a partir de março de 2027',canal:'Instagram',orcamento:0,resultado:'Ainda não começou',status:'Planejada',data:'2027-03-01',observacao:'Tráfego pago começa em março de 2027. Nada é gasto sem aprovação.',exemplo:true}],
 parcerias:[{id:uid(),academia:'Exemplo de academia',contato:'Preencher quando abordar',cidade:'Londrina-PR',seguidores:0,status:'Para abordar',proximaAcao:'Avaliar se é vitrine/indicação. Sem venda casada e sem revenda.',data:hoje(),exemplo:true}],
 tendencias:[],pecas:[]};
}
let estado;
try{estado=JSON.parse(localStorage.getItem(KEY))||seed()}catch(e){estado=seed()}
function salvar(){localStorage.setItem(KEY,JSON.stringify(estado))}
salvar();
document.documentElement.style.setProperty('--fundo',C.corFundo);
document.documentElement.style.setProperty('--cartao',C.corCartao);
document.documentElement.style.setProperty('--destaque',C.corDestaque);
document.documentElement.style.setProperty('--texto',C.corTexto);
document.documentElement.style.setProperty('--suave',C.corTextoSuave);
$('#nomeLoja').textContent=C.nomeLoja;$('#subtitulo').textContent=C.subtitulo;
$('#logoTopo').src=window.JM_LOGO_DATA||C.logo;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.remove('oculto');setTimeout(()=>t.classList.add('oculto'),2600)}
function pendencias(id){
 if(id==='video')return estado.video.filter(x=>x.status==='Aguardando aprovação').length;
 if(id==='gerador')return estado.pecas.filter(x=>x.status==='Aguardando aprovação').length;
 if(id==='vendas')return estado.vendas.filter(x=>!['Concluído','Perdido'].includes(x.status)).length;
 if(id==='estoque')return estado.estoque.filter(x=>Number(x.quantidade)<=2||x.status==='Baixo estoque'||x.status==='Repor').length;
 if(id==='anuncios')return estado.anuncios.filter(x=>x.status==='Aguardando aprovação'||x.status==='Ativa').length;
 if(id==='parcerias')return estado.parcerias.filter(x=>['Para abordar','Conversando'].includes(x.status)).length;
 return 0;
}
function nav(){
 $('#navSalas').innerHTML='<button data-sala="home" class="'+(salaAtual==='home'?'ativa':'')+'">Escritório</button>'+C.salas.map(s=>'<button data-sala="'+s.id+'" class="'+(salaAtual===s.id?'ativa':'')+'">'+esc(s.nome.split(' ')[0])+'</button>').join('');
 document.querySelectorAll('[data-sala]').forEach(b=>b.onclick=()=>{salaAtual=b.dataset.sala;render();window.scrollTo({top:0,behavior:'smooth'})});
}
function home(){
 const total=C.salas.reduce((a,s)=>a+pendencias(s.id),0);
 app.innerHTML='<section class="hero"><span class="selo">'+esc(C.coordenador)+' coordena</span><h1>'+esc(C.titulo)+'</h1><p>'+esc(C.fraseCoordenador)+'</p><p>'+esc(C.avisoLoja)+'</p></section>'
 +'<section class="contadores"><div class="contador"><strong>'+total+'</strong><span>pendências nas salas</span></div><div class="contador"><strong>'+estado.pecas.filter(p=>p.status==='Aguardando aprovação').length+'</strong><span>peças aguardando aprovação</span></div><div class="contador"><strong>'+estado.tendencias.length+'</strong><span>tendências no gerador</span></div><div class="contador"><strong>'+estado.estoque.length+'</strong><span>produtos cadastrados</span></div></section>'
 +'<section class="salas">'+C.salas.map(s=>'<button class="sala" data-abrir="'+s.id+'"><span class="pendencia">'+pendencias(s.id)+'</span><div class="icone">'+esc(s.icone)+'</div><h2>'+esc(s.nome)+'</h2><p class="agente">'+esc(s.agente)+'</p><p>'+esc(s.descricao)+'</p></button>').join('')+'</section>'
 +'<div class="aviso">Seus dados ficam salvos neste navegador. Faça backup antes de trocar de celular ou limpar o navegador.</div>';
 document.querySelectorAll('[data-abrir]').forEach(b=>b.onclick=()=>{salaAtual=b.dataset.abrir;render()});
}
function tituloItem(tipo,x){return x.titulo||x.cliente||x.produto||x.campanha||x.academia||'Item'}
function detalheItem(tipo,x){
 const linhas=[];
 if(tipo==='video')linhas.push(x.roteiro,x.takes&&('Takes: '+x.takes),x.musica&&('Música: '+x.musica),x.legenda);
 if(tipo==='vendas')linhas.push(x.produto,moeda(x.valor),x.observacao);
 if(tipo==='estoque')linhas.push(x.cor,x.tamanho,'Quantidade: '+(x.quantidade??0),moeda(x.preco),x.observacao);
 if(tipo==='anuncios')linhas.push(x.canal,'Orçamento: '+moeda(x.orcamento),x.resultado,x.observacao);
 if(tipo==='parcerias')linhas.push(x.contato,x.cidade,(x.seguidores?Number(x.seguidores).toLocaleString('pt-BR')+' seguidores':''),x.proximaAcao&&('Próxima ação: '+x.proximaAcao));
 if(tipo==='tendencias')linhas.push(x.justificativa);
 return linhas.filter(Boolean).join('\n');
}
function salaGenerica(id){
 const sala=C.salas.find(s=>s.id===id), tipo=id, lista=estado[tipo]||[];
 const status=[...new Set(lista.map(x=>x.status).filter(Boolean))];
 let extra='';
 if(id==='video')extra='<div class="aviso">Padrão JM: vertical 9:16, 1080x1920, 30 fps, 7–30s, legendas embutidas em português com alto contraste. Gancho 0–2s, produto em uso com cortes a cada 1–2s, fechamento de 3s com CTA. Texto na tela: máximo 6 palavras. Só música e imagens livres de direitos. Editar e publicar só após aprovação.</div>';
 if(id==='estoque')extra='<div class="aviso">'+esc(C.promocao)+'. '+esc(C.avisoLoja)+' Ajuste as quantidades reais nos cards.</div>';
 if(id==='anuncios')extra='<div class="aviso">Tráfego pago começa em março de 2027. Nenhum gasto sem aprovação.</div>';
 if(id==='parcerias')extra='<div class="aviso">Academia é vitrine e indicação, não revenda. Sem venda casada. Ninguém é contatado pelo site.</div>';
 app.innerHTML='<div class="cabecalho"><div><span class="selo">'+esc(sala.agente)+'</span><h1>'+esc(sala.nome)+'</h1><p class="muted">'+esc(sala.descricao)+'</p></div><button class="btn" id="btnAdd">+ Adicionar</button></div>'+extra
 +'<div class="ferramentas"><input class="campo" id="busca" placeholder="Buscar nesta sala"><select class="campo" id="filtroStatus"><option value="">Todos os status</option>'+status.map(s=>'<option>'+esc(s)+'</option>').join('')+'</select></div><section class="grade" id="lista"></section>';
 const desenhar=()=>{
  const q=$('#busca').value.toLowerCase(), f=$('#filtroStatus').value;
  const itens=lista.filter(x=>(!f||x.status===f)&&JSON.stringify(x).toLowerCase().includes(q));
  $('#lista').innerHTML=itens.length?itens.map(x=>'<article class="card"><h3>'+esc(tituloItem(tipo,x))+'</h3><div class="meta">'+(x.exemplo?'<span class="tag exemplo">Exemplo</span>':'')+(x.status?'<span class="tag">'+esc(x.status)+'</span>':'')+(x.data?'<span class="tag">'+esc(x.data)+'</span>':'')+'</div><p>'+esc(detalheItem(tipo,x))+'</p><div class="acoes"><button class="btn pequeno secundario" data-editar="'+x.id+'">Editar</button><button class="btn pequeno perigo" data-apagar="'+x.id+'">Apagar</button></div></article>').join(''):'<div class="card vazio">Nada por aqui ainda. Toque em + Adicionar.</div>';
  document.querySelectorAll('[data-editar]').forEach(b=>b.onclick=()=>formulario(tipo,lista.find(x=>x.id===b.dataset.editar)));
  document.querySelectorAll('[data-apagar]').forEach(b=>b.onclick=()=>{if(confirm('Apagar este item?')){estado[tipo]=lista.filter(x=>x.id!==b.dataset.apagar);salvar();render();toast('Item apagado')}});
 };
 $('#busca').oninput=desenhar;$('#filtroStatus').onchange=desenhar;$('#btnAdd').onclick=()=>formulario(tipo,null);desenhar();
}
function formulario(tipo,item){
 const campos=CAMPOS[tipo];
 abrirModal('<h2>'+(item?'Editar':'Adicionar')+'</h2><form id="formItem"><div class="grade-form">'+campos.map(([nome,rotulo,formato,opcoes])=>{
  const v=item?item[nome]??'':'';
  if(formato==='textarea')return '<div style="grid-column:1/-1"><label>'+rotulo+'</label><textarea class="campo" name="'+nome+'">'+esc(v)+'</textarea></div>';
  if(formato==='select')return '<div><label>'+rotulo+'</label><select class="campo" name="'+nome+'">'+opcoes.map(o=>'<option '+(o===v?'selected':'')+'>'+esc(o)+'</option>').join('')+'</select></div>';
  return '<div><label>'+rotulo+'</label><input class="campo" type="'+formato+'" step="any" name="'+nome+'" value="'+esc(v)+'"></div>';
 }).join('')+'</div><div class="acoes"><button class="btn" type="submit">Salvar</button><button class="btn secundario" type="button" id="cancelar">Cancelar</button></div></form>');
 $('#cancelar').onclick=fecharModal;
 $('#formItem').onsubmit=e=>{e.preventDefault();const dados=Object.fromEntries(new FormData(e.target));campos.forEach(([nome,,formato])=>{if(formato==='number')dados[nome]=Number(dados[nome]||0)});
  if(item)Object.assign(item,dados,{exemplo:false});else estado[tipo].unshift({id:uid(),...dados});
  salvar();fecharModal();render();toast('Salvo neste aparelho')};
}
function abrirModal(html){const m=$('#modal');m.innerHTML='<div class="folha">'+html+'</div>';m.classList.remove('oculto');m.onclick=e=>{if(e.target===m)fecharModal()}}
function fecharModal(){$('#modal').classList.add('oculto');$('#modal').innerHTML=''}

function precoTexto(p){return p.promo?moeda(p.precoPromo)+' na promoção de 15% OFF + frete grátis até 31/12/2026':moeda(p.preco)+' (fora da promoção)'}
function gerarPeca(tendencia,objetivo,produto,formato,qtd){
 const p=C.produtos.find(x=>x.nome===produto)||C.produtos[0];
 const tema=tendencia?tendencia.titulo.replace(/^Exemplo:\s*/i,''):'treinar com conforto';
 let cards=[];
 if(formato==='Post único')cards=[tema+'\n'+p.nome+' por '+precoTexto(p)];
 else if(formato==='Roteiro de Reel')cards=['0–2s GANCHO: '+tema,'2–5s: produto em uso, corte rápido','5–9s: detalhe e caimento da peça','9–13s: '+p.nome+' por '+precoTexto(p),'13–16s FECHAMENTO: '+C.cta];
 else{
  cards=['Você sente isso no treino?','O problema não é você. É a peça errada.','Tema em alta: '+tema,p.nome+': '+p.cores+'. Tamanhos '+p.tamanhos+'.',precoTexto(p)+'. Pix e cartão.','Loja online, envia para todo o Brasil.',C.cta];
  cards=cards.slice(0,Math.max(5,Math.min(7,qtd||6)));
  if(cards.length<7&&!cards[cards.length-1].includes('WhatsApp'))cards[cards.length-1]=C.cta;
 }
 const legenda=tema.charAt(0).toUpperCase()+tema.slice(1)+'.\n\n'+p.nome+' por '+precoTexto(p)+'.\n'+C.avisoLoja+'\n\n'+C.cta+'.';
 return {id:uid(),titulo:tema,formato,objetivo,produto:p.nome,tendencia:tendencia?tendencia.titulo:'Manual',cards,legenda,hashtags:'#treino #academia #roupaesportiva #dryfit #jmimports',status:'Aguardando aprovação',data:hoje()};
}
function revisao(peca){
 const texto=(peca.cards.join(' ')+' '+peca.legenda).toLowerCase(), p=C.produtos.find(x=>x.nome===peca.produto);
 const itens=[
  ['CTA claro para WhatsApp ou bio',/whatsapp|link da bio/.test(texto)],
  ['Sem promessa de loja física',!/loja física|venha à loja|visite nossa loja/.test(texto)],
  ['Sem a palavra proibida da marca',!/\blook\b/.test(texto)],
  ['Sem GG de camisa ou conjunto feminino',!(/camisa|conjunto/.test(peca.produto.toLowerCase())&&/\bgg\b/.test(texto.replace(/sem gg/g,'')))],
  ['Preço confere com o cadastro',!!p&&texto.includes((p.precoPromo||p.preco).toFixed(2).replace('.',','))],
  ['Promoção só onde ela existe',!p||p.promo||!/15%|frete grátis/.test(texto)],
  ['Cards com texto legível e curto',peca.cards.every(c=>c.length<=150)]
 ];
 if(peca.formato==='Roteiro de Reel')itens.push(['Gancho 0–2s e fechamento com CTA',/0–2s/.test(peca.cards[0])&&/whatsapp|bio/.test(peca.cards[peca.cards.length-1].toLowerCase())],['Texto de tela curto por cena',peca.cards.every(c=>c.split(/\s+/).length<=18)]);
 return itens;
}
function baixarCard(peca,indice){
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;const x=canvas.getContext('2d');
 const g=x.createLinearGradient(0,0,1080,1350);g.addColorStop(0,'#10233a');g.addColorStop(.6,'#07090d');x.fillStyle=g;x.fillRect(0,0,1080,1350);
 x.fillStyle='#00a3ff';x.fillRect(0,1240,1080,110);x.fillStyle='#fff';x.font='900 44px Arial';x.fillText('JM IMPORTS',70,1310);
 x.font='900 54px Arial';x.fillText('JM',70,130);x.fillStyle='#00a3ff';x.font='700 30px Arial';x.fillText('I M P O R T S',70,175);
 x.fillStyle='#fff';x.font='900 72px Arial';
 const palavras=String(peca.cards[indice]||'').toUpperCase().split(/\s+/);let linha='',y=430;
 palavras.forEach(p=>{if((linha+' '+p).length>18){x.fillText(linha,70,y);y+=88;linha=p}else linha=(linha+' '+p).trim()});
 if(linha)x.fillText(linha,70,y);
 x.fillStyle='#9fd8ff';x.font='700 34px Arial';x.fillText((indice+1)+' / '+peca.cards.length,900,130);
 const a=document.createElement('a');a.download='jm-card-'+(indice+1)+'.png';a.href=canvas.toDataURL('image/png');a.click();
}
function detalhePeca(peca){
 if(!peca)return '';
 cardAtual=Math.max(0,Math.min(cardAtual,peca.cards.length-1));
 const rev=revisao(peca);
 return '<article class="card"><h3>'+esc(peca.titulo)+'</h3><div class="meta"><span class="tag">'+esc(peca.formato)+'</span><span class="tag">'+esc(peca.status)+'</span><span class="tag">'+esc(peca.produto)+'</span></div>'
 +'<div class="previa"><div><img src="'+(window.JM_LOGO_DATA||C.logo)+'" alt="JM Imports"></div><div class="texto">'+esc(peca.cards[cardAtual])+'</div><small>'+(cardAtual+1)+' / '+peca.cards.length+' • JM IMPORTS</small></div>'
 +'<div class="acoes"><button class="btn pequeno secundario" id="cardAnt">Anterior</button><button class="btn pequeno secundario" id="cardProx">Próximo</button><button class="btn pequeno" id="baixarCard">Baixar este card PNG</button><button class="btn pequeno secundario" id="baixarTodos">Baixar todos</button></div>'
 +'<label>Texto do card atual</label><textarea class="campo" id="editarCard">'+esc(peca.cards[cardAtual])+'</textarea><div class="acoes"><button class="btn pequeno secundario" id="salvarCard">Salvar card</button></div>'
 +'<label>Legenda</label><textarea class="campo" id="legendaPeca">'+esc(peca.legenda+'\n\n'+peca.hashtags)+'</textarea><div class="acoes"><button class="btn pequeno secundario" id="copiarLegenda">Copiar legenda</button></div>'
 +'<h3>Revisão automática</h3><ul class="check">'+rev.map(([nome,ok])=>'<li class="'+(ok?'ok':'falha')+'">'+(ok?'✓':'✕')+' '+esc(nome)+'</li>').join('')+'</ul>'
 +'<div class="acoes"><button class="btn" id="aprovarPeca">Aprovar</button><button class="btn perigo" id="reprovarPeca">Reprovar</button><button class="btn secundario" id="apagarPeca">Apagar peça</button></div><p class="muted">Nada é publicado pelo site. Aprovado, baixe os cards e poste pelo aplicativo.</p></article>';
}
function ligarDetalhePeca(peca){
 if(!peca)return;
 $('#cardAnt').onclick=()=>{cardAtual=Math.max(0,cardAtual-1);render()};
 $('#cardProx').onclick=()=>{cardAtual=Math.min(peca.cards.length-1,cardAtual+1);render()};
 $('#baixarCard').onclick=()=>baixarCard(peca,cardAtual);
 $('#baixarTodos').onclick=()=>peca.cards.forEach((_,i)=>setTimeout(()=>baixarCard(peca,i),i*350));
 $('#salvarCard').onclick=()=>{peca.cards[cardAtual]=$('#editarCard').value;salvar();render();toast('Card salvo')};
 $('#copiarLegenda').onclick=async()=>{try{await navigator.clipboard.writeText($('#legendaPeca').value);toast('Legenda copiada')}catch(e){$('#legendaPeca').select();document.execCommand('copy');toast('Legenda copiada')}};
 $('#aprovarPeca').onclick=()=>{peca.status='Aprovado';salvar();render();toast('Peça aprovada')};
 $('#reprovarPeca').onclick=()=>{peca.status='Reprovado';salvar();render();toast('Peça reprovada')};
 $('#apagarPeca').onclick=()=>{if(confirm('Apagar esta peça?')){estado.pecas=estado.pecas.filter(p=>p.id!==peca.id);pecaAberta=null;salvar();render()}};
}
function gerador(){
 const sala=C.salas.find(s=>s.id==='gerador');
 const abas=[['tendencias','Tendências'],['gerar','Gerar peça'],['producao','Produção e aprovações'],['biblioteca','Biblioteca']];
 let corpo='';
 if(abaGerador==='tendencias'){
  corpo='<div class="aviso">Alfred alimenta as tendências sozinho na pesquisa diária das 9h. Você não precisa importar nada.</div><div class="acoes"><button class="btn" id="addTendencia">+ Adicionar tendência</button></div><section class="grade" style="margin-top:14px">'
  +(estado.tendencias.length?estado.tendencias.slice().sort((a,b)=>Number(b.nota||0)-Number(a.nota||0)).map(t=>'<article class="card"><h3>'+esc(t.titulo)+'</h3><div class="meta"><span class="tag">Nota '+esc(t.nota)+'/100</span><span class="tag">'+esc(t.status)+'</span>'+(t.exemplo?'<span class="tag exemplo">Exemplo</span>':'')+'</div><p>Fonte: '+esc(t.fonte)+' • '+esc(t.data)+'\n'+esc(t.justificativa)+'</p><div class="acoes"><button class="btn pequeno" data-usar="'+t.id+'">Usar no gerador</button><button class="btn pequeno secundario" data-editar-t="'+t.id+'">Editar</button><button class="btn pequeno perigo" data-apagar-t="'+t.id+'">Apagar</button></div></article>').join(''):'<div class="card vazio">Carregando tendências do Alfred…</div>')+'</section>';
 }
 if(abaGerador==='gerar'){
  corpo='<article class="card"><h3>Gerar nova peça</h3><label>Tendência</label><select class="campo" id="gTendencia"><option value="">Sem tendência, tema manual</option>'+estado.tendencias.map(t=>'<option value="'+t.id+'">'+esc(t.titulo)+' ('+esc(t.nota)+')</option>').join('')+'</select>'
  +'<label>Objetivo</label><select class="campo" id="gObjetivo"><option>Venda</option><option>Interação</option><option>Autoridade</option><option>Prova</option></select>'
  +'<label>Produto</label><select class="campo" id="gProduto">'+C.produtos.map(p=>'<option>'+esc(p.nome)+'</option>').join('')+'</select>'
  +'<label>Formato</label><select class="campo" id="gFormato"><option>Carrossel</option><option>Post único</option><option>Roteiro de Reel</option></select>'
  +'<label>Cards do carrossel</label><select class="campo" id="gQtd"><option>5</option><option selected>6</option><option>7</option></select>'
  +'<div class="acoes"><button class="btn" id="btnGerar">Gerar peça</button></div><p class="muted">A peça nasce aguardando aprovação. Nada publica sem você aprovar.</p></article>';
 }
 if(abaGerador==='producao'||abaGerador==='biblioteca'){
  const lista=abaGerador==='biblioteca'?estado.pecas.filter(p=>['Aprovado','Publicado'].includes(p.status)):estado.pecas;
  const peca=estado.pecas.find(p=>p.id===pecaAberta)||lista[0];
  corpo='<section class="grade"><div>'+(lista.length?lista.map(p=>'<article class="card" style="margin-bottom:12px"><h3>'+esc(p.titulo)+'</h3><div class="meta"><span class="tag">'+esc(p.formato)+'</span><span class="tag">'+esc(p.status)+'</span></div><div class="acoes"><button class="btn pequeno" data-abrir-peca="'+p.id+'">Abrir</button></div></article>').join(''):'<div class="card vazio">Nenhuma peça aqui ainda.</div>')+'</div><div id="detalhePeca">'+detalhePeca(peca)+'</div></section>';
  setTimeout(()=>ligarDetalhePeca(peca),0);
 }
 app.innerHTML='<div class="cabecalho"><div><span class="selo">'+esc(sala.agente)+'</span><h1>'+esc(sala.nome)+'</h1><p class="muted">'+esc(sala.descricao)+'</p></div></div><div class="abas">'+abas.map(([id,nome])=>'<button class="aba '+(abaGerador===id?'ativa':'')+'" data-aba="'+id+'">'+nome+'</button>').join('')+'</div>'+corpo;
 document.querySelectorAll('[data-aba]').forEach(b=>b.onclick=()=>{abaGerador=b.dataset.aba;render()});
 if(abaGerador==='tendencias'){
  $('#addTendencia').onclick=()=>formulario('tendencias',null);
  document.querySelectorAll('[data-usar]').forEach(b=>b.onclick=()=>{abaGerador='gerar';render();$('#gTendencia').value=b.dataset.usar});
  document.querySelectorAll('[data-editar-t]').forEach(b=>b.onclick=()=>formulario('tendencias',estado.tendencias.find(t=>t.id===b.dataset.editarT)));
  document.querySelectorAll('[data-apagar-t]').forEach(b=>b.onclick=()=>{if(confirm('Apagar esta tendência?')){estado.tendencias=estado.tendencias.filter(t=>t.id!==b.dataset.apagarT);salvar();render()}});
 }
 if(abaGerador==='gerar')$('#btnGerar').onclick=()=>{
  const t=estado.tendencias.find(x=>x.id===$('#gTendencia').value);
  const peca=gerarPeca(t,$('#gObjetivo').value,$('#gProduto').value,$('#gFormato').value,Number($('#gQtd').value));
  estado.pecas.unshift(peca);pecaAberta=peca.id;cardAtual=0;salvar();abaGerador='producao';render();toast('Peça gerada, aguardando aprovação');
 };
 document.querySelectorAll('[data-abrir-peca]').forEach(b=>b.onclick=()=>{pecaAberta=b.dataset.abrirPeca;cardAtual=0;render()});
}
function render(){
 nav();
 if(salaAtual==='home')home();
 else if(salaAtual==='gerador')gerador();
 else if(CAMPOS[salaAtual])salaGenerica(salaAtual);
 else salaGenerica('video');
}
async function carregarTendenciasRemotas(){
 try{
  const r=await fetch('dados/tendencias.json?ts='+Date.now(),{cache:'no-store'});if(!r.ok)return;
  const dados=await r.json(), remotas=dados.tendencias||[];
  remotas.forEach(rt=>{
   const local=estado.tendencias.find(t=>t.id===rt.id);
   if(!local)estado.tendencias.push(rt);
   else Object.assign(local,{titulo:rt.titulo,fonte:rt.fonte,data:rt.data,nota:rt.nota,justificativa:rt.justificativa,exemplo:!!rt.exemplo});
  });
  salvar();if(salaAtual==='home'||salaAtual==='gerador')render();
 }catch(e){/* offline: usa o que já está salvo */}
}
$('#btnHome').onclick=()=>{salaAtual='home';render()};
$('#btnBackup').onclick=()=>abrirModal('<h2>Backup dos seus dados</h2><p class="muted">Exporte antes de trocar de celular ou limpar o navegador. Importar substitui os dados atuais deste aparelho.</p><div class="acoes"><button class="btn" id="exportar">Exportar backup</button><button class="btn secundario" id="importar">Importar backup</button><button class="btn secundario" id="fecharBackup">Fechar</button></div>');
document.addEventListener('click',e=>{
 if(e.target.id==='exportar'){
  const blob=new Blob([JSON.stringify({versao:1,exportadoEm:new Date().toISOString(),dados:estado},null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='backup-jm-escritorio.json';a.click();URL.revokeObjectURL(a.href);toast('Backup exportado');
 }
 if(e.target.id==='importar')$('#arquivoBackup').click();
 if(e.target.id==='fecharBackup')fecharModal();
});
$('#arquivoBackup').onchange=e=>{
 const f=e.target.files[0];if(!f)return;
 f.text().then(txt=>{const j=JSON.parse(txt);const dados=j.dados||j;if(!dados||typeof dados!=='object')throw new Error('arquivo inválido');
  estado=Object.assign(seed(),dados);salvar();fecharModal();render();toast('Backup importado')}).catch(()=>toast('Arquivo de backup inválido'));
 e.target.value='';
};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('#btnInstalar').classList.remove('oculto')});
$('#btnInstalar').onclick=async()=>{if(installPrompt){installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('#btnInstalar').classList.add('oculto')}else toast('No navegador, toque em ⋮ e depois em Instalar aplicativo')};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
render();carregarTendenciasRemotas();
