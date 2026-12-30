"""Las canciones de Palazoo. Uso: python3 canciones.py <carpeta de sonidos de Sonic Pi> <carpeta de salida> [canción…]
Notas por semicorcheas: «A4» empieza una nota, «-» la alarga y «.» es silencio."""
import sys, json
import numpy as np
import estudio as E
from estudio import Cancion, nota, muestra, palmada, charles, bombo


def linea(c, pista, voz, txt, compas, v=1.0, sube=0, largo=.92, pan=0.0, acento=(1, .82, .92, .82)):
    """Escribe una frase. voz(m, dur) devuelve el sonido."""
    t = txt.split(); assert len(t) % 16 == 0, (pista, len(t), txt)
    for i, k in enumerate(t):
        if k in '.-':
            continue
        j = i + 1
        while j < len(t) and t[j] == '-':
            j += 1
        c.pon(pista, voz(nota(k) + sube, round((j - i) * c.paso * largo, 4)), compas, i, v * acento[i % 4], pan)


def acorde(c, pista, voz, notas, compas, ritmo, v=1.0, largo=.9):
    """ritmo: lista de (paso, cuántos pasos dura, fuerza)."""
    for p, d, f in ritmo:
        for i, m in enumerate(notas):
            c.pon(pista, voz(m, round(d * c.paso * largo, 4)), compas, p + i * .02, v * f, (-.35, .3, -.15, .4, 0)[i % 5])


def golpes(c, pista, x, compas, dibujo, v=1.0, pan=0.0):
    """dibujo: 16 letras. «x» fuerte, «o» medio, «.» nada; un número del 2 al 4 es un redoble dentro del paso."""
    for i, k in enumerate(dibujo):
        if k == '.':
            continue
        if k in '234':
            for j in range(int(k)):
                c.pon(pista, x, compas, i + j / int(k), v * (.55 + .12 * j), pan)
        else:
            c.pon(pista, x, compas, i, v * (1 if k == 'x' else .55), pan)


def bombos(c, x, compas, dibujo, v=1.0, agacha=True):
    for i, k in enumerate(dibujo):
        if k != '.':
            c.bombo(x, compas, i, v * (1 if k == 'x' else .7), agacha)


def sube(c, compas, cuantos=1, v=1.0):
    d = cuantos * 16 * c.paso; c.pon('fx', E.subida(d), compas, 0, v)


def cae(c, compas, v=1.0):
    c.pon('fx', E.caida(1.5), compas, 0, v); c.pon('fx', muestra('drum_splash_hard', 0, 1.6, 900), compas, 0, v * .55)


