/* El cartel de cada punto: de quién es y, en una frase entera, qué ha pasado. Lo usa main.js al llegar el suceso «point».
   T son los textos (pto); c dice cómo se ve desde esta pantalla: { us, uno (1 contra 1), vs (dos en la misma pantalla, uno contra otro), yo (la última bola la dio quien juega), n (quién la dio), quien (a quién nombrar si gana) } */
export function cartel(e, c, T) {
  const que = e.end ? T.partido : e.game ? T.juego : T.punto, big = c.vs || (!c.us && c.uno) ? que[3](c.quien) : c.us ? que[c.uno ? 0 : 1] : que[2];
  if (e.why === 'boom') return [big, T.bomba[c.vs ? 2 : c.us ? 0 : 1]]; const k = e.ace && e.why === 'double' && e.rally < 2 ? 'ace' : e.why; if (!T.yo[k]) return [big, ''];
  return [big, c.yo && e.long && T.fuerza[k] ? T.fuerza[k] : c.yo ? T.yo[k] : T.el[k](c.n)];
}
