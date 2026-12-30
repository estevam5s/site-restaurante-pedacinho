// Páginas do guia do visitante. Cada bloco usa uma peça que já existe no site (ver src/pages/[guia].astro).
import type { ImageMetadata } from 'astro';
import { casa } from './casa';
import caipirinha from './fotos/caipirinha.jpg';
import grelhado from './fotos/camarao-grelhado.jpg';
import camarao from './fotos/camarao.jpg';
import fachada from './fotos/fachada.jpg';
import mariscos from './fotos/mariscos-vinagrete.jpg';
import moqueca from './fotos/moqueca.jpg';
import mural from './fotos/mural-capita.jpg';
import historia from './fotos/mural-historia.jpg';
import ostras from './fotos/ostras-gratinadas.jpg';
import pasteis from './fotos/pasteis.jpg';
import peixeGrelhado from './fotos/peixe-grelhado.jpg';
import peixe from './fotos/peixe-pedacinho.jpg';
import petiscos from './fotos/petiscos-variados.jpg';
import doce from './fotos/petit-gateau.jpg';
import prato from './fotos/prato-casa.jpg';
import zenaide from './fotos/zenaide.jpg';

type Foto = [ImageMetadata, string];
type Par = [string, string];
type Elo = [string, string];
export type Bloco =
  | { tipo: 'lista'; titulo: string; intro?: string; itens: Par[]; fotos: Foto[] }
  | { tipo: 'quadro'; titulo: string; itens: Par[] }
  | { tipo: 'duvidas'; titulo: string; itens: Par[] }
  | { tipo: 'texto'; partes: { titulo: string; textos: string[]; foto?: Foto; legenda?: string }[] }
  | { tipo: 'links'; titulo: string; itens: Elo[] };
export interface Pagina { rota: string; nome: string; resumo: string; titulo: string; descricao: string; h1: string; abre: string; botoes?: Elo[]; blocos: Bloco[]; chama: { titulo: string; texto: string; href: string; botao: string } }

const reservar = { href: '/reservas', botao: 'Reservar mesa' };
const F = {
  fachada: [fachada, 'O restaurante na areia da praia do Pântano do Sul'] as Foto,
  camarao: [camarao, 'Camarão servido na travessa'] as Foto,
  grelhado: [grelhado, 'Camarões grelhados com laranja e limão'] as Foto,
  petiscos: [petiscos, 'Petiscos variados com laranja'] as Foto,
  pasteis: [pasteis, 'Pastéis fritos com limão e molho'] as Foto,
  moqueca: [moqueca, 'Moqueca com pimentão e coentro'] as Foto,
  peixe: [peixe, 'Peixe na chapa servido na mesa'] as Foto,
  peixeGrelhado: [peixeGrelhado, 'Peixe grelhado com limão e laranja'] as Foto,
  caipirinha: [caipirinha, 'Caipirinha em frente ao mar no pôr do sol'] as Foto,
  ostras: [ostras, 'Prato de ostras gratinadas'] as Foto,
  mariscos: [mariscos, 'Mariscos ao vinagrete'] as Foto,
  mural: [mural, 'Mural da Capitã pintado na parede do restaurante'] as Foto,
  historia: [historia, 'Pintura na parede externa: um pescador, um cachorro de quepe e a Capitã no barco'] as Foto,
  zenaide: [zenaide, 'Dona Zenaide de perfil, com o quepe branco de capitã'] as Foto,
  doce: [doce, 'Petit gâteau com sorvete'] as Foto,
  prato: [prato, 'Prato da casa servido'] as Foto,
};

export const fotos: Foto[] = [F.fachada, F.grelhado, F.zenaide, F.moqueca, F.ostras, F.historia, F.peixe, F.caipirinha, F.mural, F.camarao, F.pasteis, F.mariscos, F.petiscos, F.peixeGrelhado, F.doce, F.prato];