def menu():
    """Portada: house cálido y con ritmo, para estar un rato sin cansarse."""
    c = Cancion(120, 32, .12); K = bombo(47, .9, .17, .3); H, HO = charles(.03, 8500), charles(.11, 7000); CL = palmada(.15)
    AC = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 67], [52, 55, 60, 62, 67], [50, 55, 59, 62, 64]]; R = ['A1', 'F1', 'C2', 'G1']
    G1 = 'E5 . . G5 . . A5 . . . G5 . E5 . . . D5 . . E5 . . G5 . . . E5 . D5 C5 . . E5 . . G5 . . A5 . . . C6 . B5 . . . A5 . . G5 . . E5 . . . D5 . E5 . . .'
    G2 = 'A5 . E5 . . C5 . E5 . . A5 . G5 . E5 . F5 . C5 . . A4 . C5 . . F5 . E5 . C5 . G5 . E5 . . C5 . E5 . . G5 . A5 . G5 . D5 . . E5 . . G5 . . B5 . . A5 . G5 .'
    for b in range(32):
        s, k = b // 8, b % 4; lleno, quieto = s in (1, 3), s == 2; r = R[k]; fin = b % 8 == 7
        if not quieto or b >= 20:
            bombos(c, K, b, 'x...x...x...x.o.' if fin else 'x...x...x...x...')
        golpes(c, 'caja', CL, b, '....x.......x...' if not quieto else '............x...', .9); golpes(c, 'caja', muestra('perc_snap', 0, .2), b, '....x..o....x..o' if lleno else '....x.......x...', .5)
        golpes(c, 'hat', H, b, 'o.x.o.x.o.x.o.x2' if lleno else 'o.o.o.o.o.o.o.o.', .8, .15)
        if lleno:
            golpes(c, 'hat', HO, b, '..x...x...x...x.', .8, -.1)
        golpes(c, 'perc', muestra('elec_wood', 2, .12), b, '...o..o....o..o.', .8, .5); golpes(c, 'perc', muestra('elec_plip', -3, .12), b, '.....o....o....o' if s else '................', .6, -.5)
        acorde(c, 'acordes', lambda m, d: E.pluma(m, d, 1500 if s == 0 else 2600, .2), AC[k], b, [(0, 2, 1), (3, 2, .8), (6, 2, .9), (10, 2, .85), (13, 2, .75)])
        if quieto or s == 0:
            acorde(c, 'fondo', E.colchon, AC[k][:4], b, [(0, 16, 1)])
        if s != 0 or b >= 4:
            linea(c, 'bajo', lambda m, d: E.bajo(m, d, 700, 1.3), {0: f'. . {r} . . . {r} . . . {r} . . {r} . .', 1: f'. . {r} . . . {r} . . . {r} . . {r} . .', 2: f'. . {r} . . . {r} . . . {r} . . D2 . .', 3: f'. . {r} . . . {r} . . . {r} . B1 . G1 .'}[k], b, 1, 12)
    for s, t, v in ((0, G1, .8), (1, G1, 1), (3, G1, 1)):
        for i in (0, 4):
            linea(c, 'canto', lambda m, d: E.pluma(m, d, 5200, .17, 'c'), t, s * 8 + i, v)
    for i in (0, 4):
        linea(c, 'marimba', E.marimba, G2, 16 + i, 1); linea(c, 'marimba', E.marimba, G2, 24 + i, .55, 12)
    for b in (8, 24):
        cae(c, b, .8); sube(c, b - 1, 1, .7)
    golpes(c, 'caja', muestra('sn_generic', 3, .18), 31, '........o.o.oo22', .5)
    return c.mezcla({'bombo': (-16, 0, 0, 0, 0), 'caja': (-20, 0, .16, 0, 160), 'hat': (-29, .25, .05, 0, 5000), 'perc': (-29, 0, .25, .25, 300), 'acordes': (-20.5, .6, .28, .1, 160), 'fondo': (-27, .7, .4, 0, 200), 'bajo': (-18, .55, 0, 0, 0), 'canto': (-20, .25, .3, .35, 300), 'marimba': (-20, .2, .3, .3, 250), 'fx': (-31, .3, .3, 0, 200)}, sala=1.5), c


