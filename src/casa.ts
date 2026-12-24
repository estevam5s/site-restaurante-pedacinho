// Tudo que muda no dia a dia do restaurante fica aqui.
export const casa = {
  nome: 'Bar e Restaurante Pedacinho do Céu',
  telefone: '(48) 3237-7280',
  tel: '+554832377280',
  whats: '554832377280',
  email: 'restpedacinhodoceu@gmail.com',
  rua: 'Praia do Pântano do Sul, 430',
  bairro: 'Pântano do Sul, Florianópolis, SC',
  abre: '10:00',
  fecha: '23:00',
  blog: 'https://blog.restpedacinhodoceu.com.br',
  cardapio: 'https://cardapio.restpedacinhodoceu.com.br',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Restaurante%20Pedacinho%20do%20C%C3%A9u%2C%20Pantano%20do%20Sul%2C%20Florian%C3%B3polis',
  instagram: 'https://www.instagram.com/pedacinhodoceurestaurante/',
  facebook: 'https://www.facebook.com/restaurantepedacinho',
};
export const zap = (texto: string) => `https://wa.me/${casa.whats}?text=${encodeURIComponent(texto)}`;
