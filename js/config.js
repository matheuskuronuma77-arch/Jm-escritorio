// ============================================================
// CONFIGURAÇÃO DO ESCRITÓRIO JM IMPORTS
// Este é o único arquivo para trocar nomes, textos e cores.
// Troque só o texto entre aspas. Não apague vírgulas nem chaves.
// ============================================================
window.CONFIG = {
  // Nome da loja que aparece no topo do site.
  nomeLoja: "JM Imports",
  // Título principal da tela inicial.
  titulo: "Escritório Virtual",
  // Frase abaixo do título.
  subtitulo: "Seu painel pessoal de trabalho",
  // Nome de quem coordena o escritório.
  coordenador: "Alfred",
  // Frase do coordenador na tela inicial.
  fraseCoordenador: "Alfred coordena a casa. Escolha uma sala, senhor.",
  // Cor de fundo principal do site.
  corFundo: "#07090d",
  // Cor dos cartões e das salas.
  corCartao: "#12161f",
  // Cor principal dos botões e destaques.
  corDestaque: "#00a3ff",
  // Cor do texto principal.
  corTexto: "#f4f7fb",
  // Cor do texto secundário, mais apagado.
  corTextoSuave: "#9fb0c3",
  // Arquivo do logo. Para trocar, substitua o arquivo em assets.
  logo: "assets/logo.svg",
  // Chamada para ação usada nas peças geradas.
  cta: "Chama no WhatsApp pelo link da bio",
  // Promoção atual mostrada no estoque e no gerador.
  promocao: "15% OFF + frete grátis até 31/12/2026 nos itens indicados",
  // Aviso fixo sobre a loja.
  avisoLoja: "Loja online de Londrina-PR, envia para todo o Brasil. Pix e cartão.",
  // Salas do escritório. Para adicionar uma sala, copie um bloco inteiro.
  salas: [
    // Sala de vídeos e roteiros.
    { id: "video", nome: "Estúdio de Vídeo", agente: "Peter Parker", descricao: "Roteiros, takes e edição aprovada", icone: "▶" },
    // Sala do gerador de conteúdo.
    { id: "gerador", nome: "Gerador de Posts e Carrosséis", agente: "Wanda Maximoff", descricao: "Tendências, peças e aprovações", icone: "✦" },
    // Sala de vendas e atendimento.
    { id: "vendas", nome: "Vendas e Atendimento", agente: "Natasha Romanoff e Clint Barton", descricao: "Pedidos, conversas e fechamento", icone: "◎" },
    // Sala de estoque e produtos.
    { id: "estoque", nome: "Estoque e Produtos", agente: "Bruce Banner", descricao: "Peças, cores, tamanhos e preços", icone: "▦" },
    // Sala de anúncios e divulgação.
    { id: "anuncios", nome: "Anúncios e Divulgação", agente: "Tony Stark e Thor", descricao: "Campanhas e resultados", icone: "⚡" },
    // Sala de parcerias com academias.
    { id: "parcerias", nome: "Parcerias Academias", agente: "Steve Rogers", descricao: "Academias vitrine e indicação", icone: "★" }
  ],
  // Produtos reais usados no estoque inicial e no gerador.
  produtos: [
    // Camisa em promoção.
    { nome: "Camisa dry-fit", preco: 44.90, precoPromo: 38.17, promo: true, cores: "Preto, marinho, cinza e branco", tamanhos: "M e G (sem GG)" },
    // Shorts em promoção.
    { nome: "Shorts Dri Fit", preco: 39.90, precoPromo: 33.92, promo: true, cores: "Preto, cinza e marinho", tamanhos: "M, G e GG" },
    // Kit em promoção.
    { nome: "Kit camisa + shorts", preco: 84.80, precoPromo: 72.09, promo: true, cores: "Combinar cores disponíveis", tamanhos: "M e G (camisa sem GG)" },
    // Shorts fora da promoção.
    { nome: "Shorts 2 em 1", preco: 39.90, precoPromo: null, promo: false, cores: "Marinho e preto", tamanhos: "M, G e GG" },
    // Calça fora da promoção.
    { nome: "Calça elastano masculina", preco: 48.90, precoPromo: null, promo: false, cores: "Preto e marinho", tamanhos: "M, G e GG" },
    // Conjunto feminino sem desconto.
    { nome: "Conjunto feminino top + short", preco: 75.90, precoPromo: null, promo: false, cores: "Preto, marinho e marrom", tamanhos: "M e G (sem GG)" },
    // Conjunto feminino sem desconto.
    { nome: "Conjunto feminino top + legging", preco: 65.90, precoPromo: null, promo: false, cores: "Preto e marrom", tamanhos: "M e G (sem GG)" }
  ]
};