def calle():
    """Calle: phonk de derrapes, con cencerro y 808 gordo. Azotea, feria y metro."""
    c = Cancion(142, 32); K = bombo(44, 1.2, .2, .45); CL = palmada(.13, 1.1); H, HO = charles(.022, 9000), charles(.1, 7500)
    A = 'F5 . . F5 . . Ab5 . . . F5 . C5 . Eb5 . F5 . . F5 . . Ab5 . . . Bb5 . Ab5 . Eb5 . Db5 . . Db5 . . F5 . . . Db5 . Ab4 . Bb4 . C5 . . C5 . . Eb5 . . . C5 . Eb5 . E5 .'
    B = 'F5 . F5 . Ab5 . . F5 . . C6 . . Bb5 . Ab5 F5 . F5 . Ab5 . . F5 . . Eb5 . . C5 . Eb5 Db5 . Db5 . F5 . . Db5 . . Ab5 . . F5 . Db5 C5 . C5 . E5 . . G5 . . C6 . Bb5 . G5 .'
    BJ = ['F1 - - F1 - - F1 - . . F1 - C2 - Eb1 -', 'F1 - - F1 - - F1 - . . Ab1 - F1 - Eb1 -', 'Db1 - - Db1 - - Db1 - . . Db1 - Ab1 - F1 -', 'C1 - - C1 - - C1 - . . C1 - G1 - E1 -']; AC = [[53, 56, 60], [53, 56, 60], [49, 53, 56], [48, 52, 55]]
    for b in range(32):
        s, k = b // 8, b % 4; medio = s == 2; fin = b % 8 == 7
        if medio:
            bombos(c, K, b, 'x.....x...x.....'); golpes(c, 'caja', CL, b, '........x.......'); golpes(c, 'caja', muestra('sn_dub', -1, .25), b, '........x.......', .6)
        else:
            bombos(c, K, b, 'x...x...x...x.o.' if fin else 'x...x...x...x...'); golpes(c, 'caja', CL, b, '....x.......x...'); golpes(c, 'caja', muestra('elec_mid_snare', 0, .2), b, '....x.......x..o', .5)
        golpes(c, 'hat', H, b, 'xoxoxoxoxoxoxo33' if fin else ('x.x.x.x.x.x.x.x.' if medio else 'xoxoxoxoxoxoxoxo'), .75, .2)
        if s in (1, 3):
            golpes(c, 'hat', HO, b, '..x...x...x...x.', .9, -.15)
        golpes(c, 'perc', muestra('drum_tom_lo_hard', -2, .3), b, '..............o.' if k == 3 else '................', .7, -.3); golpes(c, 'perc', muestra('perc_snap2', -2, .15), b, '.......o.......o', .7, .45)
        linea(c, 'bajo', lambda m, d: E.ocho(m, d, 0, .8, 3.2, .42), BJ[k], b, 1, 12, 1.0, 0, (1, .95, 1, .95)); acorde(c, 'fondo', lambda m, d: E.colchon(m, d, 900), AC[k], b, [(0, 16, 1)])
        if s == 3:
            acorde(c, 'golpe', lambda m, d: E.super(m, d, 3000, .12, .16, .004, .7), [m + 12 for m in AC[k]], b, [(0, 2, 1), (3, 2, .8), (6, 2, .9)])
    for s, t, u in ((0, A, 0), (1, A, 0), (2, B, 0), (3, A, 0)):
        for i in (0, 4):
            linea(c, 'cencerro', lambda m, d: E.cencerro(m, d, 3.0), t, s * 8 + i, 1, u)
    for i in (0, 4):
        linea(c, 'cencerro', lambda m, d: E.cencerro(m, d, 2.0), B, 24 + i, .4, 12, .9, .4)
    for b in (0, 8, 24):
        cae(c, b, .9)
    for b in (7, 23, 31):
        sube(c, b, 1, .9)
    c.pon('fx', muestra('vinyl_scratch', 0, .5), 15, 12, .7); c.pon('fx', muestra('vinyl_backspin', 0, .9), 23, 8, .5)
    return c.mezcla({'bombo': (-15, 0, 0, 0, 0), 'caja': (-19, 0, .14, 0, 180), 'hat': (-29, .15, .04, 0, 6000), 'perc': (-28, 0, .2, .1, 100), 'bajo': (-16, .8, 0, 0, 0), 'cencerro': (-17.5, .25, .22, .16, 350), 'fondo': (-29, .8, .5, 0, 180), 'golpe': (-25, .6, .3, 0, 250), 'fx': (-30, .2, .3, 0, 150)}, sala=1.2, vuelve=.13), c


