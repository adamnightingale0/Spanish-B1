"""Builds content/phrases/correo.json: flashcards for the B1 email phrase bank (the «B1 email phrase bank» doc,
built from María José's guide «Cómo escribir un correo informal» and her «Conectores B1» sheet).
Each phrase: (spanish, english, core?, register, note). Ids are stable slugs of the section + Spanish text.
Run: python3 -I scripts/build-phrases.py
"""
import json, os, re, unicodedata

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
I, F = 'informal', 'formal'

SECTIONS = [
    ('saludo', '1. Saludo, apertura y transición', 'Informal is the exam default: colon after the greeting (Hola, Nuria:), new line, capital letter.'),
    ('reaccion', '2. Reaccionar a la noticia', 'One plain line plus one with subjuntivo: the subjuntivo line is where the marks are.'),
    ('anecdota', '3. Contar tu anécdota', 'Opener → when → how you felt (imperfecto) → what happened (indefinido) → how it ended.'),
    ('consejos', '4. Dar consejos (y decir por qué)', 'At least two pieces of advice, each with a different structure and its own reason.'),
    ('futuro', '5. Futuro y propuestas', 'One future line plus one proposal. Cuando + subjuntivo is the easiest subjunctive mark.'),
    ('despedida', '6. Cierre y despedida', 'Close → ask for a reply → sign. A comma after the sign-off, then your name.'),
    ('estructuras', '7. Estructuras que puntúan', 'Aim for 3 connectors, 2 perífrasis and 2 subjuntivos in every email.'),
    ('errores', '8. Tus errores del Texto 2', 'Front: what to write instead. The note shows what you wrote before.'),
]

