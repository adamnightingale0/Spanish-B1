# Mock-exam set 2 (full written mock only). `evidence` / `clue` must appear verbatim.
TASKS = [
{
"id": "mock2-read-mcq", "mockSet": 2, "unit": 0, "taskFormat": "read-mcq", "topic": "estudios, personas mayores",
"title": "Volver a las aulas a los setenta",
"text": [
"A las nueve y media de la mañana, el aula 2.4 de la facultad está llena. No es una clase cualquiera: la mayoría de los alumnos tiene más de sesenta años y hay quien ha cumplido ya los ochenta. Son estudiantes de los programas universitarios para mayores, unos cursos que muchas universidades españolas ofrecen desde los años noventa y que cada año tienen más demanda.",
"Los requisitos para matricularse son sencillos: tener más de cincuenta y cinco años y ganas de aprender. No hace falta haber estudiado antes ni hacer ningún examen de acceso. Las asignaturas son muy variadas: historia del arte, psicología, informática, literatura, salud o nuevas tecnologías. Las clases las dan los mismos profesores que enseñan en los grados, aunque adaptan los contenidos y la forma de evaluar.",
"Carmen Lozano, de setenta y dos años, se matriculó hace tres cursos, poco después de quedarse viuda. «Mis hijos viven fuera y yo pasaba demasiadas horas sola en casa, delante de la televisión. Una amiga me habló de estos cursos y pensé: ¿por qué no? Fue lo mejor que pude hacer», cuenta. Carmen dejó el colegio a los catorce años para trabajar en una tienda de tejidos y nunca pensó que pisaría una universidad.",
"Para los especialistas, los beneficios van mucho más allá de los conocimientos. Aprender cosas nuevas mantiene el cerebro activo y puede retrasar la pérdida de memoria. Pero quizá lo más importante es el contacto con otras personas. «La soledad es uno de los grandes problemas de las personas mayores, y aquí encuentran un grupo, un horario y una razón para salir de casa cada mañana», explica Julián Ortega, coordinador de uno de estos programas.",
"Los profesores también hablan maravillas de estos alumnos. «Son los estudiantes más puntuales y más participativos que he tenido», asegura Inés Marín, profesora de Historia. «Nunca miran el móvil en clase y siempre hacen preguntas. Además, muchas veces aportan su propia experiencia: cuando hablamos de la Transición, algunos me cuentan cómo la vivieron ellos. Eso no lo encuentras en ningún libro».",
"Uno de los aspectos más valorados es la convivencia con los estudiantes jóvenes. En algunas asignaturas, los mayores comparten clase con alumnos de grado, y la experiencia suele ser positiva para los dos grupos. «Al principio los chavales nos miraban raro, pero ahora tomamos café juntos y me piden consejo», se ríe Manuel, un ingeniero jubilado que estudia Historia del Arte.",
"No todo es perfecto. Las plazas son limitadas y en algunas universidades hay listas de espera de más de un año. Además, aunque las matrículas son baratas, no son gratuitas, y algunos pensionistas con pocos ingresos no pueden pagarlas. Las asociaciones de mayores piden más becas y que los cursos lleguen también a los pueblos, porque ahora se concentran en las capitales.",
"Carmen, mientras tanto, ya está pensando en el curso que viene. «Me quiero apuntar a un taller de escritura. Tengo muchas historias de mi vida que quiero dejar por escrito para mis nietos. Antes pensaba que a mi edad ya no tenía nada que aprender. Ahora sé que estaba equivocada»."
],
"questions": [
{"q": "Según el primer párrafo, los programas universitarios para mayores…", "options": ["son cada vez más populares.", "son una novedad de este curso.", "solo aceptan a mayores de ochenta años."], "answer": 0, "evidence": "cada año tienen más demanda"},
{"q": "Para entrar en estos cursos…", "options": ["hay que aprobar un examen.", "no se necesitan estudios previos.", "hay que haber terminado una carrera."], "answer": 1, "evidence": "No hace falta haber estudiado antes ni hacer ningún examen de acceso."},
{"q": "¿Por qué decidió Carmen matricularse?", "options": ["Porque quería volver a trabajar en una tienda.", "Porque sus hijos estudiaban allí.", "Porque se sentía sola."], "answer": 2, "evidence": "yo pasaba demasiadas horas sola en casa"},
{"q": "Según Julián Ortega, lo más importante de estos cursos es que…", "options": ["ofrecen compañía y una rutina.", "los alumnos aprueban los exámenes.", "retrasan la pérdida de memoria."], "answer": 0, "evidence": "aquí encuentran un grupo, un horario y una razón para salir de casa cada mañana"},
{"q": "La profesora Inés Marín valora especialmente que sus alumnos mayores…", "options": ["usan el móvil para buscar información.", "comparten lo que han vivido.", "saben más historia que ella."], "answer": 1, "evidence": "muchas veces aportan su propia experiencia"},
{"q": "La relación entre Manuel y los estudiantes jóvenes…", "options": ["siempre ha sido difícil.", "se limita a las horas de clase.", "ha mejorado con el tiempo."], "answer": 2, "evidence": "Al principio los chavales nos miraban raro, pero ahora tomamos café juntos"},
{"q": "¿Qué piden las asociaciones de mayores?", "options": ["Más ayudas y cursos fuera de las capitales.", "Que las matrículas sean más caras.", "Que se eliminen los cursos en los pueblos."], "answer": 0, "evidence": "Las asociaciones de mayores piden más becas"}
]
},
{
"id": "mock2-read-match", "mockSet": 2, "unit": 0, "taskFormat": "read-match", "topic": "ocio, medios",
"title": "Podcasts para todos los gustos",
"instruction": "Lee la descripción de ocho podcasts y los perfiles de diez personas. Elige el podcast más adecuado para cada persona. Hay dos personas que no tienen podcast.",
"profiles": [
{"id": "A", "text": "Álvaro prepara unas oposiciones y quiere repasar la historia de España mientras va en el coche."},
{"id": "B", "text": "Lola quiere aprender a ahorrar y entender mejor cómo funcionan los bancos y las hipotecas."},
{"id": "C", "text": "Ernesto tiene insomnio y busca algo tranquilo para escuchar en la cama."},
{"id": "D", "text": "Paula es muy aficionada al fútbol y quiere estar al día de todas las noticias de la liga."},
{"id": "E", "text": "Diego estudia inglés y necesita escuchar conversaciones sencillas y lentas."},
{"id": "F", "text": "Inma necesita ideas de recetas rápidas porque llega muy tarde a casa del trabajo."},
{"id": "G", "text": "Rubén acaba de ser padre y tiene muchas dudas sobre el sueño y la alimentación del bebé."},
{"id": "H", "text": "Celia es muy aficionada a los crímenes reales y a los misterios sin resolver."},
{"id": "I", "text": "Hernán quiere escuchar entrevistas con personas que han montado su propia empresa."},
{"id": "J", "text": "Noelia busca un programa de humor para reírse mientras hace ejercicio en el gimnasio."}
],
"texts": [
{"title": "Siglos en veinte minutos", "text": "Cada episodio repasa un momento clave del pasado de España, desde los romanos hasta la Transición, explicado de forma clara y en menos de veinte minutos.", "answer": "A", "evidence": "repasa un momento clave del pasado de España"},
{"title": "Bolsillo sano", "text": "Una economista responde a las dudas de los oyentes: cómo hacer un presupuesto, qué preguntar antes de firmar una hipoteca o cómo evitar las comisiones del banco.", "answer": "B", "evidence": "qué preguntar antes de firmar una hipoteca"},
{"title": "Voces de noche", "text": "Relatos leídos con voz suave y música de fondo, sin sobresaltos ni finales inesperados. Pensado para escuchar con la luz apagada.", "answer": "C", "evidence": "Pensado para escuchar con la luz apagada."},
{"title": "Easy Talk", "text": "Dos profesores nativos mantienen diálogos cotidianos en inglés —en la tienda, en el médico, en el aeropuerto— hablando despacio y explicando las expresiones.", "answer": "E", "evidence": "hablando despacio y explicando las expresiones"},
{"title": "La cena en quince", "text": "Cada semana, un cocinero propone platos que se preparan en un cuarto de hora con ingredientes de cualquier supermercado.", "answer": "F", "evidence": "platos que se preparan en un cuarto de hora"},
{"title": "Primeros meses", "text": "Una pediatra y una matrona contestan a las preguntas más frecuentes de las familias primerizas: cólicos, siestas, lactancia y primeras papillas.", "answer": "G", "evidence": "contestan a las preguntas más frecuentes de las familias primerizas"},
{"title": "Expediente abierto", "text": "Una periodista investiga desapariciones y casos policiales que nunca se resolvieron, con documentos, testigos y entrevistas a los investigadores.", "answer": "H", "evidence": "casos policiales que nunca se resolvieron"},
{"title": "De cero a empresa", "text": "Conversaciones con personas que dejaron su trabajo para crear su propio negocio: cómo empezaron, qué errores cometieron y qué aprendieron.", "answer": "I", "evidence": "personas que dejaron su trabajo para crear su propio negocio"}
]
},
{
"id": "mock2-read-insert", "mockSet": 2, "unit": 0, "taskFormat": "read-insert", "topic": "transporte, vida en la ciudad",
"title": "En bici al trabajo",
"text": [
"Hace quince años, ver a alguien ir en bicicleta a la oficina en una ciudad española era casi una rareza. {{1}} Hoy, en ciudades como Sevilla, Valencia o Vitoria, miles de personas pedalean cada mañana para ir a trabajar.",
"El gran cambio llegó con las infraestructuras. {{2}} Sevilla, por ejemplo, construyó más de ochenta kilómetros de carril bici en muy poco tiempo, y el número de ciclistas se multiplicó. Otras ciudades siguieron su ejemplo poco después.",
"Las ventajas son evidentes. {{3}} Además, quien va en bici no pierde tiempo buscando aparcamiento ni se queda atrapado en los atascos de las horas punta. Y, según los médicos, media hora de pedaleo al día reduce el riesgo de muchas enfermedades.",
"Algunas empresas han decidido animar a sus trabajadores. {{4}} Otras pagan una pequeña cantidad al mes a quienes dejan el coche en casa. Hay incluso empresas que organizan concursos para ver qué departamento recorre más kilómetros al año.",
"No obstante, todavía quedan obstáculos. {{5}} En verano, con temperaturas de más de cuarenta grados, pedalear al mediodía puede ser un sacrificio, y no todos los edificios tienen un lugar seguro para dejar la bici.",
"También hay conflictos con los peatones. {{6}} Por eso, los ayuntamientos insisten en que las bicis deben circular por el carril bici o por la calzada, nunca por las aceras.",
"Las bicicletas eléctricas podrían ser la solución para muchos. {{7}} Gracias a ellas, personas que viven lejos del centro o que no están en forma ya no tienen excusa. Eso sí, son bastante más caras, y algunos ayuntamientos ya ofrecen ayudas para comprarlas."
],
"fragments": [
{"id": "A", "text": "Las calles estaban pensadas para los coches y apenas había carriles bici."},
{"id": "B", "text": "Cuando una ciudad ofrece vías seguras y conectadas, la gente se anima a usar la bici."},
{"id": "C", "text": "La bicicleta no contamina, es barata y permite hacer ejercicio sin ir al gimnasio."},
{"id": "D", "text": "Unas instalan duchas y aparcamientos vigilados para las bicicletas."},
{"id": "E", "text": "El clima es uno de ellos, sobre todo en el sur."},
{"id": "F", "text": "Muchos se quejan de los ciclistas que van demasiado rápido por las aceras."},
{"id": "G", "text": "Con un pequeño motor, permiten subir cuestas y recorrer largas distancias sin cansarse."},
{"id": "H", "text": "Por este motivo, la venta de coches no ha dejado de subir desde entonces."},
{"id": "I", "text": "Los conductores, en cambio, nunca han tenido problemas con los ciclistas."},
{"id": "J", "text": "Sin embargo, la mayoría de los trabajadores prefiere ir andando."}
],
"gaps": [
{"n": 1, "answer": "A", "clue": "estaban pensadas para los coches", "why": "It explains why cycling to work was rare; «Hoy» then contrasts the past with the present."},
{"n": 2, "answer": "B", "clue": "por ejemplo", "why": "A general claim (safe lanes → more cyclists) that Seville then illustrates «por ejemplo»."},
{"n": 3, "answer": "C", "clue": "Además", "why": "It lists the obvious advantages; «Además» adds more (no parking, no traffic jams)."},
{"n": 4, "answer": "D", "clue": "Otras", "why": "«Unas… Otras…» splits the companies into two groups."},
{"n": 5, "answer": "E", "clue": "uno de ellos", "why": "«uno de ellos» = one of the obstacles; the next sentence describes the summer heat."},
{"n": 6, "answer": "F", "clue": "Por eso", "why": "«Muchos» are the pedestrians; «Por eso» gives the councils' response (no bikes on pavements)."},
{"n": 7, "answer": "G", "clue": "Gracias a ellas", "why": "«ellas» = electric bikes; the motor explains why distance and fitness no longer matter."}
]
},
{
"id": "mock2-listen-reply", "mockSet": 2, "unit": 0, "taskFormat": "listen-reply", "title": "Simulacro 2 · Monólogos breves", "voiceRate": 1,
"items": [
{"speaker": "M", "script": "Oye, ¿te vienes esta tarde a ver el partido al bar de la esquina? Hemos quedado unos cuantos a las siete.", "options": ["Me encantaría, pero tengo clase hasta las ocho.", "Sí, el bar de la esquina cierra a las siete.", "El partido de ayer fue aburridísimo."], "answer": 0, "why": "An invitation → accept or decline with a reason."},
{"speaker": "F", "script": "Disculpe, creo que se ha equivocado con el cambio. Le he dado un billete de veinte y me ha devuelto solo dos euros.", "options": ["De nada, que tenga un buen día.", "Uy, perdone, tiene razón. Aquí tiene lo que falta.", "Sí, los billetes de veinte son azules."], "answer": 1, "why": "A complaint about the change → apologise and put it right."},
{"speaker": "M", "script": "Me han dicho que te vas a vivir a Bilbao. ¿Es verdad? ¡No me habías contado nada!", "options": ["¡Que tengas buen viaje a Bilbao!", "No, Bilbao no está en Andalucía.", "Sí, me lo confirmaron ayer. Te lo iba a decir hoy."], "answer": 2, "why": "He's surprised you didn't tell him → confirm and explain. «Buen viaje» would be for him, but you're the one moving."},
{"speaker": "F", "script": "Uf, llevo toda la mañana con dolor de cabeza. Creo que es porque esta noche he dormido fatal.", "options": ["¿Quieres que te traiga una pastilla?", "¡Enhorabuena, qué buena noticia!", "Yo me acuesto siempre a las once."], "answer": 0, "why": "She feels unwell → offer help."},
{"speaker": "M", "script": "Ya he terminado el libro que me prestaste. Me ha gustado tanto que me lo he leído en dos días.", "options": ["¿En dos días? ¡Qué pena que no te haya gustado!", "¿Verdad que sí? Si quieres, te presto la segunda parte.", "Pues yo no tengo ningún libro."], "answer": 1, "why": "He loved it → agree and offer more."},
{"speaker": "F", "script": "¿Te importaría bajar un poco la música? Es que mañana tengo un examen y no me puedo concentrar.", "options": ["Sí, me importa mucho el examen.", "¡Suerte en el concierto!", "Perdona, ahora mismo la bajo."], "answer": 2, "why": "A polite request → apologise and do it. «Me importa» is a trap with the same verb."}
]
},
{
"id": "mock2-listen-speakers", "mockSet": 2, "unit": 0, "taskFormat": "listen-speakers", "title": "La mudanza de Bea", "voiceRate": 1,
"context": "Vas a escuchar una conversación entre tres amigos, Alba, Bea y Carlos, que organizan la mudanza de Bea a su nuevo piso.",
"speakers": {"A": "Alba", "B": "Bea", "C": "Carlos"},
"script": [
{"speaker": "B", "line": "Chicos, ya tengo las llaves del piso nuevo. La mudanza es el sábado y necesito ayuda, porque yo sola no puedo."},
{"speaker": "A", "line": "¡Qué bien! Cuenta conmigo. Eso sí, el sábado por la mañana trabajo, así que llegaría sobre las dos."},
{"speaker": "C", "line": "Yo puedo ir desde primera hora. ¿Has alquilado una furgoneta o vamos con los coches?"},
{"speaker": "B", "line": "Todavía no he alquilado nada. Me han dicho que una furgoneta cuesta unos ochenta euros al día."},
{"speaker": "C", "line": "Mi cuñado tiene una y seguro que me la deja gratis. Esta noche le llamo."},
{"speaker": "A", "line": "¡Genial! Y para las cajas, en el supermercado de mi calle las regalan. Mañana paso y cojo unas cuantas."},
{"speaker": "B", "line": "Perfecto. Lo que más me preocupa es la lavadora. El piso nuevo es un cuarto sin ascensor."},
{"speaker": "C", "line": "Uf, un cuarto sin ascensor… Yo tengo la espalda fatal, la lavadora no la subo ni loco."},
{"speaker": "A", "line": "Pues que la suban los de la tienda. Muchas tiendas de electrodomésticos lo hacen por veinte o treinta euros."},
{"speaker": "B", "line": "Buena idea, lo pregunto mañana. Y otra cosa: el piso viejo tengo que dejarlo limpio para que me devuelvan la fianza."},
{"speaker": "A", "line": "Yo me encargo de limpiar la cocina cuando llegue. Se me da muy bien quitar la grasa."},
{"speaker": "C", "line": "Y luego, para celebrarlo, os invito a cenar. Pero pizza, ¿eh?, que después de tanto trabajo no me apetece cocinar."},
{"speaker": "B", "line": "Sois los mejores. La próxima mudanza que hagáis, me toca a mí ayudaros."}
],
"statements": [
{"s": "No puede ayudar durante la mañana.", "answer": "A", "evidence": "el sábado por la mañana trabajo"},
{"s": "Va a conseguir un vehículo sin pagar.", "answer": "C", "evidence": "seguro que me la deja gratis"},
{"s": "Va a traer cajas.", "answer": "A", "evidence": "Mañana paso y cojo unas cuantas."},
{"s": "Está preocupada por un electrodoméstico.", "answer": "B", "evidence": "Lo que más me preocupa es la lavadora."},
{"s": "Tiene un problema físico que le impide cargar peso.", "answer": "C", "evidence": "Yo tengo la espalda fatal"},
{"s": "Quiere recuperar un dinero que pagó.", "answer": "B", "evidence": "para que me devuelvan la fianza"},
{"s": "Va a preparar la cena para todos.", "answer": "N", "evidence": "Pero pizza, ¿eh?, que después de tanto trabajo no me apetece cocinar."}
]
},
{
"id": "mock2-listen-interview", "mockSet": 2, "unit": 0, "taskFormat": "listen-interview", "title": "Entrevista: un intérprete de lengua de signos", "voiceRate": 1,
"context": "Vas a escuchar una entrevista de radio con Sergio Fuentes, intérprete de lengua de signos española.",
"script": [
{"speaker": "Entrevistadora", "line": "Buenas tardes, Sergio. Bienvenido al programa."},
{"speaker": "Sergio", "line": "Buenas tardes. Muchas gracias por la invitación."},
{"speaker": "Entrevistadora", "line": "¿Cómo empezó a interesarse por la lengua de signos?"},
{"speaker": "Sergio", "line": "Pues de una forma muy natural. Mis padres son sordos, así que la lengua de signos fue mi primera lengua. Aprendí a signar antes que a hablar. De niño, muchas veces hacía de intérprete para ellos en el médico o en el banco."},
{"speaker": "Entrevistadora", "line": "Eso es mucha responsabilidad para un niño."},
{"speaker": "Sergio", "line": "Sí, demasiada. Con ocho años tenía que explicar cosas que no entendía, como el contrato de una hipoteca. Por eso ahora defiendo que esa tarea la hagan profesionales y no los hijos."},
{"speaker": "Entrevistadora", "line": "¿Cuándo decidió convertirlo en su profesión?"},
{"speaker": "Sergio", "line": "Bastante tarde, la verdad. Primero estudié Turismo y trabajé en un hotel durante cinco años. Pero un día vi en la tele a una intérprete durante las noticias y pensé: eso es lo que yo quiero hacer. Al año siguiente empecé los estudios de interpretación."},
{"speaker": "Entrevistadora", "line": "Mucha gente cree que la lengua de signos es igual en todo el mundo."},
{"speaker": "Sergio", "line": "Es el mito más común. Cada país tiene la suya, e incluso dentro de España hay dos: la lengua de signos española y la catalana. Y, como en cualquier idioma, hay acentos y expresiones de cada región."},
{"speaker": "Entrevistadora", "line": "¿Dónde trabaja normalmente?"},
{"speaker": "Sergio", "line": "Un poco en todas partes. Por las mañanas trabajo en un instituto, en las clases de un alumno sordo. Por las tardes hago servicios en hospitales, juicios o reuniones. Y de vez en cuando interpreto en conciertos, que es lo que más me divierte."},
{"speaker": "Entrevistadora", "line": "¿En conciertos?"},
{"speaker": "Sergio", "line": "Sí, y es todo un reto, porque no solo traduces la letra: tienes que transmitir el ritmo y la emoción de la música con el cuerpo. Hay que prepararlo con muchos días de antelación."},
{"speaker": "Entrevistadora", "line": "¿Qué es lo más difícil de su trabajo?"},
{"speaker": "Sergio", "line": "Mantener la concentración. Interpretar cansa muchísimo la mente; por eso, en los servicios largos trabajamos en parejas y nos turnamos cada veinte minutos."},
{"speaker": "Entrevistadora", "line": "Para terminar, ¿qué le pediría a la sociedad?"},
{"speaker": "Sergio", "line": "Que no vea a las personas sordas como personas con un problema, sino como una comunidad con su propia lengua y su propia cultura. Y que más gente aprenda, aunque sea, a saludar en lengua de signos."}
],
"questions": [
{"q": "Sergio aprendió la lengua de signos…", "options": ["en su casa, desde muy pequeño.", "en un curso, ya de adulto.", "en el colegio, con un profesor sordo."], "answer": 0, "evidence": "Aprendí a signar antes que a hablar."},
{"q": "Sobre su experiencia de niño, Sergio piensa que…", "options": ["le ayudó a entender las hipotecas.", "los hijos no deberían hacer de intérpretes.", "era una tarea divertida."], "answer": 1, "evidence": "defiendo que esa tarea la hagan profesionales y no los hijos"},
{"q": "¿Qué le hizo decidirse por esta profesión?", "options": ["Un compañero del hotel.", "Un consejo de sus padres.", "Ver a una intérprete en la televisión."], "answer": 2, "evidence": "vi en la tele a una intérprete durante las noticias"},
{"q": "Según Sergio, la lengua de signos…", "options": ["cambia de un país a otro.", "es la misma en todos los países.", "no tiene expresiones regionales."], "answer": 0, "evidence": "Cada país tiene la suya"},
{"q": "Por las mañanas, Sergio trabaja…", "options": ["en un hospital.", "en un centro educativo.", "en un hotel."], "answer": 1, "evidence": "Por las mañanas trabajo en un instituto"},
{"q": "Interpretar en un concierto es difícil porque…", "options": ["los conciertos son muy largos.", "el público no presta atención.", "hay que transmitir también la música."], "answer": 2, "evidence": "tienes que transmitir el ritmo y la emoción de la música con el cuerpo"},
{"q": "En los servicios largos, los intérpretes…", "options": ["se turnan con un compañero.", "trabajan solos para no distraerse.", "descansan una hora cada veinte minutos."], "answer": 0, "evidence": "trabajamos en parejas y nos turnamos cada veinte minutos"}
]
}
]