def playa():
    """Playa: moombahton con marimba y percusión de madera. Playa, selva y puerto."""
    c = Cancion(108, 24, .06); K = bombo(48, 1, .19, .3); SN = muestra('sn_zome', 0, .22); H = charles(.028, 9000)
    AC = [[59, 62, 66, 69], [55, 59, 62, 66], [57, 62, 66, 69], [57, 61, 64, 69]]; R = ['B1', 'G1', 'D2', 'A1']
    A = 'F#5 . . E5 . . D5 . B4 . . D5 . . E5 . D5 . . B4 . . G4 . B4 . . D5 . E5 F#5 . A5 . . F#5 . . E5 . D5 . . E5 . . F#5 . E5 . . C#5 . . A4 . C#5 . E5 . F#5 . E5 .'
    B = 'B5 . F#5 . . D5 . . F#5 . . B5 . A5 F#5 . G5 . D5 . . B4 . . D5 . . G5 . F#5 D5 . F#5 . D5 . . A4 . . D5 . . F#5 . G5 A5 . E5 . C#5 . . A4 . . C#5 . E5 . A5 . G5 .'
    for b in range(24):
        s, k = b // 8, b % 4; r = R[k]; fin = b % 8 == 7
        bombos(c, K, b, 'x...x...x...x...'); golpes(c, 'caja', SN, b, '...x..x....x..x.' if not fin else '...x..x....x.xxx', .9); golpes(c, 'caja', palmada(.12, 1.2), b, '....x.......x...' if s else '................', .55)
        golpes(c, 'hat', H, b, 'o.xoo.xoo.xoo.xo', .8, .25); golpes(c, 'perc', muestra('drum_cowbell', 5, .12), b, 'x..o..x...o.x...' if s == 2 else '................', .45, .4)
        for m, d, p in (('tabla_na', 'x.....o...x.....', -.4), ('tabla_ghe4', '...o....o.....o.', .3), ('tabla_te1', '..o..o.o..o..o.o', .1)):
            golpes(c, 'perc', muestra(m, 0, .3), b, d, .8, p)
        linea(c, 'bajo', lambda m, d: E.ocho(m, d, 0, .5, 2.0, .4), f'{r} - - {r} - - {r} - . . . {r} - - {r} -', b, 1, 12, .95); acorde(c, 'acordes', lambda m, d: E.pluma(m, d, 2400, .15), AC[k], b, [(3, 2, .9), (6, 2, 1), (11, 2, .9), (14, 2, 1)])
        acorde(c, 'fondo', E.colchon, AC[k], b, [(0, 16, 1)])
    for s, t in ((0, A), (1, A), (2, B)):
        for i in (0, 4):
            linea(c, 'canto', E.marimba, t, s * 8 + i, 1)
            if s:
                linea(c, 'pluma', lambda m, d: E.pluma(m, d, 4600, .14, 'c'), A, s * 8 + i, .8 if s == 1 else 1)
    for b in (0, 8, 16):
        cae(c, b, .7)
    for b in (7, 15, 23):
        sube(c, b, 1, .7); c.pon('perc', muestra('drum_tom_hi_soft', 0, .3), b, 12, .8, -.3); c.pon('perc', muestra('drum_tom_mid_soft', 0, .3), b, 14, .9, .2)
    return c.mezcla({'bombo': (-16, 0, 0, 0, 0), 'caja': (-19, 0, .16, 0, 200), 'hat': (-30, .15, .04, 0, 6000), 'perc': (-24, 0, .16, .05, 90), 'bajo': (-17.5, .6, 0, 0, 0), 'acordes': (-21, .4, .3, .12, 200), 'fondo': (-28, .5, .4, 0, 220), 'canto': (-18, .1, .26, .22, 250), 'pluma': (-22.5, .2, .3, .3, 350), 'fx': (-31, .2, .3, 0, 200)}, sala=1.4), c