P = {
 'saludo': [
  ('Hola, Nuria:', 'Hi Nuria, (informal greeting, with a colon)', True, I, 'Colon, not comma: «Hola, Nuria:».'),
  ('Querido Pablo: / Querida Ana:', 'Dear Pablo: / Dear Ana: (warm informal greeting)', False, I, None),
  ('Hola de nuevo, Pablo:', 'Hello again, Pablo:', False, I, None),
  ('¿Qué tal todo?', 'How is everything?', True, I, 'Better than «Todo está bien, ¿cómo estás?».'),
  ('¿Cómo te va?', 'How are things going (for you)?', False, I, None),
  ('¡Cuánto tiempo sin saber de ti!', "It's been ages since I heard from you!", False, I, None),
  ('¡Qué alegría recibir tu correo!', 'What a joy to get your email!', False, I, None),
  ('Me ha encantado leer tu mensaje.', 'I loved reading your message.', False, I, None),
  ('Gracias por contarme lo que te pasa.', 'Thanks for telling me what is going on with you.', False, I, None),
  ('Yo estoy bien, aunque con mucho trabajo.', "I'm fine, although I have a lot of work.", False, I, None),
  ('Sigo estudiando en la academia.', "I'm still studying at the language school.", False, I, 'Perífrasis: seguir + gerundio.'),
  ('Perdona por no contestarte antes: he estado muy liado.', "Sorry for not replying sooner: I've been really busy.", False, I, None),
  ('Acabo de leer tu correo y te contesto enseguida.', "I've just read your email and I'm replying straight away.", True, I, 'Perífrasis: acabar de + infinitivo.'),
  ('He estado pensando en lo que me cuentas y…', "I've been thinking about what you told me and…", False, I, None),
  ('Sobre lo que me preguntas…', 'About what you asked me…', False, I, None),
  ('¡Menuda noticia! Vamos por partes.', "What news! Let's take it one thing at a time.", False, I, None),
  ('Estimado señor López:', 'Dear Mr López: (formal)', False, F, None),
  ('Espero que se encuentre bien.', 'I hope you are well. (formal, usted)', False, F, 'espero que + subjuntivo.'),
  ('Le agradezco su mensaje del día 10.', 'Thank you for your message of the 10th. (formal)', False, F, None),
  ('Le escribo para…', 'I am writing to… (formal)', False, F, None),
  ('Me pongo en contacto con usted para…', 'I am contacting you to… (formal)', False, F, None),
  ('En relación con su anuncio…', 'With regard to your advert… (formal)', False, F, None),
 ],
 'reaccion': [
  ('¡Enhorabuena! / ¡Muchas felicidades!', 'Congratulations!', True, I, '«Felicitaciones» sounds translated.'),
  ('¡Qué buena noticia!', 'What great news!', False, I, None),
  ('Me alegro mucho por ti.', "I'm really happy for you.", False, I, None),
  ('Te lo mereces: has trabajado mucho.', "You deserve it: you've worked hard.", False, I, None),
  ('¡Por fin!', 'At last!', False, I, None),
  ('Me alegro mucho de que tengas esta oportunidad.', "I'm really glad you have this opportunity.", True, I, 'me alegro de que + subjuntivo.'),
  ('Es genial que puedas estudiar fuera.', "It's great that you can study abroad.", False, I, 'es genial que + subjuntivo.'),
  ('¡Cuánto lo siento! Te entiendo perfectamente.', "I'm so sorry! I completely understand.", True, I, None),
  ('Tranquilo, es normal estar nervioso.', "Don't worry, it's normal to be nervous.", False, I, None),
  ('No te preocupes.', "Don't worry.", False, I, None),
  ('Seguro que todo sale bien.', "I'm sure everything will turn out fine.", False, I, 'seguro que + INDICATIVO (sale).'),
  ('¡Ánimo! Al principio cuesta.', "Chin up! It's hard at the beginning.", False, I, None),
  ('Siento mucho que estés pasando por esto.', "I'm so sorry you're going through this.", False, I, 'siento que + subjuntivo.'),
  ('Es normal que te sientas solo.', "It's normal that you feel lonely.", True, I, 'es normal que + subjuntivo.'),
  ('Ojalá todo salga bien.', 'I hope everything turns out well.', False, I, 'ojalá + subjuntivo.'),
  ('Lamento mucho lo ocurrido.', 'I am very sorry about what happened. (formal)', False, F, None),
  ('Lamento que haya tenido este problema.', 'I am sorry you have had this problem. (formal)', False, F, None),
 ],
 'anecdota': [
  ('A mí me pasó algo parecido…', 'Something similar happened to me…', True, I, None),
  ('Yo también pasé por eso…', 'I went through that too…', False, I, None),
  ('Te entiendo muy bien, porque…', 'I understand you very well, because…', False, I, None),
  ('Hace dos años… / El año pasado…', 'Two years ago… / Last year…', False, I, 'Then the indefinido.'),
  ('Cuando era estudiante…', 'When I was a student…', False, I, 'A stage of life → imperfecto.'),
  ('Al principio… Luego… De repente… Al final…', 'At first… Then… Suddenly… In the end…', False, I, None),
  ('Al principio estaba muy nervioso y no conocía a nadie.', "At first I was very nervous and didn't know anyone.", True, I, 'Imperfecto: feelings and background.'),
  ('Pero luego hice muchos amigos y fue el mejor año de mi vida.', 'But then I made lots of friends and it was the best year of my life.', False, I, 'Indefinido: events.'),
  ('Estaba aparcando cuando choqué con otro coche.', 'I was parking when I hit another car.', False, I, 'Action in progress + interruption.'),
  ('Ya había suspendido tres veces, así que estaba muy agobiado.', 'I had already failed three times, so I was really stressed.', False, I, 'Pluscuamperfecto: earlier than the other past.'),
  ('Hace tres años me pasó algo parecido.', 'Three years ago something similar happened to me.', False, I, None),
  ('Al final, fue una de las mejores experiencias de mi vida.', 'In the end, it was one of the best experiences of my life.', False, I, None),
 ],
 'consejos': [
  ('Yo que tú, haría unas clases en la autopista.', "If I were you, I'd take some motorway lessons.", True, I, 'Yo que tú + condicional.'),
  ('Yo en tu lugar, hablaría con ella.', "In your place, I'd talk to her.", False, I, 'Yo en tu lugar + condicional.'),
  ('Te recomiendo que practiques con alguien con experiencia.', 'I recommend you practise with someone experienced.', True, I, 'recomendar que + subjuntivo.'),
  ('Te aconsejo que lo pienses bien.', 'I advise you to think it over carefully.', False, I, 'aconsejar que + subjuntivo.'),
  ('Lo mejor es que planifiques la ruta antes.', 'The best thing is to plan the route beforehand.', False, I, 'lo mejor es que + subjuntivo.'),
  ('Deberías apuntarte a un intercambio de idiomas.', 'You should sign up for a language exchange.', False, I, 'deberías + infinitivo.'),
  ('Tendrías que hablar con tus compañeros.', 'You ought to talk to your classmates.', False, I, 'tendrías que + infinitivo.'),
  ('¿Por qué no te apuntas a clases de baile?', "Why don't you sign up for dance classes?", False, I, '¿por qué no + presente?'),
  ('Piénsalo bien.', 'Think it over carefully.', False, I, 'Imperativo + pronombre.'),
  ('No tengas miedo.', "Don't be afraid.", False, I, 'Negative imperative = subjuntivo.'),
  ('Acepta la beca porque es una gran oportunidad.', "Accept the grant because it's a great opportunity.", False, I, 'Reason: porque.'),
  ('Como tus padres quieren mucho a Toby, pueden cuidarlo.', 'As your parents love Toby, they can look after him.', False, I, 'como (cause) only at the start of a sentence.'),
  ('Habla con tus compañeros, ya que conocen a mucha gente.', 'Talk to your classmates, since they know lots of people.', False, I, 'Reason: ya que.'),
  ('Es una decisión importante; por eso, tienes que pensarla bien.', "It's an important decision; that's why you have to think it through.", False, I, 'Result: por eso.'),
  ('Haz paradas cada dos horas para que no te canses.', "Stop every two hours so that you don't get tired.", False, I, 'para que + subjuntivo.'),
  ('No creo que sea un error.', "I don't think it's a mistake.", False, I, 'no creo que + subjuntivo.'),
  ('Le recomiendo que se ponga en contacto con…', 'I recommend that you get in touch with… (formal)', False, F, None),
  ('Le agradecería que me enviara…', 'I would be grateful if you could send me… (formal)', False, F, None),
 ],
 'futuro': [
  ('Seguro que harás muchos amigos.', "I'm sure you'll make lots of friends.", False, I, None),
  ('Ya verás como todo sale bien.', "You'll see, everything will turn out fine.", False, I, None),
  ('Si quieres, te ayudo con la ruta.', "If you like, I'll help you with the route.", True, I, 'si + presente → presente / futuro.'),
  ('Si aceptas, lo celebraremos con una cena.', "If you accept, we'll celebrate with a dinner.", False, I, None),
  ('Cuando vuelvas del viaje, lo celebramos.', "When you get back from the trip, we'll celebrate.", True, I, 'cuando + subjuntivo (future).'),
  ('Cuando llegues, llámame.', 'When you arrive, call me.', False, I, 'cuando + subjuntivo.'),
  ('Voy a visitarte en primavera.', "I'm going to visit you in spring.", False, I, 'Perífrasis: ir a + infinitivo.'),
  ('¿Quedamos el sábado y lo hablamos?', 'Shall we meet on Saturday and talk about it?', False, I, None),
  ('¿Hacemos una videollamada?', 'Shall we do a video call?', False, I, None),
  ('Ojalá podamos vernos pronto.', 'I hope we can see each other soon.', False, I, 'ojalá + subjuntivo.'),
  ('Espero que todo te vaya muy bien.', 'I hope everything goes really well for you.', False, I, 'espero que + subjuntivo.'),
  ('Si lo desea, puedo…', 'If you wish, I can… (formal)', False, F, None),
  ('Cuando tenga la información, le escribiré.', 'When I have the information, I will write to you. (formal)', False, F, None),
  ('Quedo a su disposición para…', 'I remain at your disposal for… (formal)', False, F, None),
 ],
 'despedida': [
  ('Bueno, te dejo, que tengo que estudiar.', "Anyway, I'll let you go, I have to study.", True, I, None),
  ('Bueno, no te entretengo más.', "Anyway, I won't keep you any longer.", False, I, None),
  ('Tengo que irme, pero te escribo pronto.', "I have to go, but I'll write to you soon.", False, I, None),
  ('Ya me contarás qué decides.', 'Let me know what you decide.', True, I, None),
  ('Escríbeme pronto.', 'Write to me soon.', False, I, None),
  ('Cuéntame qué tal el viaje.', 'Tell me how the trip goes.', False, I, None),
  ('Si necesitas algo, aquí estoy.', "If you need anything, I'm here.", False, I, None),
  ('Espero que me escribas pronto.', 'I hope you write to me soon.', False, I, 'espero que + subjuntivo.'),
  ('¡Que tengas mucha suerte!', 'Good luck! (I hope you have lots of luck)', False, I, '¡que + subjuntivo!'),
  ('Un abrazo (muy fuerte),', 'A (big) hug, (sign-off)', False, I, None),
  ('Un beso, / Muchos besos,', 'Love, / Lots of love,', False, I, None),
  ('Cuídate mucho,', 'Take good care of yourself,', False, I, None),
  ('Saludos a Laura,', 'Say hello to Laura,', False, I, None),
  ('¡Enhorabuena otra vez!', 'Congratulations again!', False, I, 'Not «Felicitaciones otra vez».'),
  ('Sin otro particular,', 'Without further ado, (formal)', False, F, None),
  ('Quedo a la espera de su respuesta.', 'I look forward to your reply. (formal)', False, F, None),
  ('Atentamente,', 'Yours sincerely, (formal)', False, F, None),
 ],
 'estructuras': [
  ('Me alegro de que tengas…', "I'm glad you have…", False, I, 'Emotion + subjuntivo.'),
  ('Siento que estés…', "I'm sorry you are…", False, I, 'Emotion + subjuntivo.'),
  ('Es mejor que lo pienses.', "It's better if you think about it.", False, I, 'Advice + subjuntivo.'),
  ('Antes de que te vayas…', 'Before you leave…', False, I, 'Time (future) + subjuntivo.'),
  ('Hasta que te acostumbres…', 'Until you get used to it…', False, I, 'Time (future) + subjuntivo.'),
  ('Para que no te pierdas…', "So that you don't get lost…", False, I, 'Purpose, different subject + subjuntivo.'),
  ('Tienes que dejar de preocuparte.', 'You have to stop worrying.', False, I, 'Perífrasis: dejar de + infinitivo.'),
  ('Llevas dos años esperando esto.', "You've been waiting for this for two years.", False, I, 'Perífrasis: llevar + gerundio.'),
  ('Vuelvo a escribirte mañana.', "I'll write to you again tomorrow.", False, I, 'Perífrasis: volver a + infinitivo.'),
  ('Empecé a trabajar allí en 2023.', 'I started working there in 2023.', False, I, 'Perífrasis: empezar a + infinitivo.'),
  ('Suelo conducir los fines de semana.', 'I usually drive at weekends.', False, I, 'Perífrasis: soler + infinitivo.'),
  ('Estaba a punto de dejarlo.', 'I was about to give up.', False, I, 'Perífrasis: estar a punto de + infinitivo.'),
  ('Para empezar… Además… Por último…', 'To begin with… Also… Finally…', False, I, 'Connectors: order.'),
  ('Sin embargo… / En cambio…', 'However… / On the other hand…', False, I, 'Connectors: contrast.'),
  ('Por lo tanto… / Así que…', 'Therefore… / So…', False, I, 'Connectors: result.'),
  ('Por cierto… / En cuanto a…', 'By the way… / As for…', False, I, 'Connectors: change of topic.'),
  ('Al llegar…', 'On arriving… / When I arrived…', False, I, 'al + infinitivo.'),
  ('Me acuerdo de mi examen como si fuera ayer.', 'I remember my exam as if it were yesterday.', False, I, 'Bonus: como si + imperfecto de subjuntivo.'),
 ],
 'errores': [
  ('El plan suena muy bien.', 'The plan sounds really good.', False, I, 'You wrote: «suena muy buen». bien after a verb.'),
  ('Es un poco diferente.', "It's a bit different.", False, I, 'You wrote: «es poco diferente» (= hardly different).'),
  ('¿Qué ruta vas a hacer?', 'Which route are you going to take?', False, I, 'You wrote: «¿Cuál ruta…?». qué + noun.'),
  ('Te recomiendo que conduzcas despacio.', 'I recommend you drive slowly.', True, I, 'You wrote: «que manejes / mandes lentamente».'),
  ('Hace cuatro años que aprobé.', 'I passed four years ago.', True, I, 'You wrote: «Hace cuatro años desde he aprobado».'),
  ('Tuve que intentarlo cuatro veces.', 'I had to try four times.', True, I, 'You wrote: «Tenía que intentar cuatro veces».'),
  ('Cuando aprobé, pedí una clase.', 'When I passed, I asked for a lesson.', False, I, 'You wrote: «Cuando aprobé de mi prueba, pide un lección».'),
  ('Mi último intento.', 'My last attempt.', False, I, 'You wrote: «mi última intenta». el intento is masculine.'),
  ('Antes de irte.', 'Before you leave.', False, I, 'You wrote: «antes te vas».'),
  ('Me alegro mucho de que hayas aprobado.', "I'm really glad you passed.", False, I, 'You wrote: «Estoy muy contento oír…».'),
  ('Me alegro de haberlo hecho.', "I'm glad I did it.", False, I, 'You wrote: «estoy contento que lo hice».'),
  ('Los primeros días.', 'The first few days.', False, I, 'You wrote: «las primeras instancias» (false friend).'),
  ('El plan de verano · la ansiedad · oír', 'The summer plan · anxiety · to hear', False, I, 'You wrote: «Verano, anciedad, oir». Seasons lowercase.'),
 ],
}

def slug(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(ch for ch in s if unicodedata.category(ch) != 'Mn')
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')[:40].strip('-')

phrases, seen = [], set()
for sec, items in P.items():
    for es, en, core, reg, note in items:
        pid = f'pb-{sec}-{slug(es)}'
        assert pid not in seen, pid
        seen.add(pid)
        d = {'id': pid, 'section': sec, 'es': es, 'en': en, 'core': core, 'register': reg}
        if note: d['note'] = note
        phrases.append(d)

pack = {'id': 'correo', 'title': 'Banco de frases del correo', 'sections': [{'id': a, 'title': b, 'tip': c} for a, b, c in SECTIONS], 'phrases': phrases}
os.makedirs(os.path.join(ROOT, 'content', 'phrases'), exist_ok=True)
json.dump(pack, open(os.path.join(ROOT, 'content', 'phrases', 'correo.json'), 'w'), ensure_ascii=False, indent=1)
print(f'{len(phrases)} phrases ({sum(p["core"] for p in phrases)} core) in {len(SECTIONS)} sections')
