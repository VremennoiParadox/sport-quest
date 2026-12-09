// Sport Quest — Skating quiz data (10 questions, 5 languages)
window.SQ_QUIZZES = window.SQ_QUIZZES || {};
window.SQ_QUIZZES.skating = [
  {
    q: {
      ru: "Почему лёд такой скользкий под лезвием конька?",
      en: "Why is ice so slippery under a skate blade?",
      pt: "Porque é que o gelo é tão escorregadio debaixo da lâmina de um patim?",
      es: "¿Por qué el hielo es tan resbaladizo bajo la cuchilla de un patín?",
      fr: "Pourquoi la glace est-elle si glissante sous la lame d'un patin ?"
    },
    options: [
      { ru: "Давление лезвия растапливает лёд в воду", en: "The blade's pressure melts the ice into water", pt: "A pressão da lâmina derrete o gelo e transforma-o em água", es: "La presión de la cuchilla derrite el hielo y lo convierte en agua", fr: "La pression de la lame fait fondre la glace en eau" },
      { ru: "Лёд идеально гладкий, и трения нет совсем", en: "Ice is perfectly smooth, with no friction at all", pt: "O gelo é perfeitamente liso e não tem atrito nenhum", es: "El hielo es perfectamente liso y no tiene nada de fricción", fr: "La glace est parfaitement lisse, sans aucun frottement" },
      { ru: "На его поверхности есть тонкий, почти жидкий слой молекул", en: "Its surface has a thin, liquid-like layer of molecules", pt: "A superfície tem uma camada fina de moléculas quase líquida", es: "Su superficie tiene una fina capa de moléculas casi líquida", fr: "Sa surface porte une fine couche de molécules presque liquide" },
      { ru: "Лезвия коньков покрыты специальной смазкой", en: "Skate blades are coated with a special grease", pt: "As lâminas dos patins têm uma gordura especial", es: "Las cuchillas de los patines llevan una grasa especial", fr: "Les lames de patins sont enduites d'une graisse spéciale" }
    ],
    correct: 2,
    explain: {
      ru: "Молекулы на поверхности льда слабо связаны и образуют очень тонкий, почти жидкий слой — даже при морозе. Давления лезвия слишком мало, чтобы растопить лёд, поэтому старое объяснение в основном неверно.",
      en: "The surface molecules of ice are loosely bound and form a very thin, liquid-like layer, even well below 0 °C. A blade's pressure is far too weak to melt ice by itself, so that old explanation is largely wrong.",
      pt: "As moléculas da superfície do gelo estão pouco presas e formam uma camada muito fina, quase líquida, mesmo abaixo de 0 °C. A pressão da lâmina é demasiado fraca para derreter o gelo — essa explicação antiga está em grande parte errada.",
      es: "Las moléculas de la superficie del hielo están poco unidas y forman una capa muy fina, casi líquida, incluso por debajo de 0 °C. La presión de la cuchilla es demasiado débil para derretir el hielo: esa vieja explicación es en gran parte errónea.",
      fr: "Les molécules de surface de la glace sont peu liées et forment une couche très fine, presque liquide, même sous 0 °C. La pression d'une lame est bien trop faible pour faire fondre la glace : cette vieille explication est en grande partie fausse."
    }
  },
  {
    q: {
      ru: "Какая травма — одна из самых частых на роликах?",
      en: "Which injury is among the most common in roller and inline skating?",
      pt: "Qual destas lesões é das mais comuns na patinagem com patins de rodas e patins em linha?",
      es: "¿Qué lesión es una de las más frecuentes en el patinaje sobre ruedas y en línea?",
      fr: "Quelle blessure fait partie des plus fréquentes en patins à roulettes et en rollers ?"
    },
    options: [
      { ru: "Перелом запястья при падении на вытянутые руки", en: "Wrist fractures from falling onto outstretched hands", pt: "Fratura do pulso ao cair sobre as mãos esticadas", es: "Fractura de muñeca al caer sobre las manos extendidas", fr: "La fracture du poignet en tombant sur les mains tendues" },
      { ru: "Растяжение голеностопа, когда нога подворачивается", en: "Ankle sprains when the foot rolls inside the boot", pt: "Entorse do tornozelo quando o pé torce dentro da bota", es: "Esguince de tobillo al doblarse el pie dentro de la bota", fr: "L'entorse de la cheville quand le pied tourne dans la chaussure" },
      { ru: "Разрыв связок колена при скручивании", en: "Torn knee ligaments from twisting", pt: "Rotura de ligamentos do joelho ao rodar o corpo", es: "Rotura de ligamentos de la rodilla al girar", fr: "La rupture d'un ligament du genou en pivotant" },
      { ru: "Перегрузка поясницы из-за постоянного наклона вперёд", en: "Lower-back strain from leaning forward all the time", pt: "Lesão lombar por andar sempre inclinado para a frente", es: "Sobrecarga lumbar por ir siempre inclinado hacia delante", fr: "La douleur lombaire à force d'être penché en avant" }
    ],
    correct: 0,
    explain: {
      ru: "Падая, человек инстинктивно выставляет руки, и удар приходится на запястье. Защита запястий сильно снижает этот риск, а ещё полезно научиться падать, не приземляясь на прямые руки.",
      en: "When people fall, they instinctively throw out their arms, so the wrist takes the hit. Wrist guards greatly reduce this risk, and it helps to learn to fall without landing on straight arms.",
      pt: "Ao cair, levamos instintivamente os braços à frente e é o pulso que recebe o impacto. As proteções de pulso reduzem muito este risco, e convém aprender a cair sem aterrar com os braços esticados.",
      es: "Al caer, estiramos los brazos por instinto y la muñeca recibe el golpe. Las muñequeras de protección reducen mucho este riesgo, y conviene aprender a caer sin apoyarse con los brazos rectos.",
      fr: "En tombant, on tend les bras par réflexe et c'est le poignet qui encaisse le choc. Les protège-poignets réduisent fortement ce risque, et il vaut mieux apprendre à tomber sans se réceptionner bras tendus."
    }
  },
  {
    q: {
      ru: "На роликах толчок идёт в сторону, а не назад. Какие мышцы это особенно тренирует?",
      en: "On inline skates you push sideways, not straight back. Which muscles does this train especially well?",
      pt: "Nos patins em linha, o impulso é para o lado e não para trás. Que músculos é que isto treina sobretudo?",
      es: "En patines en línea el impulso va hacia un lado, no hacia atrás. ¿Qué músculos trabaja esto sobre todo?",
      fr: "En rollers, la poussée se fait sur le côté, pas vers l'arrière. Quels muscles cela fait-il surtout travailler ?"
    },
    options: [
      { ru: "В основном икры, как при беге", en: "Mostly the calves, just like running", pt: "Sobretudo os gémeos, como na corrida", es: "Sobre todo los gemelos, como al correr", fr: "Surtout les mollets, comme en course à pied" },
      { ru: "В основном руки и плечи, которые активно работают", en: "Mostly the arms and shoulders, which swing hard", pt: "Sobretudo os braços e os ombros, que balançam muito", es: "Sobre todo brazos y hombros, que se balancean mucho", fr: "Surtout les bras et les épaules, qui balancent fort" },
      { ru: "Только переднюю поверхность бедра", en: "Only the front of the thighs", pt: "Apenas a parte da frente das coxas", es: "Solo la parte delantera de los muslos", fr: "Seulement l'avant des cuisses" },
      { ru: "Боковые мышцы таза, например среднюю ягодичную", en: "The outer hip muscles, such as the gluteus medius", pt: "Os músculos laterais da anca, como o glúteo médio", es: "Los músculos laterales de la cadera, como el glúteo medio", fr: "Les muscles latéraux de la hanche, comme le moyen fessier" }
    ],
    correct: 3,
    explain: {
      ru: "При каждом шаге нога отталкивается в сторону, поэтому активно работают отводящие мышцы бедра (например, средняя ягодичная), а также ягодицы, бёдра и чувство равновесия. Бег и велосипед, где движение идёт прямо, нагружают эти мышцы гораздо меньше.",
      en: "Each stride pushes the leg outward, so the hip abductors such as the gluteus medius work hard, along with the glutes, thighs and balance. Running and cycling, which move straight ahead, train these side muscles much less.",
      pt: "Em cada passada a perna empurra para fora, por isso os abdutores da anca, como o glúteo médio, trabalham muito, tal como os glúteos, as coxas e o equilíbrio. A corrida e o ciclismo, feitos em linha reta, treinam muito menos estes músculos laterais.",
      es: "En cada zancada la pierna empuja hacia fuera, así que trabajan mucho los abductores de la cadera, como el glúteo medio, además de glúteos, muslos y equilibrio. Correr o pedalear, que van en línea recta, entrenan mucho menos estos músculos laterales.",
      fr: "À chaque poussée, la jambe part vers l'extérieur : les abducteurs de la hanche, comme le moyen fessier, travaillent beaucoup, tout comme les fessiers, les cuisses et l'équilibre. La course et le vélo, qui vont tout droit, sollicitent bien moins ces muscles latéraux."
    }
  },
  {
    q: {
      ru: "Во время вращения фигуристка прижимает руки к телу. Что произойдёт?",
      en: "During a spin, a figure skater pulls her arms in close to her body. What happens?",
      pt: "Durante uma pirueta, uma patinadora encosta os braços ao corpo. O que acontece?",
      es: "Durante una pirueta, una patinadora pega los brazos al cuerpo. ¿Qué ocurre?",
      fr: "Pendant une pirouette, une patineuse ramène ses bras contre son corps. Que se passe-t-il ?"
    },
    options: [
      { ru: "Она замедлится: руки сработают как тормоз", en: "She slows down, because her arms act as a brake", pt: "Abranda, porque os braços funcionam como travão", es: "Va más despacio: los brazos hacen de freno", fr: "Elle ralentit, car les bras font office de frein" },
      { ru: "Она закрутится быстрее, хотя ноги не толкаются сильнее", en: "She spins faster, with no extra push from her legs", pt: "Roda mais depressa, sem fazer mais força com as pernas", es: "Gira más rápido, sin empujar más con las piernas", fr: "Elle tourne plus vite, sans pousser davantage avec les jambes" },
      { ru: "Ничего: скорость зависит только от ног", en: "Nothing changes: only the legs control speed", pt: "Nada: a velocidade depende só das pernas", es: "Nada: la velocidad solo depende de las piernas", fr: "Rien : seules les jambes règlent la vitesse" },
      { ru: "Закружится голова, но скорость не изменится", en: "She gets dizzier, but her speed stays the same", pt: "Fica mais tonta, mas mantém a mesma velocidade", es: "Se marea antes, pero gira igual de rápido", fr: "Elle a plus vite le tournis, mais garde la même vitesse" }
    ],
    correct: 1,
    explain: {
      ru: "Это закон сохранения момента импульса: когда масса приближается к оси вращения, вращение ускоряется. Если снова развести руки, вращение замедлится — так фигуристы и выходят из него.",
      en: "This is conservation of angular momentum: when mass moves closer to the axis of rotation, the spin speeds up. Opening the arms again slows it down, which is how skaters come out of a spin.",
      pt: "É a conservação do momento angular: quando a massa se aproxima do eixo de rotação, a rotação acelera. Ao abrir de novo os braços, a pirueta abranda — é assim que os patinadores saem dela.",
      es: "Es la conservación del momento angular: cuando la masa se acerca al eje de giro, la rotación se acelera. Al volver a abrir los brazos, el giro se frena, y así es como los patinadores salen de la pirueta.",
      fr: "C'est la conservation du moment cinétique : quand la masse se rapproche de l'axe de rotation, la rotation accélère. En rouvrant les bras, la pirouette ralentit, et c'est ainsi que les patineurs en sortent."
    }
  },
  {
    q: {
      ru: "На колёсах роликов пишут, например, 78A или 88A. Что означает большее число?",
      en: "Roller skate wheels are marked like 78A or 88A. What does a higher number mean?",
      pt: "As rodas dos patins têm marcações como 78A ou 88A. O que significa um número mais alto?",
      es: "Las ruedas de los patines llevan marcas como 78A u 88A. ¿Qué indica un número más alto?",
      fr: "Les roues de rollers portent des valeurs comme 78A ou 88A. Que signifie un chiffre plus élevé ?"
    },
    options: [
      { ru: "Колесо мягче: лучше держит и гасит неровности", en: "A softer wheel that grips and absorbs bumps better", pt: "Roda mais macia: agarra melhor e absorve os solavancos", es: "Rueda más blanda: agarra mejor y absorbe los baches", fr: "Roue plus tendre : accroche et amortit mieux" },
      { ru: "Колесо твёрже: быстрее на гладком полу, но хуже сцепление", en: "A harder wheel: faster on smooth floors, but less grip", pt: "Roda mais dura: rápida em piso liso, mas com menos aderência", es: "Rueda más dura: más rápida en suelo liso, pero agarra menos", fr: "Roue plus dure : plus rapide sur sol lisse, mais adhère moins" },
      { ru: "Больший диаметр колеса в миллиметрах", en: "A bigger wheel diameter, in millimetres", pt: "Maior diâmetro da roda, em milímetros", es: "Mayor diámetro de la rueda, en milímetros", fr: "Un plus grand diamètre, en millimètres" },
      { ru: "Колесо предназначено только для детей", en: "A wheel made for children only", pt: "Roda feita só para crianças", es: "Rueda pensada solo para niños", fr: "Une roue réservée aux enfants" }
    ],
    correct: 1,
    explain: {
      ru: "Это жёсткость по шкале дюрометра A: чем больше число, тем твёрже колесо. Жёсткие колёса быстро катятся по гладкому полу в зале, а мягкие (примерно 78–85A) лучше держат и гасят вибрацию на шершавом асфальте.",
      en: "It's hardness on the durometer A scale: the higher the number, the harder the wheel. Hard wheels roll fast on smooth indoor floors, while softer ones (about 78–85A) grip better and absorb vibration on rough outdoor asphalt.",
      pt: "É a dureza na escala de durómetro A: quanto maior o número, mais dura é a roda. As rodas duras deslizam depressa em pisos interiores lisos; as mais macias (cerca de 78–85A) agarram melhor e absorvem a vibração no asfalto rugoso.",
      es: "Es la dureza en la escala de durómetro A: cuanto más alto el número, más dura es la rueda. Las duras ruedan rápido en suelos interiores lisos; las más blandas (unos 78–85A) agarran mejor y absorben la vibración en asfalto rugoso.",
      fr: "C'est la dureté sur l'échelle de duromètre A : plus le chiffre est élevé, plus la roue est dure. Les roues dures filent sur les sols lisses en salle ; les plus tendres (environ 78–85A) accrochent mieux et absorbent les vibrations sur l'asphalte rugueux."
    }
  },
  {
    q: {
      ru: "Как выглядит лезвие фигурного конька снизу?",
      en: "What does a figure skate blade look like from below?",
      pt: "Como é, vista por baixo, a lâmina de um patim de patinagem artística?",
      es: "¿Cómo es, vista desde abajo, la cuchilla de un patín de patinaje artístico?",
      fr: "À quoi ressemble, vue de dessous, la lame d'un patin de patinage artistique ?"
    },
    options: [
      { ru: "Одно острое ребро, как у ножа", en: "A single sharp edge, like a knife", pt: "Uma única aresta afiada, como uma faca", es: "Un solo filo afilado, como un cuchillo", fr: "Une seule carre tranchante, comme un couteau" },
      { ru: "Плоская полоса без рёбер", en: "A flat strip with no edges", pt: "Uma tira plana, sem arestas", es: "Una tira plana, sin filos", fr: "Une bande plate, sans carres" },
      { ru: "Круглое, как трубка, чтобы лучше скользить", en: "Rounded like a tube, to glide better", pt: "Arredondada como um tubo, para deslizar melhor", es: "Redondeada como un tubo, para deslizar mejor", fr: "Arrondie comme un tube, pour mieux glisser" },
      { ru: "Два ребра с желобком между ними и зубцы спереди", en: "Two edges with a hollow between them, plus a toe pick", pt: "Duas arestas com um sulco entre elas e dentes na ponta", es: "Dos filos con una ranura entre ellos y dientes en la punta", fr: "Deux carres séparées par un creux, et des pointes à l'avant" }
    ],
    correct: 3,
    explain: {
      ru: "Низ лезвия прошлифован с неглубоким желобком, поэтому у него два ребра — внутреннее и внешнее, которые врезаются в лёд на поворотах. Зубцы спереди помогают в некоторых прыжках и вращениях, а новичок, слишком наклонившись вперёд, может за них зацепиться.",
      en: "The underside is ground with a shallow hollow, creating an inside and an outside edge that bite into the ice on turns. The jagged toe pick at the front helps with some jumps and spins; a beginner who leans too far forward can trip on it.",
      pt: "A base da lâmina tem um sulco pouco fundo, o que cria duas arestas, interior e exterior, que se cravam no gelo nas curvas. Os dentes na ponta ajudam em alguns saltos e piruetas; quem começa pode tropeçar neles se se inclinar demasiado para a frente.",
      es: "La base de la cuchilla tiene una ranura poco profunda que forma dos filos, interior y exterior, que se clavan en el hielo en las curvas. Los dientes de la punta ayudan en algunos saltos y giros; un principiante puede tropezar con ellos si se inclina demasiado hacia delante.",
      fr: "Le dessous de la lame est affûté en creux, ce qui forme deux carres, intérieure et extérieure, qui mordent la glace dans les courbes. Les pointes à l'avant servent à certains sauts et pirouettes ; un débutant qui se penche trop en avant peut s'y accrocher."
    }
  },
  {
    q: {
      ru: "Вы чувствуете, что сейчас упадёте на роликах. Что безопаснее всего сделать?",
      en: "You feel you're about to fall on roller skates. What is the safest thing to do?",
      pt: "Sentes que vais cair de patins. Qual é a reação mais segura?",
      es: "Notas que te vas a caer con los patines. ¿Qué es lo más seguro?",
      fr: "Tu sens que tu vas tomber en rollers. Quel est le geste le plus sûr ?"
    },
    options: [
      { ru: "Согнуть колени, присесть и упасть на бок, прижав подбородок", en: "Bend your knees, get low and go down sideways, chin tucked", pt: "Dobrar os joelhos, baixar o corpo e cair de lado, queixo recolhido", es: "Flexionar las rodillas, agacharte y caer de lado, barbilla recogida", fr: "Plier les genoux, se baisser et tomber sur le côté, menton rentré" },
      { ru: "Выпрямить ноги и отклониться назад, чтобы удержаться", en: "Straighten your legs and lean back to stay upright", pt: "Esticar as pernas e inclinar o corpo para trás para não cair", es: "Estirar las piernas e inclinarte hacia atrás para no caer", fr: "Tendre les jambes et se pencher en arrière pour tenir debout" },
      { ru: "Выставить вперёд прямые руки, чтобы смягчить удар", en: "Throw your straight arms forward to catch yourself", pt: "Atirar os braços esticados para a frente para amparar a queda", es: "Lanzar los brazos rectos hacia delante para frenar el golpe", fr: "Tendre les bras devant soi pour amortir la chute" },
      { ru: "Сесть прямо назад, на ягодицы — там мягче всего", en: "Sit straight back onto your bottom, the best-padded spot", pt: "Cair para trás e sentar-se: é a zona mais almofadada", es: "Caer hacia atrás, sentado: es la zona más acolchada", fr: "Tomber en arrière sur les fesses : c'est bien rembourré" }
    ],
    correct: 0,
    explain: {
      ru: "Если согнуть колени, центр тяжести опускается, и падение становится короче и мягче. Безопаснее уходить вбок на мягкие части тела, прижав подбородок к груди, чем приземляться на прямые руки или падать назад.",
      en: "Bending your knees lowers your centre of gravity, so the fall is shorter and softer. Going down sideways onto padded areas, chin tucked to protect the head, is safer than landing on straight arms or falling backwards.",
      pt: "Dobrar os joelhos baixa o centro de gravidade, por isso a queda é mais curta e suave. Cair de lado sobre zonas protegidas, com o queixo junto ao peito para proteger a cabeça, é mais seguro do que aterrar com os braços esticados ou cair para trás.",
      es: "Flexionar las rodillas baja el centro de gravedad, así que la caída es más corta y suave. Caer de lado sobre zonas protegidas, con la barbilla pegada al pecho para proteger la cabeza, es más seguro que apoyarse con los brazos rectos o caer hacia atrás.",
      fr: "Plier les genoux abaisse le centre de gravité : la chute est plus courte et plus douce. Tomber sur le côté, sur les zones protégées, menton rentré pour protéger la tête, est plus sûr que se réceptionner bras tendus ou tomber en arrière."
    }
  },
  {
    q: {
      ru: "Зачем конькобежцы бегут в такой глубокой посадке?",
      en: "Why do speed skaters race in such a deep crouch?",
      pt: "Porque é que os patinadores de velocidade correm tão agachados?",
      es: "¿Por qué los patinadores de velocidad compiten tan agachados?",
      fr: "Pourquoi les patineurs de vitesse courent-ils aussi accroupis ?"
    },
    options: [
      { ru: "Иначе на длинных лезвиях не удержать равновесие", en: "It's the only way to balance on such long blades", pt: "É a única forma de manter o equilíbrio em lâminas compridas", es: "Es la única forma de mantener el equilibrio con cuchillas largas", fr: "C'est le seul moyen de tenir en équilibre sur de longues lames" },
      { ru: "Чтобы вес тела сильнее вдавливал лезвия в лёд", en: "So their weight presses the blades deeper into the ice", pt: "Para o peso do corpo cravar mais as lâminas no gelo", es: "Para que el peso del cuerpo clave más las cuchillas en el hielo", fr: "Pour que leur poids enfonce davantage les lames dans la glace" },
      { ru: "Чтобы снизить сопротивление воздуха, главный тормоз на скорости", en: "To cut air resistance, which slows them most at speed", pt: "Para reduzir a resistência do ar, o maior travão a alta velocidade", es: "Para reducir la resistencia del aire, lo que más los frena", fr: "Pour réduire la résistance de l'air, leur principal frein" },
      { ru: "Чтобы спина отдыхала во время забега", en: "To rest their back muscles during the race", pt: "Para descansar os músculos das costas durante a prova", es: "Para descansar la espalda durante la carrera", fr: "Pour reposer leur dos pendant la course" }
    ],
    correct: 2,
    explain: {
      ru: "Элитные конькобежцы разгоняются примерно до 50–60 км/ч, и на такой скорости больше всего тормозит именно воздух. Низкая посадка уменьшает площадь тела навстречу потоку, а сильно согнутые колени позволяют дольше толкаться в сторону.",
      en: "Elite speed skaters reach about 50–60 km/h, and at that speed air is what slows them most. A low position shrinks the body area facing the wind, and deeply bent knees let them push sideways for longer.",
      pt: "Os patinadores de elite chegam a cerca de 50–60 km/h e, a essa velocidade, é o ar que mais os trava. A posição baixa reduz a área do corpo virada para o vento, e os joelhos bem fletidos permitem empurrar para o lado durante mais tempo.",
      es: "Los patinadores de élite alcanzan unos 50–60 km/h y, a esa velocidad, lo que más los frena es el aire. La postura baja reduce la superficie del cuerpo expuesta al viento, y las rodillas muy flexionadas permiten empujar hacia el lado durante más tiempo.",
      fr: "Les meilleurs patineurs atteignent environ 50 à 60 km/h, et à cette vitesse c'est l'air qui les freine le plus. La position basse réduit la surface du corps exposée au vent, et les genoux très fléchis permettent de pousser plus longtemps sur le côté."
    }
  },
  {
    q: {
      ru: "Что верно о быстром катании на роликах по сравнению с бегом?",
      en: "Compared with running, what is true about inline skating at a brisk pace?",
      pt: "Comparada com a corrida, o que é verdade sobre a patinagem em linha a ritmo vivo?",
      es: "Comparado con correr, ¿qué es cierto sobre patinar en línea a buen ritmo?",
      fr: "Comparé à la course à pied, que peut-on dire du roller à bon rythme ?"
    },
    options: [
      { ru: "Оно слишком лёгкое, чтобы считаться кардио", en: "It's too gentle to count as real cardio", pt: "É demasiado suave para contar como cardio a sério", es: "Es demasiado suave para contar como cardio de verdad", fr: "C'est trop doux pour compter comme du vrai cardio" },
      { ru: "Оно вреднее для колен из-за вибрации", en: "It's worse for the knees because of the vibration", pt: "É pior para os joelhos por causa da vibração", es: "Es peor para las rodillas por la vibración", fr: "C'est pire pour les genoux à cause des vibrations" },
      { ru: "Оно сжигает гораздо больше калорий, чем бег, при любом темпе", en: "It burns far more calories than running, at any pace", pt: "Gasta muito mais calorias do que correr, a qualquer ritmo", es: "Quema muchas más calorías que correr, a cualquier ritmo", fr: "Ça brûle bien plus de calories que courir, à n'importe quelle allure" },
      { ru: "Это сравнимое кардио, но с меньшей ударной нагрузкой на суставы", en: "A similar cardio workout, with less impact on the joints", pt: "Um cardio semelhante, com menos impacto nas articulações", es: "Un cardio parecido, con menos impacto en las articulaciones", fr: "Un cardio comparable, avec moins de chocs pour les articulations" }
    ],
    correct: 3,
    explain: {
      ru: "При скольжении нет повторяющихся ударов о землю, как при беге, поэтому колени и тазобедренные суставы нагружаются меньше. В бодром темпе ролики хорошо разгоняют пульс и дают полноценное кардио, но при медленном катании расход энергии заметно ниже.",
      en: "Gliding avoids the repeated landing shock of running, so knees and hips take less impact. At a brisk, steady pace, skating raises the heart rate enough for a solid cardio workout, but a slow, easy roll burns noticeably less.",
      pt: "Ao deslizar não há o impacto repetido de cada passada da corrida, por isso joelhos e ancas sofrem menos. A ritmo vivo e constante, patinar sobe bem a frequência cardíaca e é um bom treino cardiovascular, mas a passear devagar gasta-se bastante menos.",
      es: "Al deslizarse no hay el impacto repetido de cada zancada al correr, así que rodillas y caderas sufren menos. A un ritmo vivo y constante, patinar sube bien el pulso y es un buen entrenamiento cardiovascular, pero paseando despacio se gasta bastante menos.",
      fr: "En glissant, on évite le choc répété de chaque foulée, donc genoux et hanches encaissent moins. À un rythme soutenu et régulier, le roller fait bien monter le cœur et offre un vrai travail cardio, mais une balade tranquille dépense nettement moins."
    }
  },
  {
    q: {
      ru: "Нужен ли шлем новичку на катке, или он только для роликов?",
      en: "Does a beginner at an ice rink need a helmet, or is that only for roller skating?",
      pt: "Um principiante na pista de gelo precisa de capacete, ou isso é só para os patins de rodas?",
      es: "¿Necesita casco un principiante en la pista de hielo, o solo se usa con patines de ruedas?",
      fr: "Un débutant à la patinoire a-t-il besoin d'un casque, ou est-ce seulement pour le roller ?"
    },
    options: [
      { ru: "Нет: на льду скорость маленькая, падения безобидны", en: "No: on ice you go slowly, so falls are harmless", pt: "Não: no gelo anda-se devagar e as quedas são inofensivas", es: "No: en el hielo se va despacio y las caídas son inofensivas", fr: "Non : sur la glace on va lentement, les chutes sont sans danger" },
      { ru: "Только хоккеистам, а при обычном катании — никогда", en: "Only for hockey players, never for leisure skating", pt: "Só para jogadores de hóquei, nunca na patinagem de lazer", es: "Solo para jugadores de hockey, nunca en el patinaje recreativo", fr: "Seulement pour le hockey, jamais pour le patinage de loisir" },
      { ru: "Да: новички часто падают назад, а лёд очень твёрдый", en: "Yes: beginners often fall backwards, and ice is very hard", pt: "Sim: quem começa cai muitas vezes para trás e o gelo é muito duro", es: "Sí: los principiantes suelen caer hacia atrás y el hielo es muy duro", fr: "Oui : on tombe souvent en arrière, et la glace est très dure" },
      { ru: "Нет: шлем мешает держать равновесие", en: "No: a helmet makes balancing harder", pt: "Não: o capacete dificulta o equilíbrio", es: "No: el casco dificulta mantener el equilibrio", fr: "Non : le casque gêne l'équilibre" }
    ],
    correct: 2,
    explain: {
      ru: "Учась кататься, люди часто падают, нередко назад, и могут удариться затылком о твёрдый лёд. Многие организации по безопасности советуют шлем детям и начинающим — и на льду, и на роликах.",
      en: "Falls are frequent when learning, often backwards, and the back of the head can hit the hard ice. Many safety organisations recommend helmets for children and beginners on ice, just as on wheels.",
      pt: "Quem está a aprender cai com frequência, muitas vezes para trás, e pode bater com a nuca no gelo duro. Muitas organizações de segurança recomendam capacete para crianças e principiantes, tanto no gelo como nos patins de rodas.",
      es: "Quien está aprendiendo se cae a menudo, muchas veces hacia atrás, y puede golpearse la nuca contra el hielo duro. Muchas organizaciones de seguridad recomiendan casco a niños y principiantes, tanto en el hielo como sobre ruedas.",
      fr: "Quand on apprend, les chutes sont fréquentes, souvent en arrière, et l'arrière de la tête peut heurter la glace dure. De nombreux organismes de sécurité conseillent le casque aux enfants et aux débutants, sur la glace comme sur roulettes."
    }
  }
];
