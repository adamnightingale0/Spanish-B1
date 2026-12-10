# Ortografía: the spelling and pronunciation points of each unit that can be checked in writing.
# Accents always count here (strict marking whatever the accent setting); choice items compare
# the option exactly, so capitals, commas and ¿? matter. Built into content/ortografia/ortografia.json.
UNIT = 'ortografia'
MAY = 'orto-mayusculas'; DIS = 'orto-disyuntivas'; TON = 'orto-silaba-tonica'; COMA = 'orto-coma'
DIA = 'orto-tilde-diacritica'; SON = 'orto-mismo-sonido'; DP = 'orto-dos-puntos'; INT = 'orto-interrogativos'
GJ = 'orto-g-j'; BV = 'orto-b-v'
BIEN = 'Elige la frase bien escrita.'
ITEMS = [
 # Unit 1 · mayúsculas y minúsculas
 c(MAY, 1, BIEN, ['El Lunes empiezo las clases de Alemán.', 'El lunes empiezo las clases de alemán.', 'El lunes empiezo las clases de Alemán.'], 'El lunes empiezo las clases de alemán.', 'Days of the week and languages are lower case in Spanish.', 'Monday, German → el lunes, el alemán', unit=1),
 c(MAY, 1, BIEN, ['Nací el 12 de Octubre de 1995.', 'Nací el 12 de octubre de 1995.', 'Nací el 12 De Octubre de 1995.'], 'Nací el 12 de octubre de 1995.', 'Months are lower case.', 'en marzo, en agosto', unit=1),
 c(MAY, 1, BIEN, ['Mi compañera de piso es Italiana y habla Inglés.', 'Mi Compañera de piso es italiana y habla inglés.', 'Mi compañera de piso es italiana y habla inglés.'], 'Mi compañera de piso es italiana y habla inglés.', 'Nationalities and languages are lower case.', 'un chico francés, el español', unit=1),
 c(MAY, 1, BIEN, ['En verano vamos siempre a Cádiz.', 'En Verano vamos siempre a cádiz.', 'En verano vamos siempre a cádiz.'], 'En verano vamos siempre a Cádiz.', 'Seasons are lower case; place names take a capital.', 'en invierno, en Granada', unit=1),
 c(MAY, 2, BIEN, ['He leído «Cien Años De Soledad».', 'He leído «Cien años de soledad».', 'He leído «cien años de soledad».'], 'He leído «Cien años de soledad».', 'In titles of books and films, only the first word (and names) take a capital.', '«El laberinto del fauno»', unit=1),
 c(MAY, 1, BIEN, ['Los Españoles suelen cenar muy tarde.', 'Los españoles suelen cenar muy tarde.', 'los españoles suelen cenar muy tarde.'], 'Los españoles suelen cenar muy tarde.', 'Nationalities are lower case, also as nouns; the first word of a sentence takes a capital.', 'los ingleses, las italianas', unit=1),
 c(MAY, 2, BIEN, ['El Rey visitó Sevilla el Martes.', 'El rey visitó Sevilla el martes.', 'El rey visitó sevilla el martes.'], 'El rey visitó Sevilla el martes.', 'Titles and jobs (rey, presidente, ministra) are lower case; cities take a capital.', 'la presidenta del Gobierno', unit=1),
 c(MAY, 2, BIEN, ['Trabajo en la Universidad de Sevilla, en la calle San Fernando.', 'Trabajo en la universidad de Sevilla, en la Calle San Fernando.', 'Trabajo en la Universidad de sevilla, en la calle san Fernando.'], 'Trabajo en la Universidad de Sevilla, en la calle San Fernando.', 'Institutions take capitals; the word calle (avenida, plaza) is lower case, the street name is not.', 'la plaza Nueva, el Ministerio de Sanidad', unit=1),

 # Unit 2 · interrogativas disyuntivas (¿…o…?)
 c(DIS, 1, 'Elige la pregunta bien escrita.', ['¿Vienes al cine, o te quedas en casa?', '¿Vienes al cine o te quedas en casa?', 'Vienes al cine o te quedas en casa?'], '¿Vienes al cine o te quedas en casa?', 'An either/or question is one question: ¿ at the start, ? at the end, no comma before o.', '¿Té o café?', unit=2),
 c(DIS, 1, 'Elige la pregunta bien escrita.', ['¿Lo quieres con leche o sin leche?', '¿Lo quieres con leche? o ¿sin leche?', 'Lo quieres con leche o sin leche?'], '¿Lo quieres con leche o sin leche?', 'One ¿ and one ? around the whole question; the opening ¿ is never left out.', '¿Vamos en coche o en tren?', unit=2),
 g(DIS, 1, 'Llegaremos dentro de siete ___ ocho días.', 'u', 'o becomes u before a word starting with o- or ho-: siete u ocho.', 'mujeres u hombres', unit=2),
 g(DIS, 1, '¿Te quedas con uno ___ otro?', 'u', 'o becomes u before o-: uno u otro.', 'ayer u hoy', unit=2),
 g(DIS, 2, 'En la reunión estaban todos: padres ___ hijos.', 'e', 'y becomes e before a word starting with i- or hi-: padres e hijos.', 'Francia e Italia (but agua y hielo)', unit=2),
 c(DIS, 2, BIEN, ['Tardaré 2 ó 3 días en contestarte.', 'Tardaré 2 o 3 días en contestarte.', 'Tardaré 2 u 3 días en contestarte.'], 'Tardaré 2 o 3 días en contestarte.', 'o between numbers no longer takes an accent; u is only for words starting with o-.', '10 o 12 personas', unit=2),
 c(DIS, 2, 'Elige la pregunta bien escrita.', ['¿Eres de Sevilla o de Huelva?', '¿Eres de Sevilla u de Huelva?', '¿Eres de Sevilla ó de Huelva?'], '¿Eres de Sevilla o de Huelva?', 'Huelva starts with hue-, not with an o sound, so o stays o; o never takes an accent.', '¿Sevilla u Oviedo?', unit=2),
 e(DIS, 2, '¿Prefieres ir a la playa *ó* a la montaña?', ['o'], 'The conjunction o has no accent.', '¿Playa o montaña?', unit=2),

 # Unit 3 · la sílaba tónica y la tilde
 g(TON, 1, 'Hay un ___ (arbol) enorme en el patio.', 'árbol', 'Stress on the second-to-last syllable (llana) ending in -l, not a vowel, -n or -s → accent: ár-bol.', 'fácil, lápiz', unit=3),
 g(TON, 1, 'Este ejercicio es muy ___ (facil).', 'fácil', 'Llana ending in -l → accent: fá-cil.', 'difícil, útil', unit=3),
 g(TON, 1, 'Me encanta la ___ (musica) clásica.', 'música', 'Stress on the third-to-last syllable (esdrújula) → always an accent: mú-si-ca.', 'rápido, teléfono', unit=3),
 g(TON, 2, 'Mañana tengo dos ___ (examenes).', 'exámenes', 'exa-men is llana ending in -n (no accent), but e-xá-me-nes is esdrújula → accent.', 'joven → jóvenes', unit=3),
 g(TON, 2, 'Los ___ (jovenes) de mi barrio juegan al fútbol en la plaza.', 'jóvenes', 'jó-ve-nes is esdrújula → accent (joven has none).', 'examen → exámenes', unit=3),
 g(TON, 2, 'En la fiesta pusieron ___ (canciónes) de los años ochenta.', 'canciones', 'can-ción is aguda ending in -n (accent), but can-cio-nes is llana ending in -s → no accent.', 'avión → aviones', unit=3),
 g(TON, 1, 'Mi hermano vive en ___ (Paris) desde hace dos años.', 'París', 'Pa-rís is aguda (stress on the last syllable) ending in -s → accent.', 'inglés, autobús', unit=3),
 c(TON, 1, '¿Qué palabra está bien escrita?', ['exámen', 'examen', 'éxamen'], 'examen', 'e-xa-men: llana ending in -n → no accent.', 'joven, imagen', unit=3),
 c(TON, 1, '¿Qué palabra está bien escrita?', ['relój', 'reloj', 'réloj'], 'reloj', 're-loj: aguda ending in -j (not a vowel, -n or -s) → no accent.', 'pared, feliz', unit=3),

 # Unit 4 · la coma
 c(COMA, 1, BIEN, ['Los vecinos del tercero, han vuelto de vacaciones.', 'Los vecinos del tercero han vuelto de vacaciones.'], 'Los vecinos del tercero han vuelto de vacaciones.', 'Never put a comma between the subject and its verb, even when the subject is long.', 'Mis amigos de la universidad vienen mañana.', unit=4),
 c(COMA, 1, BIEN, ['Quería ir a la fiesta pero, estaba muy cansado.', 'Quería ir a la fiesta, pero estaba muy cansado.', 'Quería ir a la fiesta, pero, estaba muy cansado.'], 'Quería ir a la fiesta, pero estaba muy cansado.', 'Comma before pero (and aunque), not after it.', 'Es caro, aunque merece la pena.', unit=4),
 c(COMA, 1, BIEN, ['Sin embargo no llegó a tiempo.', 'Sin embargo, no llegó a tiempo.', 'Sin embargo no, llegó a tiempo.'], 'Sin embargo, no llegó a tiempo.', 'A comma follows connectors such as sin embargo, además or por lo tanto at the start of a sentence.', 'Además, es muy barato.', unit=4),
 c(COMA, 1, BIEN, ['Compré pan, leche, y huevos.', 'Compré pan, leche y huevos.', 'Compré pan leche y huevos.'], 'Compré pan, leche y huevos.', 'Commas separate items in a list, but no comma before the final y.', 'rojo, verde y azul', unit=4),
 c(COMA, 2, BIEN, ['Gracias Pedro por tu ayuda.', 'Gracias, Pedro, por tu ayuda.', 'Gracias, Pedro por tu ayuda.'], 'Gracias, Pedro, por tu ayuda.', 'The name of the person you speak to goes between commas.', 'Hola, Ana. / Mira, Juan, esto es lo que pasa.', unit=4),
 c(COMA, 1, BIEN, ['Ana ven aquí un momento.', 'Ana, ven aquí un momento.', 'Ana, ven, aquí un momento.'], 'Ana, ven aquí un momento.', 'The name of the person you call is followed by a comma.', 'Chicos, a cenar.', unit=4),
 c(COMA, 2, BIEN, ['Mi hermana, que vive en Londres, viene en Navidad.', 'Mi hermana que vive en Londres, viene en Navidad.', 'Mi hermana, que vive en Londres viene en Navidad.'], 'Mi hermana, que vive en Londres, viene en Navidad.', 'Extra information goes between two commas: open one, close the other.', 'Sevilla, que es mi ciudad, es preciosa.', unit=4),
 c(COMA, 2, BIEN, ['Cuando llegué a casa, me duché.', 'Cuando llegué a casa me, duché.', 'Cuando, llegué a casa me duché.'], 'Cuando llegué a casa, me duché.', 'When a time clause comes first, a comma can separate it from the main clause.', 'Si llueve, nos quedamos.', unit=4),

 # Unit 5 · la tilde diacrítica
 g(DIA, 1, '___ (Tu / Tú) hermano es muy simpático.', 'Tu', 'tu = your (no accent); tú = you.', 'Tú eres muy simpático.', unit=5),
 g(DIA, 1, 'Este regalo es para ___ (mi / mí).', 'mí', 'mí = me after a preposition; mi = my.', 'mi regalo', unit=5),
 g(DIA, 1, 'No ___ (se / sé) dónde he dejado las llaves.', 'sé', 'sé = I know; se = pronoun.', 'Se llama Ana.', unit=5),
 g(DIA, 1, '¿Quieres un ___ (te / té) con limón?', 'té', 'té = tea; te = you (pronoun).', 'Te quiero.', unit=5),
 g(DIA, 2, 'Le pregunté si venía a la fiesta y me dijo que ___ (si / sí).', 'sí', 'sí = yes; si = if.', 'Si quieres, vamos.', unit=5),
 g(DIA, 2, 'Quiero que me ___ (de / dé) una respuesta hoy.', 'dé', 'dé = give (subjunctive of dar); de = of / from.', 'la casa de Ana', unit=5),
 g(DIA, 1, '___ (El / Él) no sabe nada del problema.', 'Él', 'él = he; el = the.', 'El problema es serio.', unit=5),
 c(DIA, 1, BIEN, ['Necesito mas tiempo para terminar.', 'Necesito más tiempo para terminar.'], 'Necesito más tiempo para terminar.', 'más = more (with an accent).', 'más o menos', unit=5),
 e(DIA, 2, 'Este libro es para *tí*.', ['ti'], 'ti never takes an accent: there is no other ti to tell it apart from.', 'para mí, para ti', unit=5),

 # Unit 6 · mismo sonido, distintas letras (c/qu, z/c, g/gu, gü)
 g(SON, 1, 'Ayer ___ (buscar, yo) piso todo el día.', 'busqué', 'c → qu before e to keep the /k/ sound: busqué.', 'sacar → saqué', unit=6),
 g(SON, 1, 'La semana pasada ___ (empezar, yo) un curso de cocina.', 'empecé', 'z → c before e: empecé.', 'organizar → organicé', unit=6),
 g(SON, 1, 'Anoche ___ (llegar, yo) muy tarde a casa.', 'llegué', 'g → gu before e to keep the hard g: llegué.', 'pagar → pagué', unit=6),
 g(SON, 1, 'Tengo tres ___ (lápiz, plural) en la mochila.', 'lápices', 'z → c before e: lápiz → lápices.', 'luz → luces, vez → veces', unit=6),
 g(SON, 2, 'Me da mucha ver___enza hablar en público.', 'gü', 'gü: the u is pronounced before e, so it needs a diaeresis.', 'pingüino, bilingüe', unit=6),
 g(SON, 2, 'Es importante que ___ (practicar, vosotros) todos los días.', 'practiquéis', 'c → qu before e: practiquéis.', 'tocar → toquéis', unit=6),
 g(SON, 1, 'El mes pasado ___ (pagar, yo) el alquiler con retraso.', 'pagué', 'g → gu before e: pagué.', 'jugar → jugué', unit=6),
 g(SON, 1, 'En la playa vimos dos ___ (pez, plural) enormes.', 'peces', 'z → c before e: pez → peces.', 'voz → voces', unit=6),
 c(SON, 2, BIEN, ['Quiero que lo averigües.', 'Quiero que lo averigues.', 'Quiero que lo averiges.'], 'Quiero que lo averigües.', 'averiguar: the u keeps sounding before e, so it takes a diaeresis: averigües.', 'averigüé', unit=6),

 # Unit 7 · los dos puntos
 c(DP, 1, 'Elige el comienzo correcto de un correo a una amiga.', ['Querida Ana, ¿qué tal estás?', 'Querida Ana: ¿Qué tal estás?', 'Querida Ana; ¿qué tal estás?'], 'Querida Ana: ¿Qué tal estás?', 'In Spanish, a letter greeting ends with a colon (not a comma, as in English), and the text starts with a capital.', 'Hola, Juan:', unit=7),
 c(DP, 1, 'Elige el comienzo correcto de una carta formal.', ['Estimado señor García: Le escribo para…', 'Estimado señor García, le escribo para…', 'Estimado señor García. le escribo para…'], 'Estimado señor García: Le escribo para…', 'Formal greeting + colon; the letter then starts with a capital.', 'Estimada señora:', unit=7),
 c(DP, 1, BIEN, ['Mi madre me dijo: «No llegues tarde».', 'Mi madre me dijo, «No llegues tarde».', 'Mi madre me dijo: «no llegues tarde».'], 'Mi madre me dijo: «No llegues tarde».', 'A colon introduces someone\'s exact words, and the quotation starts with a capital.', 'Pensé: «Ya es tarde».', unit=7),
 c(DP, 1, BIEN, ['Para el viaje necesitas tres cosas: pasaporte, dinero y paciencia.', 'Para el viaje necesitas tres cosas, pasaporte, dinero y paciencia.', 'Para el viaje necesitas: tres cosas pasaporte, dinero y paciencia.'], 'Para el viaje necesitas tres cosas: pasaporte, dinero y paciencia.', 'A colon introduces a list that has been announced (tres cosas: …).', 'Hay dos opciones: quedarse o irse.', unit=7),
 c(DP, 2, BIEN, ['Necesito: pan, leche y huevos.', 'Necesito pan, leche y huevos.'], 'Necesito pan, leche y huevos.', 'No colon between a verb and its object: the list follows the verb directly.', 'Compré pan, leche y huevos.', unit=7),
 c(DP, 2, BIEN, ['Te lo diré claramente: no puedo prestarte el dinero.', 'Te lo diré claramente: No puedo prestarte el dinero.'], 'Te lo diré claramente: no puedo prestarte el dinero.', 'After a colon inside a sentence, carry on in lower case (capitals only after a greeting or before a quotation).', 'Lo tengo claro: me quedo.', unit=7),
 c(DP, 2, 'Elige el comienzo correcto de un correo informal.', ['Hola, Juan: Te escribo porque…', 'Hola Juan, te escribo porque…', 'Hola Juan; Te escribo porque…'], 'Hola, Juan: Te escribo porque…', 'Comma before the name you greet, colon after the greeting, capital to start the text.', 'Querido Pablo:', unit=7),

 # Unit 9 · qué / que, cómo / como… (preguntas eco)
 g(INT, 1, 'No sé ___ (donde / dónde) he dejado el móvil.', 'dónde', 'Indirect question (No sé…) → dónde with an accent.', 'Vivo donde vivía mi abuela.', unit=9),
 g(INT, 1, 'Te llamo ___ (cuando / cuándo) salga del trabajo.', 'cuando', 'cuando links two clauses here (it isn\'t a question) → no accent.', '¿Cuándo sales?', unit=9),
 g(INT, 1, '¿___ (Como / Cómo) se dice «window» en español?', 'Cómo', 'Direct question → cómo with an accent.', 'Hazlo como quieras.', unit=9),
 g(INT, 1, 'Creo ___ (que / qué) va a llover.', 'que', 'que joining two clauses → no accent.', '¿Qué crees?', unit=9),
 g(INT, 1, '¡___ (Que / Qué) calor hace hoy!', 'Qué', 'Exclamations take an accent: ¡Qué…!', '¡Cuánta gente!', unit=9),
 g(INT, 2, '—¿Dónde vives? —¿___ (Que / Qué) dónde vivo? En Triana.', 'Que', 'Echo question: you repeat what you were asked, starting with que (no accent); the question word keeps its accent.', '¿Que si quiero café? ¡Claro!', unit=9),
 g(INT, 2, 'Pregúntale ___ (cuanto / cuánto) cuesta la entrada.', 'cuánto', 'Indirect question (Pregúntale…) → cuánto with an accent.', 'Come cuanto quieras.', unit=9),
 g(INT, 2, 'Lo he hecho ___ (como / cómo) me explicaste.', 'como', 'como = the way / as (not a question) → no accent.', 'No sé cómo hacerlo.', unit=9),
 e(INT, 2, 'No entiendo *porque* no me has llamado.', ['por qué'], 'Indirect question → por qué (why), two words with an accent. porque = because.', 'No te llamé porque estaba ocupado.', unit=9),

 # Unit 11 · ¿ge o jota?
 g(GJ, 1, 'Este verano hicimos un via___e precioso a Portugal.', 'j', 'Words ending in -aje are written with j: viaje, garaje, paisaje.', 'mensaje, equipaje', unit=11),
 g(GJ, 1, 'Mi vecino es extran___ero, de Rumanía.', 'j', 'Words in -jero / -jera take j: extranjero, pasajera.', 'consejero', unit=11),
 g(GJ, 1, 'Mañana ___ (coger, yo) el tren de las ocho.', 'cojo', 'Verbs in -ger change g → j before o and a to keep the sound: cojo, coja.', 'proteger → protejo', unit=11),
 g(GJ, 2, 'Siempre ___ (elegir, yo) la misma película.', 'elijo', 'elegir: e → i and g → j before o: elijo.', 'corregir → corrijo', unit=11),
 g(GJ, 1, 'Estudio biolo___ía en la universidad.', 'g', 'Words ending in -gía are written with g: biología, energía.', 'psicología, tecnología', unit=11),
 g(GJ, 1, 'Llámame, es ur___ente.', 'g', 'Words ending in -gente take g: urgente, gente, inteligente.', 'agente', unit=11),
 g(GJ, 2, 'Ayer les ___ (traer, yo) un regalo a mis sobrinos.', 'traje', 'traer has an irregular preterite with j: traje, trajiste, trajeron.', 'decir → dije', unit=11),
 g(GJ, 2, 'Ellos me ___ (decir) que no vendrían.', 'dijeron', 'Preterites with j drop the i: dijeron (not dijieron).', 'condujeron, trajeron', unit=11),
 g(GJ, 2, 'Quiero que ___ (escoger, tú) el restaurante.', 'escojas', 'Verbs in -ger: g → j before a: escojas.', 'recoger → recojas', unit=11),

 # Unit 12 · ¿be o uve?
 g(BV, 1, 'Cuando era pequeño, juga___a en la calle con mis amigos.', 'b', 'The imperfecto of -ar verbs ends in -aba: jugaba, hablaba.', 'estaba, cantábamos', unit=12),
 g(BV, 1, 'Los domingos í___amos a casa de mis abuelos.', 'b', 'The imperfecto of ir is with b: iba, íbamos.', 'iban', unit=12),
 g(BV, 1, 'En in___ierno hace mucho frío en Burgos.', 'v', 'After n, always v: invierno, enviar, convencer.', 'invitar', unit=12),
 g(BV, 1, '¿Me puedes en___iar las fotos por correo?', 'v', 'After n, always v: enviar.', 'conversar', unit=12),
 g(BV, 1, 'Ha sido un año difícil para mí, tam___ién en el trabajo.', 'b', 'After m, always b: también, cambiar, hombre.', 'tambor', unit=12),
 g(BV, 1, 'Mañana tengo que escri___ir un correo formal.', 'b', 'Verbs ending in -bir are written with b (except hervir, servir, vivir).', 'recibir, subir', unit=12),
 g(BV, 1, 'Me he comprado un móvil nue___o.', 'v', 'Adjectives ending in -avo, -eve, -evo, -ivo… are written with v: nuevo, grave, activo.', 'positiva, breve', unit=12),
 g(BV, 1, 'No tengo ningún pro___lema con eso.', 'b', 'Before another consonant, always b: problema, blanco, obvio.', 'hablar, abrir', unit=12),
 g(BV, 2, 'En mi cumpleaños siempre reci___o muchos mensajes.', 'b', 'recibir is a -bir verb, so all its forms keep the b: recibo.', 'escribo, subo', unit=12),
]