def hielo():
    """Hielo y neón: sintetizadores de los ochenta con empuje de ahora. Nieve y torre."""
    c = Cancion(118, 32); K = bombo(48, 1, .2, .35); SN = muestra('drum_snare_hard', -1, .28); H, HO = charles(.03, 8500), charles(.12, 7000)
    AC = [[60, 63, 67, 72], [56, 60, 63, 68], [58, 63, 67, 70], [58, 62, 65, 70]]; R = ['C2', 'Ab1', 'Eb2', 'Bb1']
    M = 'G5 - - - - - Eb5 - F5 - - G5 - - - - C6 - - - - - Bb5 - Ab5 - - G5 - - - - G5 - - - - - Eb5 - F5 - - G5 - - Bb5 - F5 - - - - - D5 - F5 - - - Eb5 - D5 -'
    N = 'Eb5 - - - - - F5 - G5 - - Eb5 - - - - C5 - - - - - Eb5 - F5 - - Eb5 - - - - G5 - - - - - Bb5 - G5 - - F5 - - Eb5 - D5 - - - - - F5 - Bb5 - - - G5 - F5 -'
    for b in range(32):
        s, k = b // 8, b % 4; r = R[k]; fin = b % 8 == 7; quieto = s == 2 and b < 20
        if not quieto:
            bombos(c, K, b, 'x...x...x...x...' if s else 'x.......x.o.....')
        golpes(c, 'caja', SN, b, '....x.......x...' if not fin else '....x.......x.xx', .9 if not quieto else .5); golpes(c, 'caja', palmada(.2, .9), b, '....x.......x...', .7)
        golpes(c, 'hat', H, b, 'x.o.x.o.x.o.x.oo', .7, .2)
        if s in (1, 3):
            golpes(c, 'hat', HO, b, '..x...x...x...x.', .7, -.2)
        linea(c, 'bajo', lambda m, d: E.bajo(m, d, 1300, 1.8), ' '.join([f'{r} .'] * 8) if s != 1 else ' '.join([f'{r} . {r} {r}'] * 4), b, 1, 0, .8)
        a = AC[k]; arp = [a[0], a[1], a[2], a[3], a[2], a[1], a[3], a[2]] * 2
        for i, m in enumerate(arp):
            c.pon('arpegio', E.pluma(m + 12, round(c.paso * .8, 4), 2200 + 1600 * np.sin(b / 32 * np.pi * 2) ** 2, .11), b, i, (.9, .6, .75, .6)[i % 4], (-.4, .4)[i % 2])
        acorde(c, 'fondo', lambda m, d: E.super(m, d, 2100 if s == 0 else 3200, .3, .15, .03), a, b, [(0, 15, 1)])
    for s, t, v in ((1, M, 1), (2, N, .9), (3, M, 1)):
        for i in (0, 4):
            linea(c, 'canto', lambda m, d: E.super(m, d, 6500, .22, .1, .006, .35), t, s * 8 + i, v, 0, .97)
    for i in (0, 4):
        linea(c, 'campana', E.campana, N, 24 + i, .6, 12); linea(c, 'campana', E.campana, 'G5 . . . . . . . Eb5 . . . . . . . C5 . . . . . . . Eb5 . . . . . . . G5 . . . . . . . Bb5 . . . . . . . F5 . . . . . . . D5 . . . . . . .', i, 1, 12)
    for b in (8, 24):
        cae(c, b); sube(c, b - 1, 1, .9)
    for i, m in enumerate(('hi', 'hi', 'mid', 'mid', 'lo', 'lo')):
        for b in (7, 23, 31):
            c.pon('caja', muestra(f'drum_tom_{m}_hard', 0, .35), b, 10 + i, .5, .5 - i * .2)
    return c.mezcla({'bombo': (-16, 0, 0, 0, 0), 'caja': (-18, 0, .4, 0, 150), 'hat': (-30, .15, .05, 0, 6000), 'bajo': (-18, .6, 0, 0, 0), 'arpegio': (-22, .3, .3, .3, 250), 'fondo': (-23, .65, .35, 0, 180), 'canto': (-18.5, .3, .32, .28, 280), 'campana': (-26, .1, .4, .35, 500), 'fx': (-31, .3, .3, 0, 200)}, sala=1.9), c