export const paginas: Pagina[] = [
  {
    rota: 'primeira-vez', nome: 'Primeira vez aqui', resumo: 'Do estacionar ao cafezinho, sem surpresa.',
    titulo: 'Primeira vez no Pedacinho do Céu: como funciona', descricao: 'O que saber antes da primeira visita: chegada, mesa na areia, porção para dois, meia porção, taxa e cardápio digital.',
    h1: 'Sua primeira vez aqui', abre: 'Tudo o que quem já é da casa sabe, contado para quem está chegando agora.', botoes: [['/reservas', 'Reservar mesa'], ['/contato', 'Como chegar']],
    blocos: [
      { tipo: 'lista', titulo: 'Da chegada à conta', itens: [['Chegar', 'O restaurante fica na areia, no canto da praia. Venha de chinelo sem medo.'], ['Escolher a mesa', 'Dentro, perto do mural da Capitã, ou no deque de madeira, de frente para o mar. Se fizer questão de um lugar, escreva na reserva.'], ['Abrir o cardápio', 'O QR Code da mesa mostra os preços do dia e o que já acabou.'], ['Pedir', 'Os pratos da casa servem duas pessoas. Comece pelos petiscos enquanto a cozinha prepara o resto.'], ['Fechar a conta', 'A taxa de serviço é de 10%.']], fotos: [F.fachada] },
      { tipo: 'quadro', titulo: 'Contas rápidas', itens: [['Duas pessoas', 'Um prato da casa e um petisco para abrir.'], ['Uma pessoa', 'O prato individual sai por 60% do valor. Os marcados com asterisco no cardápio digital não têm meia porção.'], ['Quatro pessoas', 'Dois pratos diferentes, para todo mundo provar.'], ['Com pressa', 'PF do Pescador: peixe ou frango, arroz, feijão, salada e pirão.']] },
      { tipo: 'lista', titulo: 'Se for provar uma coisa só', itens: [['De quem veio pelo camarão', 'A sequência traz o camarão de três jeitos no mesmo pedido.'], ['De quem veio pelo peixe', 'Na brasa ou na chapa, com arroz, feijão e pirão.'], ['De quem veio pela vista', 'Ostra gratinada e uma caipira no deque.']], fotos: [F.peixe, F.ostras, F.caipirinha] },
      { tipo: 'links', titulo: 'Continue por aqui', itens: [['/cozinha', 'O que é pirão, casquinha de siri e tainha'], ['/camarao', 'Todos os jeitos do camarão'], ['/roteiro', 'Um dia inteiro no Pântano do Sul']] },
    ],
    chama: { titulo: 'Agora é só vir', texto: 'Todos os dias, das 10h às 23h.', ...reservar },
  },
  {
    rota: 'roteiro', nome: 'Um dia no Pântano do Sul', resumo: 'Da estrada cedo ao sol baixando no deque.',
    titulo: 'Roteiro de um dia no Pântano do Sul, em Florianópolis', descricao: 'Manhã na praia ou na trilha, almoço na areia e fim de tarde no deque: um roteiro para passar o dia no sul da ilha.',
    h1: 'Um dia inteiro no Pântano do Sul', abre: 'A vila é o fim da estrada. Já que você veio até aqui, fique até a tarde.',
    blocos: [
      { tipo: 'lista', titulo: 'Hora por hora', itens: [['8h, sair cedo', 'São 30 km do centro pela SC-405 e pela SC-406. No verão, quem sai cedo escapa da fila de carros.'], ['9h, andar na areia', 'A praia é comprida e larga. Vá de uma ponta à outra e veja os barcos chegando.'], ['10h, a casa abre', 'Café espresso ou suco para quem madrugou.'], ['12h30, almoçar', 'Moqueca, peixe na brasa ou camarão, com calma.'], ['15h, mar', 'O mar costuma ser calmo neste canto. Confira as bandeiras dos guarda-vidas.'], ['17h, voltar para a mesa', 'Pastel, ostra e caipira enquanto o sol baixa.']], fotos: [F.fachada, F.moqueca, F.caipirinha] },
      { tipo: 'quadro', titulo: 'Mude o plano', itens: [['Com trilha', 'Faça a Lagoinha do Leste pela manhã e almoce mais tarde, na volta.'], ['Com criança pequena', 'Praia primeiro, almoço às 11h30 e soneca no caminho de casa.'], ['No inverno', 'Leve casaco, peça um caldinho e procure as redes na areia: é tempo de tainha.'], ['Se chover', 'Em chuva forte, ligue antes de sair: ' + casa.telefone + '.']] },
      { tipo: 'lista', titulo: 'O que levar', itens: [['Protetor e chapéu', 'A areia tem pouca sombra ao meio-dia.'], ['Uma muda de roupa', 'Para trocar o molhado antes de sentar.'], ['Casaco leve', 'O vento muda no fim da tarde, até no verão.'], ['Sacola para o lixo', 'O que veio com você volta com você.']], fotos: [F.historia] },
      { tipo: 'links', titulo: 'Detalhes de cada parte', itens: [['/lagoinha-do-leste', 'A trilha da Lagoinha do Leste'], ['/praia', 'A praia do Pântano do Sul'], ['/contato', 'Carro, ônibus e mapa']] },
    ],
    chama: { titulo: 'Deixe o almoço garantido', texto: 'Escolha a hora e aproveite a manhã sem olhar o relógio.', ...reservar },
  },
  {
    rota: 'lagoinha-do-leste', nome: 'Trilha da Lagoinha do Leste', resumo: 'O que levar, a que horas ir e o que fazer na volta.',
    titulo: 'Trilha da Lagoinha do Leste saindo do Pântano do Sul', descricao: 'Como se preparar para a trilha que sai da vila e chega a uma praia sem estrada: calçado, água, horário e cuidado com o mar.',
    h1: 'A trilha da Lagoinha do Leste', abre: 'Ela sai da vila, sobe pela mata e desce numa praia onde carro não chega. Dá trabalho, e é por isso que continua bonita.',
    blocos: [
      { tipo: 'lista', titulo: 'Antes de subir', itens: [['Tempo', 'Conte em torno de uma hora para ir e outra para voltar, conforme o ritmo do grupo e o estado do chão.'], ['Calçado', 'Tênis. O caminho tem pedra, raiz e barro, e fica liso depois da chuva.'], ['Água e comida', 'Leve de casa. Na praia não dá para contar com lugar para comprar.'], ['Horário', 'Vá cedo e comece a volta com sol alto. Dentro da mata escurece antes.'], ['Celular', 'O sinal falha. Avise alguém da hora em que pretende voltar.']], fotos: [F.fachada] },
      { tipo: 'quadro', titulo: 'Cuidados', itens: [['Com o mar', 'É praia de mar aberto, diferente do Pântano do Sul. Entre só onde houver orientação e nunca sozinho.'], ['Com a mata', 'Fique na trilha e não leve nada além de fotos.'], ['Com o lixo', 'Tudo o que subiu tem que descer.'], ['Com o grupo', 'Quem tem dificuldade para andar em subida pode esperar na vila, com mesa e sombra.']] },
      { tipo: 'lista', titulo: 'Na volta, a fome', intro: 'A trilha termina na vila, perto da nossa porta. Quem desce costuma pedir:', itens: [['Peixe na brasa ou na chapa', 'Com arroz, feijão e pirão de peixe.'], ['PF do Pescador', 'Para quem não quer esperar muito.'], ['Suco natural', 'Ou uma cerveja, se não for dirigir.']], fotos: [F.peixeGrelhado, F.prato, F.pasteis] },
      { tipo: 'links', titulo: 'Leia também', itens: [[`${casa.blog}/a-vizinha-charmosa-de-pantano-do-sul`, 'A vizinha da praia, no blog'], ['/roteiro', 'Encaixe a trilha num dia inteiro'], ['/praia', 'O que fazer sem subir o morro']] },
    ],
    chama: { titulo: 'Reserve para a volta', texto: 'Marque o almoço mais tarde e suba sem pressa.', ...reservar },
  },
  {
    rota: 'tainha', nome: 'Tempo de tainha', resumo: 'Como a vila pesca no inverno e o que chega à mesa.',
    titulo: 'Tainha no Pântano do Sul: como é a pesca no inverno', descricao: 'A pesca da tainha na praia, os olheiros, o arrasto e a história de Dona Zenaide, única mulher pescadora de tainha da vila.',
    h1: 'Quando a tainha encosta, a vila para', abre: 'Entre o fim do outono e o inverno, os cardumes sobem a costa. No Pântano do Sul, todo mundo olha para o mar.',
    blocos: [
      { tipo: 'texto', partes: [
        { titulo: 'O olheiro', textos: ['A pesca começa sem rede. Alguém fica no alto ou na areia, de olho na cor da água. Uma mancha escura que se mexe pode ser o cardume chegando.'] },
        { titulo: 'O cerco', textos: ['Dado o aviso, a canoa sai e fecha a volta com a rede. As duas pontas ficam na areia.'], foto: F.historia, legenda: 'O pescador, o cachorro de quepe e a Capitã, na parede do restaurante.' },
        { titulo: 'O arrasto', textos: ['Aí é braço. Pescador, vizinho e quem estiver passando puxam juntos até o peixe chegar à areia. Quem ajuda costuma levar a sua parte.'] },
        { titulo: 'A Capitã na rede', textos: ['Dona Zenaide aprendeu a pescar com o pai e foi a única mulher pescadora de tainha do Pântano do Sul. O quepe que ela usa no salão vem dessa vida.'] },
      ] },
      { tipo: 'quadro', titulo: 'Para quem quer ver', itens: [['Quando', 'A safra vai, em geral, de maio a julho. As datas oficiais mudam a cada ano.'], ['Tem todo dia?', 'Não. Depende do frio, do vento sul e do peixe.'], ['Posso ajudar a puxar?', 'Pergunte a quem está na rede. Siga o que mandarem e deixe a passagem livre.'], ['Tem no restaurante?', 'Depende da pesca. Pergunte no dia pelo telefone ' + casa.telefone + '.']] },
      { tipo: 'links', titulo: 'Mais sobre a pesca', itens: [[`${casa.blog}/a-pesca-da-tainha-no-pantano-do-sul`, 'A pesca da tainha, no blog'], ['/historia', 'A história de Dona Zenaide'], ['/cozinha', 'O dicionário da mesa']] },
    ],
    chama: { titulo: 'Venha no frio também', texto: 'Tem moqueca, caldinho e a vista do mesmo jeito.', ...reservar },
  },
  {
    rota: 'camarao', nome: 'Todos os jeitos do camarão', resumo: 'Ao bafo, à grega, com catupiry ou na sequência.',
    titulo: 'Camarão no Pântano do Sul: todos os jeitos da casa', descricao: 'Sequência de camarão, alho e óleo, ao bafo, à milanesa, à grega, com catupiry, com abóbora e risoto: qual escolher.',
    h1: 'Camarão, de todos os jeitos', abre: 'É o pedido mais difícil de decidir. Esta página ajuda.', botoes: [[casa.cardapio, 'Ver preços de hoje']],
    blocos: [
      { tipo: 'lista', titulo: 'A sequência', intro: 'Tudo no mesmo pedido, para quem quer provar de uma vez:', itens: [['Isca de peixe', 'Para abrir.'], ['Camarão de três jeitos', 'O centro da sequência.'], ['Casquinha e bolinho de siri', 'Com bolinho de peixe junto.'], ['Filé ao molho de camarão', 'Meio almoço para fechar.']], fotos: [F.grelhado, F.camarao, F.petiscos] },
      { tipo: 'lista', titulo: 'Em porção', itens: [['Ao bafo', 'Cozido no próprio vapor. O sabor mais limpo.'], ['Alho e óleo', 'O clássico de mesa de praia.'], ['À milanesa', 'Empanado e crocante. Criança costuma gostar.'], ['No pastel', 'Só camarão ou camarão com queijo.']], fotos: [F.pasteis] },
      { tipo: 'quadro', titulo: 'No prato, para dois', itens: [['À grega', 'Três espetinhos de camarão com queijo, arroz à grega e fritas.'], ['Com abóbora', 'Arroz e pirão de peixe.'], ['Com catupiry', 'Arroz e fritas.'], ['Risoto', 'Fritas e pirão de peixe.'], ['Strogonoff', 'Arroz e batata palha.'], ['No molho do linguado', 'O peixe vem por baixo, com arroz, feijão e pirão.']] },
      { tipo: 'duvidas', titulo: 'Na hora de escolher', itens: [['Qual é o mais leve?', 'Ao bafo, sem fritura.'], ['A sequência serve quantas pessoas?', 'Pergunte ao garçom no dia. Se for a primeira visita, peça antes de escolher outros pratos.'], ['Alguém da mesa não come camarão. E aí?', 'Tem peixe, moqueca de garoupa, frango à milanesa e salada. <a href="/alergias">Em caso de alergia, leia esta página</a>.']] },
    ],
    chama: { titulo: 'Já escolheu?', texto: 'Se não, decide na mesa. O mar ajuda.', ...reservar },
  },
  {
    rota: 'criancas', nome: 'Com crianças', resumo: 'Prato kids, areia em frente e a melhor hora para vir.',
    titulo: 'Restaurante para ir com crianças no Pântano do Sul', descricao: 'Prato kids, petiscos que elas aceitam, areia na frente da mesa e dicas de horário para almoçar com crianças.',
    h1: 'Almoço com criança, sem correria', abre: 'Dona Zenaide criou oito filhos nesta praia. Criança aqui é de casa.',
    blocos: [
      { tipo: 'lista', titulo: 'O que elas comem', itens: [['Prato kids', 'Peito de frango, arroz, feijão, cenoura e tomate.'], ['Fritas e mandioca', 'Chegam antes e seguram a fome.'], ['Pastel de queijo', 'Para a mão pequena.'], ['Frango à milanesa', 'Com arroz, feijão e fritas. Dá para dividir entre irmãos.'], ['Picolé', 'Depois do almoço, de frente para o mar.']], fotos: [F.pasteis, F.prato, F.doce] },
      { tipo: 'quadro', titulo: 'Para a mesa dar certo', itens: [['Venha cedo', 'Antes do meio-dia a casa está mais calma e o prato sai mais rápido.'], ['Avise na reserva', 'Diga quantas crianças vêm e se há carrinho de bebê.'], ['Peça o delas primeiro', 'É só falar com quem atende.'], ['Traga uma troca de roupa', 'Areia e mar ficam logo ali.']] },
      { tipo: 'lista', titulo: 'Na areia', itens: [['Um adulto por perto', 'O restaurante fica na praia, sem cerca. Combine quem cuida enquanto os outros comem.'], ['Mar', 'Costuma ser calmo neste canto. Confira as bandeiras e entre junto.'], ['Sol', 'Entre 10h e 16h, chapéu, sombra e protetor.'], ['Caça ao desenho', 'Peça para acharem o cachorro de quepe na parede de fora.']], fotos: [F.historia] },
      { tipo: 'links', titulo: 'Para a família toda', itens: [['/grupos', 'Aniversário e mesa grande'], ['/alergias', 'Alergias e restrições'], ['/roteiro', 'Um dia inteiro na praia']] },
    ],
    chama: { titulo: 'Conte quantos pequenos vêm', texto: 'A equipe escolhe uma mesa melhor para vocês.', ...reservar },
  },
  {
    rota: 'alergias', nome: 'Alergias e restrições', resumo: 'O que avisar e quais pratos conversar com a cozinha.',
    titulo: 'Alergia a frutos do mar e restrições no Pedacinho do Céu', descricao: 'O que avisar antes de pedir, quais pratos não levam frutos do mar e por que a cozinha não garante ausência de traços.',
    h1: 'Alergia, intolerância ou só não gosta', abre: 'Diga antes de pedir. A cozinha trabalha com camarão, siri, lula, marisco e peixe o dia todo.',
    blocos: [
      { tipo: 'lista', titulo: 'Se a alergia é séria', itens: [['Ligue antes', `Fale com a equipe pelo ${casa.telefone} e explique o que não pode.`], ['Avise de novo na mesa', 'Quem atende leva o recado para a cozinha.'], ['Saiba do limite', 'É a mesma cozinha para tudo. Não dá para garantir que um prato não tenha traços de frutos do mar.'], ['Traga seu remédio', 'A vila fica no fim da estrada, então o socorro leva um tempo. Em emergência, ligue 192.']], fotos: [F.mariscos] },
      { tipo: 'quadro', titulo: 'Pratos sem frutos do mar na receita', itens: [['Frango à milanesa', 'Empanado. Leva farinha e ovo.'], ['Strogonoff de frango', 'Leva creme.'], ['Salada da casa', 'Alface, rúcula, beterraba, tomate, palmito, uva-passa, cenoura, milho e azeitona.'], ['Frango à passarinho', 'Porção para dividir.'], ['Fritas ou mandioca', 'Pergunte sobre o óleo, se a alergia for forte.'], ['Prato kids', 'Peito de frango, arroz, feijão, cenoura e tomate.']] },
      { tipo: 'duvidas', titulo: 'Perguntas comuns', itens: [['Tem prato vegetariano?', 'A salada da casa, fritas, mandioca e os pastéis de palmito e de queijo. Para montar um prato, converse com quem atende.'], ['O pirão leva peixe?', 'Leva. É caldo de peixe com farinha de mandioca. Peça sem, se for o caso.'], ['E glúten ou lactose?', 'Vários pratos levam farinha de trigo, queijo ou creme. Pergunte prato por prato: a receita pode mudar.'], ['Posso trocar um acompanhamento?', 'Pergunte na hora do pedido. Depende do prato e do movimento.']] },
    ],
    chama: { titulo: 'Escreva na reserva', texto: 'O campo de observação chega à equipe antes de você.', ...reservar },
  },
  {
    rota: 'reconstrucao', nome: 'O incêndio e a volta', resumo: 'Fevereiro de 2017 e quem ajudou a levantar a casa.',
    titulo: 'O incêndio de 2017 e a reconstrução do Pedacinho do Céu', descricao: 'Em fevereiro de 2017 o fogo levou o restaurante inteiro. Comunidade, clientes e família ajudaram Dona Zenaide a levantar tudo de novo.',
    h1: 'O ano em que tudo virou cinza', abre: 'E as mãos que levantaram a casa outra vez.',
    blocos: [
      { tipo: 'texto', partes: [
        { titulo: 'Fevereiro de 2017', textos: ['O fogo levou toda a estrutura do restaurante. Décadas de trabalho foram ao chão. Do que era da Capitã, sobrou parte do quepe.'], foto: F.zenaide, legenda: 'Dona Zenaide e o quepe de capitã.' },
        { titulo: 'Quem apareceu', textos: ['Vieram vizinhos, amigos, clientes, parentes e gente que nunca tinha se sentado ali. Uns com doação, outros com trabalho.', 'A família passou os dias na obra, lado a lado com os voluntários.'] },
        { titulo: 'A volta', textos: ['A casa foi refeita no mesmo canto da praia, com o deque de madeira de frente para o mar. As receitas voltaram com ela.'], foto: F.mural, legenda: 'O mural da Capitã no salão de hoje.' },
        { titulo: 'O que ficou', textos: ['Quem almoça aqui hoje senta num lugar que muita gente ajudou a construir. Se Dona Zenaide estiver no salão, peça para ela contar. Ela conta melhor.'] },
      ] },
      { tipo: 'links', titulo: 'Continue a história', itens: [['/historia', 'O quiosque, o nome e a Capitã'], [`${casa.blog}/a-historia-da-reconstrucao`, 'A reconstrução, no blog'], ['/tainha', 'A pescadora de tainha']] },
    ],
    chama: { titulo: 'Venha ver como ficou', texto: 'Todos os dias, das 10h às 23h, no canto da praia.', ...reservar },
  },
  {
    rota: 'perguntas', nome: 'Perguntas frequentes', resumo: 'Reserva, conta, chegada e tempo, em um lugar só.',
    titulo: 'Perguntas frequentes sobre o Pedacinho do Céu', descricao: 'Reserva, porções, preços, taxa, crianças, alergias, chuva e como chegar: respostas curtas para antes de sair de casa.',
    h1: 'Perguntas que ouvimos todo dia', abre: 'Não achou a sua? O telefone é ' + casa.telefone + '.',
    blocos: [
      { tipo: 'duvidas', titulo: 'Reserva', itens: [['Preciso reservar?', 'Não é obrigatório. No verão, nos fins de semana e em grupo, vale garantir a mesa.'], ['Quando a reserva está valendo?', 'Quando alguém da equipe confirmar, por e-mail ou pelo telefone que você deixou. Antes disso é um pedido.'], ['Como consulto ou cancelo?', 'Em <a href="/reservas">Reservas</a>, com o código e os 4 últimos números do telefone.'], ['Vou atrasar. O que faço?', `Ligue para ${casa.telefone}. Em dia cheio a mesa pode passar para outra pessoa.`], ['Dá para fazer aniversário?', 'Dá. Veja <a href="/grupos">quanto pedir e o que avisar</a>.']] },
      { tipo: 'duvidas', titulo: 'Comida e conta', itens: [['Os pratos servem quantas pessoas?', 'Duas. O individual sai por 60% do valor, menos os marcados com asterisco no cardápio digital.'], ['Onde vejo os preços?', `No <a href="${casa.cardapio}">cardápio digital</a>, o mesmo do QR Code da mesa.`], ['Cobra taxa de serviço?', 'Sim, 10%.'], ['Tem opção sem frutos do mar?', 'Tem frango, salada, fritas e mandioca. <a href="/alergias">Se for alergia, leia antes</a>.'], ['Que hora a cozinha fecha?', 'A casa fecha às 23h. Se for chegar no fim da noite, ligue antes.']] },
      { tipo: 'duvidas', titulo: 'Chegada', itens: [['Onde fica?', `${casa.rua}, em Florianópolis, a 30 km do centro. <a href="/contato">Mapa, carro e ônibus</a>.`], ['O acesso é bom para cadeira de rodas?', 'O restaurante está na areia. Ligue antes para a equipe orientar a melhor chegada e separar a mesa.'], ['E se chover?', 'Em chuva forte ou feriado, ligue antes de vir.'], ['Posso levar meu cachorro?', 'Pergunte pelo telefone antes de sair de casa.']] },
    ],
    chama: { titulo: 'Tudo certo?', texto: 'Então falta só escolher a hora.', ...reservar },
  },
];
