// Conteúdo central do manual. Edite aqui para ajustar textos e nomes.

// Imagens em public/imagens/. BASE_URL cobre dev ('/') e produção
// ('/manualdospadrinhos/') automaticamente.
const base = import.meta.env.BASE_URL
export const assets = {
  logo: `${base}imagens/logo-casamento.jpg`,
  trajeMadrinhas: `${base}imagens/traje-madrinhas.jpg`,
  trajePadrinhos: `${base}imagens/traje-padrinhos.jpg`,
}

export const site = {
  couple: 'Karolyne & Vinícius',
  family: 'Família Lomas Araújo',
  initials: { left: 'K', right: 'V' },
  date: '18 de dezembro de 2026',
  dateShort: '18 · 12 · 2026',
  venue: 'Amazing Festas & Eventos',
  ceremonyTime: '17h30',
  arrivalTime: '17h00',
}

export const nav = [
  { id: 'boas-vindas', label: 'Boas-vindas', num: '01' },
  { id: 'madrinhas', label: 'Madrinhas', num: '02' },
  { id: 'padrinhos', label: 'Padrinhos', num: '03' },
  { id: 'horario', label: 'O horário', num: '04' },
  { id: 'duvidas', label: 'Dúvidas', num: '05' },
  { id: 'agradecimento', label: 'Agradecimento', num: '06' },
]

export const madrinhaSwatches = [
  { name: 'Chocolate', color: '#3d2b1d' },
  { name: 'Marrom', color: '#6b4527' },
  { name: 'Caramelo', color: '#9a6a3c' },
]

export const padrinhoSwatches = [
  { name: 'Bege', color: '#c9b08a' },
  { name: 'Branco', color: '#fbf8f2', light: true },
  { name: 'Marrom', color: '#4a3426' },
]

export const duvidas = [
  {
    title: 'Vestuário',
    text: 'Se ficar com qualquer dúvida, pode me ligar ou enviar fotos do modelo e da cor antes da compra ou do aluguel.',
    sign: '— Karol',
  },
  {
    title: 'Maquiagem',
    text: 'Me avise, por gentileza, se você já tem uma profissional escolhida, se seguirá o pacote com a noiva ou se prefere se automaquiar.',
  },
  {
    title: 'Presentes',
    text: 'Sabemos que os gastos não são poucos. Por isso, queremos apenas a sua presença e o seu carinho — é isso que torna tudo mais leve e possível.',
  },
]