def liga():
    """Liga y en línea: house duro de estadio, con el bajo gruñendo y un estribillo grande."""
    c = Cancion(126, 32); K = bombo(48, 1.2, .18, .5); CL = palmada(.15); H, HO = charles(.028, 9000), charles(.12, 7200); g = lambda ab, vu: (lambda m, d: E.grun(m, d, ab, vu))
    AC = [[62, 65, 69, 74], [58, 62, 65, 70], [57, 60, 65, 69], [55, 60, 64, 67]]; R = ['D2', 'Bb1', 'F1', 'C2']
    D1 = ['. . D2 . . D2 F2 . . . D2 . G2 . Ab2 G2', '. . D2 . . D2 F2 . . . C2 . D2 . F2 .', '. . D2 . . D2 F2 . . . D2 . G2 . Ab2 G2', '. . C3 . . Ab2 G2 . . . F2 . D2 . C2 .']
    M = 'A5 - - F5 - - D5 - - - E5 - F5 - - - D5 - - F5 - - A5 - - - G5 - F5 - - - C6 - - A5 - - F5 - - - G5 - A5 - - - G5 - - E5 - - C5 - - - E5 - G5 - A5 -'
    for b in range(32):
        s, k = b // 8, b % 4; fin = b % 8 == 7; r = R[k]; coro = s == 2
        bombos(c, K, b, 'x...x...x...x...' if not (b % 16 == 15) else 'x...x...x.......'); golpes(c, 'caja', CL, b, '....x.......x...'); golpes(c, 'caja', muestra('elec_hi_snare', 0, .16), b, '....x..o....x...' if not fin else '....x..ox.x.xx22', .5)
        golpes(c, 'hat', HO, b, '..x...x...x...x.', 1, -.1); golpes(c, 'hat', H, b, 'xoxoxoxoxoxoxoxo' if s else 'x.o.x.o.x.o.x.o.', .55, .25)
        golpes(c, 'perc', muestra('drum_cowbell', -2, .1), b, '...x..x...x..x..' if s in (1, 3) else '................', .5, .35); golpes(c, 'perc', muestra('elec_fuzz_tom', 0, .2), b, '..........o..o..' if k == 1 else '................', .9, -.35)
        if not coro:
            linea(c, 'grun', g(1700 if k % 2 else 1300, 1 if s == 0 else 2), D1[k], b, 1, 0, 1.05, 0, (1, 1, 1, 1))
            if k == 1 or s == 3:
                acorde(c, 'golpe', E.metal, [50, 53, 57, 62], b, [(0, 1, 1), (3, 1, .8)] if s else [(8, 1, .8)])
        else:
            linea(c, 'bajo', lambda m, d: E.bajo(m, d, 900, 1.5), f'. . {r} {r} . . {r} {r} . . {r} {r} . . {r} {r}', b, 1, 0, .85); acorde(c, 'coro', lambda m, d: E.super(m, d, 6200, .14, .16, .004, .35), AC[k], b, [(0, 3, 1), (3, 3, .9), (6, 4, 1), (10, 3, .9), (13, 3, .95)])
    for i in (0, 4):
        linea(c, 'canto', lambda m, d: E.super(m, d, 7500, .2, .09, .005, .3), M, 16 + i, 1, 0, .95); linea(c, 'canto', lambda m, d: E.pluma(m, d, 5600, .16, 'c'), M, 24 + i, .8)
    for b in (0, 8, 16, 24):
        cae(c, b, .9)
    for b in (7, 15, 23, 31):
        sube(c, b, 1, 1)
    c.pon('fx', muestra('misc_cineboom', 0, 2.2), 16, 0, .8)
    return c.mezcla({'bombo': (-15, 0, 0, 0, 0), 'caja': (-19, 0, .15, 0, 180), 'hat': (-27.5, .3, .05, 0, 5500), 'perc': (-28, 0, .15, .1, 150), 'grun': (-16.5, .8, .06, 0, 0), 'golpe': (-21, .3, .25, .15, 180), 'bajo': (-18, .8, 0, 0, 0), 'coro': (-18, .75, .3, 0, 200), 'canto': (-19, .4, .3, .28, 300), 'fx': (-29, .2, .3, 0, 120)}, sala=1.4, vuelve=.14), c


