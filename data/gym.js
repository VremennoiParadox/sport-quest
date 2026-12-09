// Sport Quest — Gym quiz data (10 questions, 5 languages)
window.SQ_QUIZZES = window.SQ_QUIZZES || {};
window.SQ_QUIZZES.gym = [
  {
    q: {
      ru: "Какой принцип позволяет силовым тренировкам приносить результат месяцами?",
      en: "Which principle keeps strength training effective month after month?",
      pt: "Que princípio permite que o treino de força continue a dar resultados ao longo de meses?",
      es: "¿Qué principio hace que el entrenamiento de fuerza siga dando resultados durante meses?",
      fr: "Quel principe permet à la musculation de rester efficace pendant des mois ?"
    },
    options: [
      { ru: "Всегда один и тот же комплекс с теми же весами", en: "Always the same routine with the same weights", pt: "Fazer sempre o mesmo treino com os mesmos pesos", es: "Hacer siempre la misma rutina con los mismos pesos", fr: "Toujours la même séance avec les mêmes charges" },
      { ru: "Работа до полного изнеможения на каждой тренировке", en: "Training to total exhaustion in every session", pt: "Treinar até à exaustão total em todas as sessões", es: "Entrenar hasta el agotamiento total en cada sesión", fr: "S'entraîner jusqu'à l'épuisement total à chaque séance" },
      { ru: "Прогрессия нагрузки: постепенное усложнение", en: "Progressive overload: gradually raising the challenge", pt: "Sobrecarga progressiva: aumentar gradualmente o desafio", es: "Sobrecarga progresiva: aumentar poco a poco la exigencia", fr: "La surcharge progressive : augmenter peu à peu la difficulté" },
      { ru: "Новые упражнения каждый раз, чтобы «запутать» мышцы", en: "New exercises every session to “confuse” the muscles", pt: "Exercícios novos em cada treino para «confundir» os músculos", es: "Ejercicios nuevos cada sesión para «confundir» al músculo", fr: "De nouveaux exercices à chaque séance pour « surprendre » le muscle" }
    ],
    correct: 2,
    explain: {
      ru: "Мышцы адаптируются к привычной нагрузке. Чтобы прогрессировать, постепенно добавляйте вес, повторения или подходы, сохраняя технику. «Запутывать» мышцы или работать до отказа в каждом подходе не нужно.",
      en: "Muscles adapt to the load they're used to. To keep progressing, gradually add weight, reps or sets while keeping good technique. There's no need to “confuse” muscles or go to failure on every set.",
      pt: "Os músculos adaptam-se à carga a que estão habituados. Para continuar a progredir, é preciso aumentar aos poucos o peso, as repetições ou as séries, mantendo uma boa técnica. Não é preciso «confundir» os músculos nem chegar à falha em todas as séries.",
      es: "Los músculos se adaptan a la carga a la que están acostumbrados. Para seguir progresando, aumenta poco a poco el peso, las repeticiones o las series sin perder la técnica. No hace falta «confundir» al músculo ni llegar al fallo en cada serie.",
      fr: "Les muscles s'adaptent à la charge habituelle. Pour progresser, augmentez peu à peu le poids, les répétitions ou les séries en gardant une bonne technique. Inutile de « surprendre » le muscle ou d'aller à l'échec à chaque série."
    }
  },
  {
    q: {
      ru: "Что в основном вызывает боль в мышцах через день-два после непривычной тренировки?",
      en: "What mainly causes the muscle soreness you feel a day or two after an unusual workout?",
      pt: "O que causa sobretudo as dores musculares que surgem um ou dois dias depois de um treino invulgar?",
      es: "¿Qué causa principalmente las agujetas que aparecen uno o dos días después de un entrenamiento nuevo?",
      fr: "Qu'est-ce qui cause surtout les courbatures ressenties un ou deux jours après une séance inhabituelle ?"
    },
    options: [
      { ru: "Микроповреждения мышечных волокон и их восстановление", en: "Micro-damage in muscle fibres and the repair process", pt: "Microlesões nas fibras musculares e o processo de reparação", es: "Microdaños en las fibras musculares y su reparación", fr: "Des microlésions des fibres musculaires et leur réparation" },
      { ru: "Молочная кислота, оставшаяся в мышцах", en: "Lactic acid left over in the muscles", pt: "Ácido láctico que ficou acumulado nos músculos", es: "Ácido láctico que se queda acumulado en el músculo", fr: "L'acide lactique resté dans les muscles" },
      { ru: "Обезвоживание во время тренировки", en: "Dehydration during the workout", pt: "Desidratação durante o treino", es: "La deshidratación durante el entrenamiento", fr: "La déshydratation pendant la séance" },
      { ru: "Отсутствие растяжки после занятия", en: "Skipping stretching after the session", pt: "Não ter feito alongamentos no fim do treino", es: "No haber estirado al terminar", fr: "L'absence d'étirements après l'entraînement" }
    ],
    correct: 0,
    explain: {
      ru: "Отсроченная мышечная боль (крепатура) связана с микроповреждениями и воспалением и обычно сильнее всего через 24–72 часа. Лактат выводится из мышц примерно за час после нагрузки, поэтому он ни при чём. Растяжка после тренировки почти не помогает.",
      en: "Delayed-onset muscle soreness (DOMS) comes from micro-damage and inflammation and usually peaks 24–72 hours later. Lactate is cleared within about an hour after exercise, so it isn't the cause. Stretching afterwards barely helps.",
      pt: "A dor muscular de início tardio resulta de microlesões e inflamação e costuma atingir o pico 24 a 72 horas depois. O lactato é eliminado em cerca de uma hora após o esforço, por isso não é o culpado. Alongar no fim quase não a evita.",
      es: "Las agujetas (dolor muscular de aparición tardía) se deben a microdaños e inflamación y suelen alcanzar su pico entre 24 y 72 horas después. El lactato se elimina en aproximadamente una hora tras el ejercicio, así que no es la causa. Estirar después apenas las previene.",
      fr: "Les courbatures sont dues à des microlésions et à l'inflammation, avec un pic en général 24 à 72 heures après. Le lactate est éliminé en une heure environ après l'effort : il n'y est pour rien. S'étirer après la séance ne les évite presque pas."
    }
  },
  {
    q: {
      ru: "Когда мышцы на самом деле становятся больше и сильнее?",
      en: "When do muscles actually get bigger and stronger?",
      pt: "Quando é que os músculos ficam realmente maiores e mais fortes?",
      es: "¿Cuándo se hacen realmente los músculos más grandes y fuertes?",
      fr: "Quand les muscles deviennent-ils réellement plus gros et plus forts ?"
    },
    options: [
      { ru: "Прямо на тренировке, когда чувствуется «памп»", en: "During the workout, while they feel “pumped”", pt: "Durante o treino, quando ficam «inchados»", es: "Durante el entrenamiento, cuando están «hinchados»", fr: "Pendant la séance, quand ils sont « gonflés »" },
      { ru: "Только если тренировать одну мышцу каждый день", en: "Only if you train the same muscle every day", pt: "Só se treinarmos o mesmo músculo todos os dias", es: "Solo si entrenas el mismo músculo todos los días", fr: "Seulement si on entraîne le même muscle tous les jours" },
      { ru: "Только когда сильно потеешь на занятии", en: "Only when you sweat a lot during the session", pt: "Só quando se transpira muito durante o treino", es: "Solo cuando sudas mucho en la sesión", fr: "Seulement quand on transpire beaucoup pendant la séance" },
      { ru: "Во время восстановления между тренировками, с едой и сном", en: "During recovery between sessions, with food and sleep", pt: "Na recuperação entre treinos, com alimentação e sono", es: "En la recuperación entre sesiones, con comida y sueño", fr: "Pendant la récupération entre les séances, avec repas et sommeil" }
    ],
    correct: 3,
    explain: {
      ru: "Тренировка — это сигнал, а рост идёт после неё: в следующие 24–48 часов организм восстанавливает и строит мышечный белок. «Памп» после занятия — в основном временный прилив жидкости. Дни отдыха, достаточно белка и хороший сон — часть программы.",
      en: "Training is the signal; growth happens afterwards, as the body repairs and builds muscle protein over the next 24–48 hours. The post-workout “pump” is mostly temporary fluid. Rest days, enough protein and good sleep are part of the programme.",
      pt: "O treino é o estímulo; o crescimento vem depois, quando o corpo repara e produz proteína muscular nas 24 a 48 horas seguintes. O «inchaço» no fim do treino é sobretudo líquido temporário. Os dias de descanso, proteína suficiente e um bom sono fazem parte do plano.",
      es: "El entrenamiento es la señal; el crecimiento llega después, cuando el cuerpo repara y fabrica proteína muscular en las 24 a 48 horas siguientes. La «hinchazón» al acabar es sobre todo líquido pasajero. Los días de descanso, suficiente proteína y dormir bien forman parte del plan.",
      fr: "L'entraînement est le signal ; la croissance vient après, quand le corps répare et fabrique des protéines musculaires dans les 24 à 48 heures qui suivent. La « congestion » en fin de séance est surtout un afflux de liquide passager. Repos, protéines suffisantes et bon sommeil font partie du programme."
    }
  },
  {
    q: {
      ru: "Хочется убрать жир с живота. Что говорят исследования о большом количестве скручиваний?",
      en: "You want to lose belly fat. What does research say about doing lots of crunches?",
      pt: "Para perder gordura da barriga, o que diz a investigação sobre fazer muitos abdominais?",
      es: "Para perder grasa de la barriga, ¿qué dicen los estudios sobre hacer muchos abdominales?",
      fr: "Pour perdre du ventre, que dit la recherche sur le fait de faire beaucoup d'abdos ?"
    },
    options: [
      { ru: "Они сжигают жир прямо над мышцами пресса", en: "They burn the fat sitting right over the abs", pt: "Queimam a gordura que está mesmo por cima dos abdominais", es: "Queman la grasa que está justo encima del abdomen", fr: "Ils brûlent la graisse située juste au-dessus des abdos" },
      { ru: "Укрепляют пресс, но не сжигают жир на животе локально", en: "They strengthen the abs but don't burn belly fat locally", pt: "Fortalecem os abdominais, mas não queimam gordura localmente", es: "Fortalecen el abdomen, pero no queman grasa localmente", fr: "Ils renforcent les abdos sans brûler localement la graisse du ventre" },
      { ru: "Работают, только если делать их каждый день по 100+ раз", en: "They only work if you do 100+ every day", pt: "Só resultam se forem feitos todos os dias, mais de 100 vezes", es: "Solo funcionan si haces más de 100 cada día", fr: "Ils ne marchent qu'à plus de 100 par jour" },
      { ru: "Превращают жир на животе в мышцы", en: "They turn belly fat into muscle", pt: "Transformam a gordura da barriga em músculo", es: "Convierten la grasa de la barriga en músculo", fr: "Ils transforment la graisse du ventre en muscle" }
    ],
    correct: 1,
    explain: {
      ru: "Локальное жиросжигание — миф: организм расходует жир по всему телу, и порядок во многом задан генетикой. Жир на животе уходит при общем дефиците калорий, регулярной активности и хорошем сне. Скручивания укрепляют мышцы кора, но жир в мышцы не превращается.",
      en: "Spot reduction is a myth: the body draws on fat from all over, in a pattern largely set by genetics. Belly fat goes down with an overall energy deficit, regular activity and good sleep. Crunches build core strength, but fat never turns into muscle.",
      pt: "A perda de gordura localizada é um mito: o corpo vai buscar gordura a todo o lado, num padrão em grande parte genético. A barriga diminui com um défice energético global, atividade regular e bom sono. Os abdominais fortalecem o core, mas a gordura não se transforma em músculo.",
      es: "Quemar grasa localizada es un mito: el cuerpo tira de grasa de todas partes, con un patrón en gran parte genético. La barriga se reduce con un déficit calórico global, actividad regular y buen descanso. Los abdominales fortalecen el core, pero la grasa no se convierte en músculo.",
      fr: "La perte de graisse localisée est un mythe : le corps puise dans ses réserves partout, selon un schéma surtout génétique. Le ventre diminue avec un déficit énergétique global, une activité régulière et un bon sommeil. Les abdos renforcent la sangle abdominale, mais la graisse ne se change pas en muscle."
    }
  },
  {
    q: {
      ru: "Сколько активности в неделю нужно взрослым для здоровья, по рекомендациям ВОЗ?",
      en: "According to the WHO, how much activity do adults need each week for good health?",
      pt: "Segundo a OMS, quanta atividade física precisam os adultos por semana para ter saúde?",
      es: "Según la OMS, ¿cuánta actividad física necesitan los adultos a la semana para estar sanos?",
      fr: "Selon l'OMS, combien d'activité physique faut-il aux adultes chaque semaine pour être en bonne santé ?"
    },
    options: [
      { ru: "Достаточно 30 минут ходьбы раз в неделю", en: "A 30-minute walk once a week is enough", pt: "Basta caminhar 30 minutos uma vez por semana", es: "Basta con caminar 30 minutos una vez por semana", fr: "30 minutes de marche une fois par semaine suffisent" },
      { ru: "150–300 мин умеренного кардио + силовые 2+ дня в неделю", en: "150–300 min of moderate cardio + strength work on 2+ days", pt: "150–300 min de aeróbio moderado + força em 2 ou mais dias", es: "150–300 min de aeróbico moderado + fuerza 2 o más días", fr: "150–300 min d'endurance modérée + renforcement 2 jours ou plus" },
      { ru: "Минимум час интенсивных тренировок каждый день", en: "At least an hour of hard training every day", pt: "Pelo menos uma hora de treino intenso todos os dias", es: "Al menos una hora de entrenamiento intenso cada día", fr: "Au moins une heure d'entraînement intense chaque jour" },
      { ru: "Только силовые, кардио не обязательно", en: "Strength training only; cardio is optional", pt: "Só treino de força; o cardio é opcional", es: "Solo fuerza; el cardio es opcional", fr: "Seulement de la musculation, le cardio est facultatif" }
    ],
    correct: 1,
    explain: {
      ru: "ВОЗ советует взрослым 150–300 минут умеренной аэробной активности (или 75–150 минут интенсивной) в неделю плюс упражнения на укрепление мышц минимум 2 дня в неделю. Любая активность лучше, чем ничего, а больше — ещё полезнее.",
      en: "The WHO advises adults to do 150–300 minutes of moderate aerobic activity (or 75–150 minutes of vigorous activity) a week, plus muscle-strengthening exercise on 2 or more days. Every bit counts, and more brings extra benefits.",
      pt: "A OMS recomenda aos adultos 150 a 300 minutos de atividade aeróbia moderada (ou 75 a 150 de vigorosa) por semana, mais exercícios de fortalecimento muscular em 2 ou mais dias. Qualquer movimento conta, e fazer mais traz benefícios extra.",
      es: "La OMS recomienda a los adultos 150–300 minutos semanales de actividad aeróbica moderada (o 75–150 de vigorosa) y ejercicios de fortalecimiento muscular 2 o más días por semana. Todo movimiento cuenta, y hacer más aporta beneficios adicionales.",
      fr: "L'OMS recommande aux adultes 150 à 300 minutes d'activité d'endurance modérée (ou 75 à 150 minutes d'activité soutenue) par semaine, plus du renforcement musculaire au moins 2 jours. Chaque minute compte, et en faire plus apporte des bénéfices supplémentaires."
    }
  },
  {
    q: {
      ru: "Что, помимо мышц, помогают укреплять регулярные силовые тренировки?",
      en: "Besides muscles, what else does regular strength training help strengthen?",
      pt: "Além dos músculos, o que mais ajuda a fortalecer o treino de força regular?",
      es: "Además de los músculos, ¿qué más ayuda a fortalecer el entrenamiento de fuerza regular?",
      fr: "En plus des muscles, qu'est-ce que la musculation régulière aide à renforcer ?"
    },
    options: [
      { ru: "Ничего, они влияют только на мышцы", en: "Nothing, it only affects muscles", pt: "Nada, só afeta os músculos", es: "Nada, solo afecta a los músculos", fr: "Rien, elle n'agit que sur les muscles" },
      { ru: "Наоборот, со временем они ослабляют суставы", en: "On the contrary, it weakens joints over time", pt: "Pelo contrário, enfraquece as articulações com o tempo", es: "Al contrario, debilita las articulaciones con el tiempo", fr: "Au contraire, elle fragilise les articulations avec le temps" },
      { ru: "Они постепенно изнашивают кости из-за нагрузки", en: "It slowly wears bones down through the stress", pt: "Desgasta os ossos aos poucos por causa do esforço", es: "Desgasta poco a poco los huesos por el esfuerzo", fr: "Elle use peu à peu les os à cause des contraintes" },
      { ru: "Кости: нагрузка помогает сохранять и повышать их плотность", en: "Bones: loading them helps maintain and build density", pt: "Os ossos: a carga ajuda a manter e aumentar a sua densidade", es: "Los huesos: la carga ayuda a mantener y aumentar su densidad", fr: "Les os : la charge aide à maintenir et augmenter leur densité" }
    ],
    correct: 3,
    explain: {
      ru: "Кости реагируют на нагрузку: подъём весов и удары стимулируют клетки, строящие костную ткань, и помогают сохранить или повысить её плотность. Поэтому силовые советуют для профилактики остеопороза, особенно с возрастом. Начинайте с малых весов и повышайте постепенно.",
      en: "Bones respond to load: lifting and impact stimulate bone-building cells and help maintain or increase bone density. That's why strength training is recommended to help prevent osteoporosis, especially with age. Start light and progress gradually.",
      pt: "Os ossos respondem à carga: levantar pesos e o impacto estimulam as células que formam osso e ajudam a manter ou aumentar a densidade óssea. Por isso, o treino de força é recomendado para prevenir a osteoporose, sobretudo com a idade. O ideal é começar com pouco peso e progredir aos poucos.",
      es: "Los huesos responden a la carga: levantar pesos y los impactos estimulan las células que forman hueso y ayudan a mantener o aumentar la densidad ósea. Por eso se recomienda el entrenamiento de fuerza para prevenir la osteoporosis, sobre todo con la edad. Empieza con poco peso y progresa poco a poco.",
      fr: "Les os réagissent à la charge : soulever des poids et les impacts stimulent les cellules qui fabriquent l'os et aident à maintenir ou augmenter la densité osseuse. C'est pourquoi la musculation est conseillée pour prévenir l'ostéoporose, surtout avec l'âge. Commencez léger et progressez peu à peu."
    }
  },
  {
    q: {
      ru: "Как лучше всего разминаться прямо перед тяжёлыми приседаниями?",
      en: "What's the best way to warm up right before heavy squats?",
      pt: "Qual é a melhor forma de aquecer mesmo antes de agachamentos pesados?",
      es: "¿Cuál es la mejor forma de calentar justo antes de hacer sentadillas pesadas?",
      fr: "Quelle est la meilleure façon de s'échauffer juste avant des squats lourds ?"
    },
    options: [
      { ru: "Лёгкое кардио, динамические движения и разминочные подходы", en: "Light cardio, dynamic moves and lighter warm-up sets", pt: "Cardio leve, movimentos dinâmicos e séries de aquecimento leves", es: "Cardio suave, movimientos dinámicos y series ligeras de aproximación", fr: "Cardio léger, mouvements dynamiques et séries d'approche légères" },
      { ru: "Долгая статическая растяжка: минута и больше на каждую мышцу", en: "Long static stretches, a minute or more per muscle", pt: "Alongamentos estáticos longos, de um minuto ou mais por músculo", es: "Estiramientos estáticos largos, un minuto o más por músculo", fr: "De longs étirements statiques, une minute ou plus par muscle" },
      { ru: "Без разминки, чтобы не тратить силы перед подходом", en: "No warm-up, to save energy for the lift", pt: "Não aquecer, para não gastar energia antes do exercício", es: "No calentar, para no gastar energía antes del ejercicio", fr: "Pas d'échauffement, pour garder son énergie pour la série" },
      { ru: "Сразу взять максимальный вес, чтобы «разбудить» мышцы", en: "Go straight to your heaviest weight to “wake up” the muscles", pt: "Ir logo ao peso máximo para «acordar» os músculos", es: "Ir directo al peso máximo para «despertar» los músculos", fr: "Prendre directement la charge max pour « réveiller » les muscles" }
    ],
    correct: 0,
    explain: {
      ru: "Динамическая разминка разогревает мышцы и «репетирует» движение. Долгая статическая растяжка (примерно от 60 секунд на мышцу) прямо перед тяжёлой работой может ненадолго снизить силу и мощность. Длительную растяжку лучше оставить на конец тренировки или отдельное занятие.",
      en: "A dynamic warm-up raises muscle temperature and rehearses the movement. Long static stretches (roughly 60+ seconds per muscle) right before lifting can briefly reduce strength and power. Save longer stretching for after training or a separate session.",
      pt: "O aquecimento dinâmico aumenta a temperatura dos músculos e ensaia o movimento. Alongamentos estáticos longos (cerca de 60 segundos ou mais por músculo) mesmo antes de levantar podem reduzir temporariamente a força e a potência. Os alongamentos longos ficam melhor no fim do treino ou noutra sessão.",
      es: "El calentamiento dinámico eleva la temperatura muscular y ensaya el movimiento. Los estiramientos estáticos largos (unos 60 segundos o más por músculo) justo antes de levantar pueden reducir temporalmente la fuerza y la potencia. Deja los estiramientos largos para el final o para otra sesión.",
      fr: "Un échauffement dynamique élève la température des muscles et répète le geste. De longs étirements statiques (environ 60 secondes ou plus par muscle) juste avant de soulever peuvent réduire brièvement la force et la puissance. Gardez les étirements longs pour la fin de la séance ou une autre séance."
    }
  },
  {
    q: {
      ru: "Сколько белка в день примерно помогает большинству людей набирать мышцы при силовых?",
      en: "Roughly how much protein a day helps most people build muscle with strength training?",
      pt: "Que quantidade diária de proteína ajuda, em média, a ganhar músculo com treino de força?",
      es: "¿Cuánta proteína al día ayuda, aproximadamente, a ganar músculo con entrenamiento de fuerza?",
      fr: "Environ combien de protéines par jour aident à prendre du muscle avec la musculation ?"
    },
    options: [
      { ru: "Около 0,5 г на кг массы тела", en: "About 0.5 g per kg of body weight", pt: "Cerca de 0,5 g por kg de peso corporal", es: "Unos 0,5 g por kg de peso corporal", fr: "Environ 0,5 g par kg de poids corporel" },
      { ru: "Как можно больше: чем больше белка, тем больше мышц", en: "As much as possible: more protein, more muscle", pt: "O máximo possível: mais proteína, mais músculo", es: "Cuanta más mejor: más proteína, más músculo", fr: "Le plus possible : plus de protéines, plus de muscle" },
      { ru: "Около 1,6 г на кг массы тела", en: "About 1.6 g per kg of body weight", pt: "Cerca de 1,6 g por kg de peso corporal", es: "Unos 1,6 g por kg de peso corporal", fr: "Environ 1,6 g par kg de poids corporel" },
      { ru: "Неважно: значение имеют только тренировки", en: "It doesn't matter: only training counts", pt: "Não interessa: só o treino conta", es: "Da igual: solo cuenta el entrenamiento", fr: "Peu importe : seul l'entraînement compte" }
    ],
    correct: 2,
    explain: {
      ru: "Исследования показывают, что прирост мышц выходит на плато примерно на 1,6 г белка на кг в сутки (некоторым полезно до ~2,2 г). Сверх этого дополнительный белок почти ничего не даёт. При болезнях почек сначала посоветуйтесь с врачом.",
      en: "Studies show muscle gains level off at around 1.6 g of protein per kg a day (some people benefit up to about 2.2 g). Beyond that, extra protein adds little. People with kidney disease should check with a doctor first.",
      pt: "Os estudos mostram que o ganho muscular estabiliza por volta de 1,6 g de proteína por kg por dia (algumas pessoas beneficiam até cerca de 2,2 g). Acima disso, a proteína extra pouco acrescenta. Quem tem doença renal deve falar primeiro com o médico.",
      es: "Los estudios muestran que la ganancia muscular se estanca en torno a 1,6 g de proteína por kg al día (algunas personas se benefician hasta unos 2,2 g). Por encima de eso, la proteína extra aporta poco. Si tienes una enfermedad renal, consulta antes con tu médico.",
      fr: "Les études montrent que le gain musculaire plafonne vers 1,6 g de protéines par kg et par jour (certaines personnes en profitent jusqu'à environ 2,2 g). Au-delà, l'excédent apporte peu. En cas de maladie rénale, demandez d'abord l'avis d'un médecin."
    }
  },
  {
    q: {
      ru: "Сколько обычно стоит отдыхать между подходами в тяжёлых базовых упражнениях вроде приседаний?",
      en: "For heavy compound lifts like squats, how long should you usually rest between sets?",
      pt: "Em exercícios compostos pesados, como o agachamento, quanto tempo se deve descansar entre séries?",
      es: "En ejercicios multiarticulares pesados, como la sentadilla, ¿cuánto conviene descansar entre series?",
      fr: "Sur des exercices polyarticulaires lourds comme le squat, combien de temps se reposer entre les séries ?"
    },
    options: [
      { ru: "20–30 секунд, чтобы мышцы продолжали «гореть»", en: "20–30 s, so the muscles keep “burning”", pt: "20 a 30 segundos, para os músculos continuarem a «arder»", es: "20–30 segundos, para que el músculo siga «quemando»", fr: "20 à 30 s, pour que les muscles continuent à « brûler »" },
      { ru: "Всегда ровно 60 секунд, в любом упражнении", en: "Always exactly 60 s, whatever the exercise", pt: "Sempre exatamente 60 segundos, seja qual for o exercício", es: "Siempre 60 segundos exactos, sea cual sea el ejercicio", fr: "Toujours 60 s pile, quel que soit l'exercice" },
      { ru: "Пока пульс полностью не вернётся к пульсу покоя", en: "Until your heart rate is fully back to resting", pt: "Até a frequência cardíaca voltar totalmente ao repouso", es: "Hasta que el pulso vuelva del todo al de reposo", fr: "Jusqu'à ce que le pouls revienne complètement au repos" },
      { ru: "Около 2–3 минут, чтобы сохранить силы на следующий подход", en: "About 2–3 minutes, to keep strength for the next set", pt: "Cerca de 2 a 3 minutos, para manter a força na série seguinte", es: "Unos 2–3 minutos, para rendir bien en la siguiente serie", fr: "Environ 2 à 3 min, pour rester fort sur la série suivante" }
    ],
    correct: 3,
    explain: {
      ru: "Исследования показывают, что отдых около 2–3 минут в тяжёлых базовых упражнениях позволяет сделать больше повторений в следующих подходах, а это помогает росту силы и мышц. Само «жжение» от короткого отдыха мышцы не растит. В лёгких изолирующих упражнениях отдых может быть короче.",
      en: "Research suggests resting about 2–3 minutes on heavy compound lifts lets you do more reps in later sets, which supports strength and muscle growth. The “burn” from very short rests isn't what builds muscle. Shorter rests are fine for lighter single-joint exercises.",
      pt: "Os estudos sugerem que descansar cerca de 2 a 3 minutos nos exercícios compostos pesados permite fazer mais repetições nas séries seguintes, o que favorece a força e o músculo. O «ardor» dos descansos curtos não faz crescer o músculo. Em exercícios leves de isolamento, pode descansar-se menos.",
      es: "Los estudios indican que descansar unos 2–3 minutos en ejercicios multiarticulares pesados permite hacer más repeticiones en las series siguientes, lo que favorece la fuerza y el músculo. La «quemazón» del descanso corto no hace crecer el músculo. En ejercicios ligeros de aislamiento, basta con menos.",
      fr: "Selon les études, environ 2 à 3 minutes de repos sur les exercices polyarticulaires lourds permettent de faire plus de répétitions ensuite, ce qui favorise la force et la prise de muscle. La « brûlure » des repos courts ne fait pas grossir le muscle. Sur l'isolation légère, on peut se reposer moins."
    }
  },
  {
    q: {
      ru: "Вредны ли глубокие приседания (бёдра ниже параллели) для здоровых коленей?",
      en: "Are deep squats (thighs below parallel) bad for healthy knees?",
      pt: "Os agachamentos profundos (coxas abaixo da paralela) fazem mal a joelhos saudáveis?",
      es: "¿Son malas las sentadillas profundas (muslos por debajo de la paralela) para unas rodillas sanas?",
      fr: "Les squats profonds (cuisses sous la parallèle) sont-ils mauvais pour des genoux en bonne santé ?"
    },
    options: [
      { ru: "Да, приседать ниже 90° всегда вредно для связок колена", en: "Yes, going below 90° always damages the knee ligaments", pt: "Sim, descer abaixo dos 90° danifica sempre os ligamentos", es: "Sí, bajar de 90° siempre daña los ligamentos", fr: "Oui, descendre sous 90° abîme toujours les ligaments" },
      { ru: "Нет, при правильной технике и постепенной нагрузке они безопасны", en: "No, with good technique and gradual loading they're safe", pt: "Não, com boa técnica e carga progressiva são seguros", es: "No, con buena técnica y carga progresiva son seguras", fr: "Non, avec une bonne technique et une charge progressive, ils sont sûrs" },
      { ru: "Да, поэтому колени никогда не должны выходить за носки", en: "Yes, so knees must never go past the toes", pt: "Sim, por isso os joelhos nunca devem passar a ponta dos pés", es: "Sí, por eso las rodillas nunca deben pasar de la punta del pie", fr: "Oui, les genoux ne doivent jamais dépasser la pointe des pieds" },
      { ru: "Безопасны только без дополнительного веса", en: "They're only safe without added weight", pt: "Só são seguros sem peso adicional", es: "Solo son seguras sin peso añadido", fr: "Ils ne sont sûrs que sans charge additionnelle" }
    ],
    correct: 1,
    explain: {
      ru: "Исследования не показали, что глубокие приседания с правильной техникой и разумным весом вредят здоровым коленям, а мышцы при этом работают в большей амплитуде. Выход коленей за носки для многих естественен. При боли или старой травме сначала обратитесь к врачу или физиотерапевту.",
      en: "Research hasn't shown that deep squats with good technique and sensible loads harm healthy knees, and they train the muscles through a fuller range. Knees moving past the toes is natural for many people. If you have pain or a past injury, see a doctor or physio first.",
      pt: "Não há provas de que agachamentos profundos, com boa técnica e cargas sensatas, prejudiquem joelhos saudáveis, e trabalham os músculos numa amplitude maior. Para muitas pessoas, é natural os joelhos passarem a ponta dos pés. Em caso de dor ou lesão anterior, convém consultar um médico ou fisioterapeuta.",
      es: "No hay pruebas de que las sentadillas profundas con buena técnica y cargas razonables dañen unas rodillas sanas, y trabajan los músculos en un recorrido mayor. Que las rodillas pasen la punta del pie es natural en muchas personas. Si tienes dolor o una lesión previa, consulta antes a un médico o fisio.",
      fr: "Rien ne montre que des squats profonds bien exécutés, avec des charges raisonnables, abîment des genoux sains, et ils sollicitent les muscles sur une plus grande amplitude. Dépasser les orteils avec les genoux est naturel pour beaucoup. En cas de douleur ou d'ancienne blessure, consultez d'abord un médecin ou un kiné."
    }
  }
];