def jefe():
    """Jefes: drum and bass oscuro y rápido."""
    c = Cancion(174, 48); K = bombo(52, 1.1, .13, .5); SN = muestra('drum_snare_hard', 2, .22); S2 = muestra('sn_dolf', 0, .2); H, R = charles(.022, 9000), muestra('drum_cymbal_soft', 0, .5, 3000)
    BJ = ['E1 - - - - - - - - - E1 - - - G1 -', 'E1 - - - - - - - - - F1 - - - - -', 'C1 - - - - - - - - - C1 - - - E1 -', 'D1 - - - - - - - F1 - - - D1 - - -']; AC = [[52, 55, 59, 64], [52, 55, 59, 65], [48, 52, 55, 60], [50, 53, 57, 62]]
    M = 'E5 - - - - - G5 - - - - - B5 - - - A5 - - - - - G5 - F5 - - - - - - - E5 - - - - - G5 - - - - - C6 - - - B5 - - - A5 - - - F5 - - - A5 - - -'
    AR = [[64, 71, 76, 79], [64, 71, 77, 76], [60, 67, 72, 76], [62, 69, 74, 77]]
    for b in range(48):
        s, k = b // 16, b % 4; fin = b % 8 == 7; med = s == 1 and b % 16 < 8
        if med:
            bombos(c, K, b, 'x.........o.....' if b % 2 == 0 else 'x.....o.........'); golpes(c, 'caja', SN, b, '........x.......'); golpes(c, 'hat', H, b, 'x.o.x.o.x.o.x.22', .7, .2)
        else:
            bombos(c, K, b, 'x.........x.....' if not fin else 'x.....x...x...x.'); golpes(c, 'caja', SN, b, '....x.......x...'); golpes(c, 'caja', S2, b, '.......o.o.....o' if b % 2 else '.......o......o.', .4); golpes(c, 'hat', H, b, 'x.xox.xox.xox.xo', .8, .2); golpes(c, 'hat', R, b, 'x...x...x...x...', .5, -.2)
        linea(c, 'bajo', lambda m, d: E.reese(m, d, 800 if med else 1200), BJ[k], b, 1, 12, 1, 0, (1, 1, 1, 1)); acorde(c, 'fondo', lambda m, d: E.colchon(m, d, 1300), AC[k], b, [(0, 16, 1)])
        if s != 1 or not med:
            acorde(c, 'golpe', E.metal, AC[k][:3], b, [(0, 2, 1), (6, 2, .8)] if k % 2 == 0 else [(3, 2, .9), (10, 3, 1)])
        for i in range(16):
            c.pon('arpegio', E.pluma(AR[k][(i * 3) % 4], round(c.paso, 4), 2600, .09), b, i, (.9, .55, .7, .55)[i % 4], (-.45, .45)[i % 2])
    for b in (16, 20, 24, 28, 32, 36, 40, 44):
        linea(c, 'canto', lambda m, d: E.super(m, d, 4200 if b < 24 else 6500, .3, .14, .01), M, b, .75 if b < 24 else 1, 0, .98)
    for b in (0, 24, 32):
        cae(c, b)
    for b in (15, 22, 31, 47):
        sube(c, b, 1, 1)
    c.pon('fx', muestra('misc_cineboom', 0, 2.4), 16, 0, 1)
    return c.mezcla({'bombo': (-16, 0, 0, 0, 0), 'caja': (-16.5, 0, .16, 0, 150), 'hat': (-28, .1, .04, 0, 5000), 'bajo': (-16.5, .7, 0, 0, 0), 'golpe': (-20.5, .4, .3, .12, 180), 'fondo': (-28, .6, .5, 0, 200), 'arpegio': (-24, .3, .3, .2, 300), 'canto': (-20, .3, .4, .25, 250), 'fx': (-29, .2, .3, 0, 120)}, sala=1.7, vuelve=.1), c


def metro():
    """Metro y cañón: trap con metales y campanas."""
    c = Cancion(146, 32); K = bombo(45, 1.1, .16, .4); CL = palmada(.17); SN = muestra('sn_generic', 0, .25); H, HO = charles(.02, 9500), charles(.13, 7500)
    A = 'C#4 - . C#4 - . E4 - . . C#4 - G#3 - B3 - C#4 - . C#4 - . F#4 - . . E4 - D#4 - B3 - A3 - . A3 - . C#4 - . . A3 - E4 - C#4 - G#3 - . G#3 - . C4 - . . D#4 - C4 - G#3 -'
    B = 'G#5 . . . E5 . . . C#5 . . E5 . . D#5 . G#5 . . . E5 . . . F#5 . . E5 . . D#5 . A5 . . . E5 . . . C#5 . . E5 . . A5 . G#5 . . . D#5 . . . C5 . . D#5 . . G#5 .'
    BJ = ['C#1 - - - - - C#1 - - - C#1 - - - B0 -', 'C#1 - - - - - C#1 - - - E1 - - - D#1 -', 'A0 - - - - - A0 - - - A0 - - - C#1 -', 'G#0 - - - - - G#0 - - - G#0 - C1 - D#1 -']; AC = [[49, 52, 56], [49, 52, 56], [45, 52, 57], [44, 51, 56]]
    HH = ['x.x.x.x.x.x.x.33', 'x.x.xxx.x.x.x.x.', 'x.x.x.x.x.4.x.x.', 'x.xxx.x.33x.x.44']
    for b in range(32):
        s, k = b // 8, b % 4; vacio = s == 2 and b < 20
        if not vacio:
            bombos(c, K, b, ('x.....x...x.....', 'x.....x....x..x.', 'x.....x...x.....', 'x..x..x...x.x...')[k])
        golpes(c, 'caja', CL, b, '........x.......'); golpes(c, 'caja', SN, b, '........x.......' if b % 8 != 7 else '........x..xx.xx', .6); golpes(c, 'hat', H, b, HH[k] if s else 'x.x.x.x.x.x.x.x.', .85, .2)
        golpes(c, 'hat', HO, b, '......x.........' if b % 2 else '................', .8, -.2); golpes(c, 'perc', muestra('perc_snap', 0, .15), b, '....o.......o..o', .8, .4); golpes(c, 'perc', muestra('elec_blip2', 0, .12), b, '..o....o......o.' if s == 1 else '................', .5, -.5)
        linea(c, 'bajo', lambda m, d: E.ocho(m, d, 0, .9, 2.8, .6), BJ[k], b, .5 if vacio else 1, 12, 1.0, 0, (1, 1, 1, 1))
        acorde(c, 'fondo', lambda m, d: E.colchon(m, d, 1000), [m + 12 for m in AC[k]], b, [(0, 16, 1)])
    for s in (0, 1, 3):
        for i in (0, 4):
            linea(c, 'metal', E.metal, A, s * 8 + i, 1); linea(c, 'metal', E.metal, A, s * 8 + i, .55, 12, .85)
    for s in (1, 2, 3):
        for i in (0, 4):
            linea(c, 'campana', lambda m, d: E.campana(m, d, .6), B, s * 8 + i, 1 if s == 2 else .7)
    for b in (0, 8, 24):
        cae(c, b)
    for b in (7, 23, 31):
        sube(c, b, 1, .9)
    return c.mezcla({'bombo': (-16, 0, 0, 0, 0), 'caja': (-18, 0, .2, 0, 180), 'hat': (-27, .1, .04, 0, 6000), 'perc': (-28, 0, .25, .2, 200), 'bajo': (-15.5, .6, 0, 0, 0), 'metal': (-18, .25, .28, .1, 130), 'campana': (-20.5, .1, .4, .3, 350), 'fondo': (-28, .5, .5, 0, 200), 'fx': (-30, .2, .3, 0, 150)}, sala=1.6, vuelve=.12), c


TODAS = {f.__name__: f for f in (menu, calle, playa, hielo, metro, liga, jefe)}
if __name__ == '__main__':
    E.MUESTRAS, sal = sys.argv[1], sys.argv[2]
    for k in sys.argv[3:] or TODAS:
        x, c = TODAS[k](); kb = E.guarda(x, f'{sal}/{k}'); print(json.dumps({'c': k, 's': round(c.n / E.SR, 5), 'bpm': c.bpm, 'KB': kb // 1000, 'LUFS': round(float(E.pesa(x)), 1), 'pico': round(float(np.abs(x).max()), 2), 'costura': round(float(np.abs(x[0] - x[-1]).max()), 3), 'niveles': {a: round(float(b), 1) for a, b in c.niveles.items()}}), flush=True)
