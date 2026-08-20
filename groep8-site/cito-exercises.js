// Cito en doorstroomtoets — oefeningen en kennis

const CITO_EXERCISES = {
  cito_kennis: [
    {
      type: 'choice',
      q: {
        nl: 'Wat zijn Cito en doorstroomtoets?',
        en: 'What are Cito and doorstroomtoets?',
      },
      answer: 1,
      choices: [
        { nl: 'Een toets alleen voor rekenen', en: 'A test only for math' },
        { nl: 'Een standaard toets in groep 8 op veel basisscholen', en: 'A standard test in grade 8 at many primary schools' },
        { nl: 'Een toets voor groep 1', en: 'A test for grade 1' },
        { nl: 'Een gymtoets', en: 'A gym test' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'In welke groep maak je meestal Cito of de doorstroomtoets?',
        en: 'In which grade do you usually take Cito or the doorstroomtoets?',
      },
      answer: 2,
      choices: [
        { nl: 'Groep 6', en: 'Grade 6' },
        { nl: 'Groep 7', en: 'Grade 7' },
        { nl: 'Groep 8', en: 'Grade 8' },
        { nl: 'Groep 4', en: 'Grade 4' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Welke vakken komen vaak in Cito en doorstroomtoets voor?',
        en: 'Which subjects often appear on Cito and doorstroomtoets?',
      },
      answer: 0,
      choices: [
        { nl: 'Rekenen, taal, begrijpend lezen (en soms andere vakken)', en: 'Math, language, reading comprehension (and sometimes other subjects)' },
        { nl: 'Alleen tekenen', en: 'Only art' },
        { nl: 'Alleen muziek', en: 'Only music' },
        { nl: 'Alleen gym', en: 'Only gym' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Wat is een schooladvies?',
        en: 'What is a school advice (schooladvies)?',
      },
      answer: 2,
      choices: [
        { nl: 'Het cijfer van je huiswerk', en: 'Your homework grade' },
        { nl: 'De lengte van de school', en: 'The length of the school' },
        { nl: 'Het advies van school over welk voortgezet onderwijs past', en: 'The school\'s advice on which secondary level fits you' },
        { nl: 'Je fietsroute naar school', en: 'Your bike route to school' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Wanneer krijg je meestal het definitieve schooladvies?',
        en: 'When do you usually receive the final school advice?',
      },
      answer: 1,
      choices: [
        { nl: 'In groep 5', en: 'In grade 5' },
        { nl: 'Tegen het einde van groep 8 (rond april)', en: 'Near the end of grade 8 (around April)' },
        { nl: 'Na de zomervakantie van groep 7', en: 'After the summer break of grade 7' },
        { nl: 'Nooit', en: 'Never' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Wat is IEP (doorstroomtoets)?',
        en: 'What is IEP (doorstroomtoets)?',
      },
      answer: 0,
      choices: [
        { nl: 'Een andere erkende eindtoets, naast Cito', en: 'Another recognized final test, besides Cito' },
        { nl: 'Een toets voor leraren', en: 'A test for teachers' },
        { nl: 'Een Engelse toets', en: 'An English test' },
        { nl: 'Een toets voor groep 3', en: 'A test for grade 3' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Mag je met een lager schooladvies toch naar een hoger niveau?',
        en: 'Can you go to a higher level with a lower school advice?',
      },
      answer: 2,
      choices: [
        { nl: 'Nee, nooit', en: 'No, never' },
        { nl: 'Alleen met een doktersbriefje', en: 'Only with a doctor\'s note' },
        { nl: 'Ja, soms via de doorstroomtoets of een andere route', en: 'Yes, sometimes via the doorstroomtoets or another route' },
        { nl: 'Alleen als je 2 meter bent', en: 'Only if you are 2 meters tall' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Wat doet de leerkracht met de Cito-resultaten?',
        en: 'What does the teacher do with Cito results?',
      },
      answer: 1,
      choices: [
        { nl: 'Niets', en: 'Nothing' },
        { nl: 'Gebruikt ze samen met andere info voor het schooladvies', en: 'Uses them together with other info for the school advice' },
        { nl: 'Verbrandt ze', en: 'Burns them' },
        { nl: 'Geeft ze alleen aan ouders van groep 1', en: 'Gives them only to grade 1 parents' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Wanneer is de doorstroomtoets meestal?',
        en: 'When is the doorstroomtoets usually?',
      },
      answer: 3,
      choices: [
        { nl: 'Januari groep 6', en: 'January grade 6' },
        { nl: 'Maart groep 7', en: 'March grade 7' },
        { nl: 'December groep 8', en: 'December grade 8' },
        { nl: 'Februari–april, na het schooladvies', en: 'February–April, after the school advice' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Wat is het belangrijkste doel van oefenen voor Cito?',
        en: 'What is the main goal of practicing for Cito?',
      },
      answer: 0,
      choices: [
        { nl: 'Zekerder worden en weten wat je kunt', en: 'Become more confident and know what you can do' },
        { nl: 'De hele nacht niet slapen', en: 'Not sleep all night' },
        { nl: 'Alles uit je hoofd leren zonder te begrijpen', en: 'Memorize everything without understanding' },
        { nl: 'School overslaan', en: 'Skip school' },
      ],
    },
  ],
  cito_schooladvies: [
    {
      type: 'choice',
      q: { nl: 'Welk advies hoort bij vmbo-bk (basisberoepsgerichte leerweg)?', en: 'Which advice matches vmbo-bk (basic vocational track)?' },
      answer: 0,
      choices: [
        { nl: 'vmbo-b / vmbo-bk', en: 'vmbo-b / vmbo-bk' },
        { nl: 'vwo', en: 'vwo' },
        { nl: 'havo', en: 'havo' },
        { nl: 'groep 7', en: 'grade 7' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Havo is meestal…', en: 'Havo is usually…' },
      answer: 2,
      choices: [
        { nl: 'lager dan vmbo', en: 'lower than vmbo' },
        { nl: 'hetzelfde als groep 8', en: 'the same as grade 8' },
        { nl: 'hoger dan vmbo, lager dan vwo', en: 'higher than vmbo, lower than vwo' },
        { nl: 'alleen voor volwassenen', en: 'only for adults' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'VWO staat voor…', en: 'VWO stands for…' },
      answer: 1,
      choices: [
        { nl: 'Voortgezet Woensdag Onderwijs', en: 'Secondary Wednesday Education' },
        { nl: 'Voorbereidend Wetenschappelijk Onderwijs', en: 'Pre-university education' },
        { nl: 'Vrij Willige Oefening', en: 'Voluntary Exercise' },
        { nl: 'Vakantie Week Om', en: 'Holiday Week Around' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'VMBO staat voor…', en: 'VMBO stands for…' },
      answer: 0,
      choices: [
        { nl: 'Voorbereidend Middelbaar Beroepsonderwijs', en: 'Pre-vocational secondary education' },
        { nl: 'Voor Muziek Bij Ouders', en: 'For Music At Parents' },
        { nl: 'Vakantie Met Buiten Oefenen', en: 'Holiday With Outdoor Practice' },
        { nl: 'Vroeg Moet Blijven Oefenen', en: 'Early Must Keep Practicing' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Het schooladvies is gebaseerd op…', en: 'The school advice is based on…' },
      answer: 3,
      choices: [
        { nl: 'alleen je lengte', en: 'only your height' },
        { nl: 'alleen de kleur van je pen', en: 'only the color of your pen' },
        { nl: 'alleen één toets', en: 'only one test' },
        { nl: 'Cito / IEP (doorstroomtoets), toetsen, werkhouding en ontwikkeling', en: 'Cito / IEP (doorstroomtoets), tests, work ethic and development' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Wat is een "voorlopig schooladvies"?', en: 'What is a "preliminary school advice"?' },
      answer: 1,
      choices: [
        { nl: 'Advies dat nooit verandert', en: 'Advice that never changes' },
        { nl: 'Eerste advies halverwege groep 8, nog niet definitief', en: 'First advice mid grade 8, not yet final' },
        { nl: 'Advies voor groep 1', en: 'Advice for grade 1' },
        { nl: 'Advies van je buurman', en: 'Advice from your neighbor' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Welke volgorde is van laag naar hoog?', en: 'Which order is from low to high?' },
      answer: 2,
      choices: [
        { nl: 'vwo – havo – vmbo', en: 'vwo – havo – vmbo' },
        { nl: 'havo – vmbo – vwo', en: 'havo – vmbo – vwo' },
        { nl: 'vmbo – havo – vwo', en: 'vmbo – havo – vwo' },
        { nl: 'vmbo – vwo – havo', en: 'vmbo – vwo – havo' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Na de doorstroomtoets kun je…', en: 'After the doorstroomtoets you can…' },
      answer: 0,
      choices: [
        { nl: 'naar een hoger niveau dan je advies (als je slaagt)', en: 'go to a higher level than your advice (if you pass)' },
        { nl: 'terug naar groep 1', en: 'back to grade 1' },
        { nl: 'automatisch vwo doen zonder toets', en: 'automatically do vwo without a test' },
        { nl: 'stoppen met school', en: 'quit school' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Wie beslist uiteindelijk naar welke school je gaat (inschrijven)?', en: 'Who ultimately decides which school you enroll at?' },
      answer: 2,
      choices: [
        { nl: 'Alleen Cito', en: 'Only Cito' },
        { nl: 'Alleen je vrienden', en: 'Only your friends' },
        { nl: 'Ouders/leerling samen met school en regels', en: 'Parents/student together with school and rules' },
        { nl: 'De bakker', en: 'The baker' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Praktijkonderwijs (pro) is bedoeld voor leerlingen die…', en: 'Practical education (pro) is for students who…' },
      answer: 1,
      choices: [
        { nl: 'naar de universiteit willen', en: 'want to go to university' },
        { nl: 'extra ondersteuning nodig hebben op een praktisch niveau', en: 'need extra support at a practical level' },
        { nl: 'al afgestudeerd zijn', en: 'already graduated' },
        { nl: 'in groep 3 zitten', en: 'are in grade 3' },
      ],
    },
  ],
  cito_rekenen: [
    {
      type: 'input',
      q: { nl: '[Cito-stijl] 3/5 + 1/5 = ?', en: '[Cito-style] 3/5 + 1/5 = ?' },
      answer: '4/5',
    },
    {
      type: 'input',
      q: { nl: '[Cito-stijl] 25% van 80 = ?', en: '[Cito-style] 25% of 80 = ?' },
      answer: '20',
    },
    {
      type: 'choice',
      q: {
        nl: '[Cito-stijl] Een bus vertrekt om 14:15 en rijdt 50 minuten.\nHoe laat is hij aan?',
        en: '[Cito-style] A bus leaves at 14:15 and drives 50 minutes.\nWhat time does it arrive?',
      },
      answer: 1,
      choices: [
        { nl: '14:50', en: '14:50' },
        { nl: '15:05', en: '15:05' },
        { nl: '15:15', en: '15:15' },
        { nl: '14:65', en: '14:65' },
      ],
    },
    {
      type: 'input',
      q: { nl: '[Cito-stijl] Rechthoek 9 cm × 4 cm. Oppervlakte in cm²?', en: '[Cito-style] Rectangle 9 cm × 4 cm. Area in cm²?' },
      answer: '36',
    },
    {
      type: 'input',
      q: { nl: '[Cito-stijl] −4 + 9 = ?', en: '[Cito-style] −4 + 9 = ?' },
      answer: '5',
    },
    {
      type: 'choice',
      q: {
        nl: '[Cito-stijl] 3 pakken sap kosten €4,50 totaal.\nWat kost 1 pak?',
        en: '[Cito-style] 3 juice cartons cost €4.50 total.\nWhat does 1 carton cost?',
      },
      answer: 2,
      choices: [
        { nl: '€1,00', en: '€1.00' },
        { nl: '€1,25', en: '€1.25' },
        { nl: '€1,50', en: '€1.50' },
        { nl: '€2,00', en: '€2.00' },
      ],
    },
    {
      type: 'input',
      q: { nl: '[Cito-stijl] Verhouding 2:3. Bij 10 appels, hoeveel peren?', en: '[Cito-style] Ratio 2:3. With 10 apples, how many pears?' },
      answer: '15',
    },
    {
      type: 'input',
      q: { nl: '[Cito-stijl] Kubus: ribbe 4 cm. Volume in cm³?', en: '[Cito-style] Cube: edge 4 cm. Volume in cm³?' },
      answer: '64',
    },
    {
      type: 'choice',
      q: {
        nl: '[Cito-stijl] Welk getal ontbreekt?\n4, 8, 12, __, 20',
        en: '[Cito-style] Which number is missing?\n4, 8, 12, __, 20',
      },
      answer: 1,
      choices: [
        { nl: '14', en: '14' },
        { nl: '16', en: '16' },
        { nl: '18', en: '18' },
        { nl: '15', en: '15' },
      ],
    },
    {
      type: 'input',
      q: {
        nl: '[Cito-stijl] Klas: 30 leerlingen. 2/5 heeft rood haar.\nHoeveel leerlingen?',
        en: '[Cito-style] Class: 30 students. 2/5 have red hair.\nHow many students?',
      },
      answer: '12',
    },
  ],
  cito_taal: [
    {
      type: 'choice',
      q: { nl: '[Cito-stijl] Synoniem van "moeilijk":', en: '[Cito-style] Synonym of "moeilijk":' },
      answer: 0,
      choices: [
        { nl: 'lastig', en: 'lastig (tricky)' },
        { nl: 'makkelijk', en: 'makkelijk (easy)' },
        { nl: 'kort', en: 'kort (short)' },
        { nl: 'luid', en: 'loud' },
      ],
    },
    {
      type: 'choice',
      q: { nl: '[Cito-stijl] dt-regel: "Hij ___ hard." (werken)', en: '[Cito-style] d/t: "Hij ___ hard." (to work)' },
      answer: 2,
      choices: [
        { nl: 'werk', en: 'werk' },
        { nl: 'werkdt', en: 'werkdt' },
        { nl: 'werkt', en: 'werkt' },
        { nl: 'werken', en: 'werken' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: '[Cito-stijl] Lees:\n"De bibliotheek sluit om 17:00 op dinsdag."\n\nWanneer sluit de bibliotheek?',
        en: '[Cito-style] Read:\n"The library closes at 17:00 on Tuesday."\n\nWhen does the library close?',
      },
      answer: 1,
      choices: [
        { nl: 'Om 7 uur', en: 'At 7 o\'clock' },
        { nl: 'Om 5 uur \'s middags', en: 'At 5 pm' },
        { nl: 'Om middernacht', en: 'At midnight' },
        { nl: 'Niet genoemd', en: 'Not mentioned' },
      ],
    },
    {
      type: 'choice',
      q: { nl: '[Cito-stijl] Antoniem van "warm":', en: '[Cito-style] Antonym of "warm":' },
      answer: 2,
      choices: [
        { nl: 'heet', en: 'hot' },
        { nl: 'zacht', en: 'soft' },
        { nl: 'koud', en: 'cold' },
        { nl: 'droog', en: 'dry' },
      ],
    },
    {
      type: 'choice',
      q: { nl: '[Cito-stijl] Onderwerp in: "De leerlingen lezen stil."', en: '[Cito-style] Subject in: "De leerlingen lezen stil."' },
      answer: 0,
      choices: [
        { nl: 'De leerlingen', en: 'De leerlingen (The students)' },
        { nl: 'lezen', en: 'lezen (read)' },
        { nl: 'stil', en: 'stil (quietly)' },
        { nl: 'De leerlingen lezen', en: 'De leerlingen lezen' },
      ],
    },
    {
      type: 'choice',
      q: { nl: '[Cito-stijl] Welk woord is goed gespeld?', en: '[Cito-style] Which word is spelled correctly?' },
      answer: 1,
      choices: [
        { nl: 'eigelijk', en: 'eigelijk' },
        { nl: 'eigenlijk', en: 'eigenlijk' },
        { nl: 'eygenlijk', en: 'eygenlijk' },
        { nl: 'eigenlick', en: 'eigenlick' },
      ],
    },
    {
      type: 'choice',
      q: { nl: '[Cito-stijl] "Gisteren ___ wij naar het museum." (gaan)', en: '[Cito-style] "Gisteren ___ wij naar het museum." (to go)' },
      answer: 2,
      choices: [
        { nl: 'gaat', en: 'gaat' },
        { nl: 'gaan', en: 'gaan' },
        { nl: 'gingen', en: 'gingen' },
        { nl: 'gegaan', en: 'gegaan' },
      ],
    },
    {
      type: 'choice',
      q: { nl: '[Cito-stijl] Welk leesteken hoort er?\n"Wanneer begint de les"', en: '[Cito-style] Which punctuation?\n"When does the lesson start"' },
      answer: 3,
      choices: [
        { nl: '.', en: '.' },
        { nl: '!', en: '!' },
        { nl: ',', en: ',' },
        { nl: '?', en: '?' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: '[Cito-stijl] Lees:\n"Tom moest elke dag 20 minuten oefenen voor zijn toets. Na twee weken voelde hij zich zekerder."\n\nWaarom oefende Tom?',
        en: '[Cito-style] Read:\n"Tom had to practice 20 minutes every day for his test. After two weeks he felt more confident."\n\nWhy did Tom practice?',
      },
      answer: 0,
      choices: [
        { nl: 'Voorbereiding op een toets', en: 'Preparation for a test' },
        { nl: 'Voor een sportwedstrijd', en: 'For a sports match' },
        { nl: 'Om te tekenen', en: 'To draw' },
        { nl: 'Voor muziekles', en: 'For music class' },
      ],
    },
    {
      type: 'choice',
      q: { nl: '[Cito-stijl] Meervoud van "het kind":', en: '[Cito-style] Plural of "het kind":' },
      answer: 1,
      choices: [
        { nl: 'de kinds', en: 'de kinds' },
        { nl: 'de kinderen', en: 'de kinderen' },
        { nl: 'de kinden', en: 'de kinden' },
        { nl: 'de kindes', en: 'de kindes' },
      ],
    },
  ],
  cito_doorstroom: [
    {
      type: 'choice',
      q: { nl: 'Wat is de doorstroomtoets?', en: 'What is the doorstroomtoets?' },
      answer: 1,
      choices: [
        { nl: 'Een toets om naar groep 7 te gaan', en: 'A test to go to grade 7' },
        { nl: 'Een toets om naar een hoger middelbaar niveau te mogen', en: 'A test to be allowed into a higher secondary level' },
        { nl: 'Een zwemtoets', en: 'A swimming test' },
        { nl: 'Een toets voor ouders', en: 'A test for parents' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Wie mag meestal deelnemen aan de doorstroomtoets?', en: 'Who can usually take the doorstroomtoets?' },
      answer: 2,
      choices: [
        { nl: 'Leerlingen met vwo-advies', en: 'Students with vwo advice' },
        { nl: 'Leerlingen uit groep 5', en: 'Students from grade 5' },
        { nl: 'Leerlingen met lager advies dan het niveau waar ze naartoe willen', en: 'Students with lower advice than the level they want' },
        { nl: 'Iedereen die wil stoppen met school', en: 'Everyone who wants to quit school' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Als je slaagt voor havo via doorstroom, dan…', en: 'If you pass for havo via doorstroom, then…' },
      answer: 0,
      choices: [
        { nl: 'mag je naar havo (volgens de regels van dat jaar)', en: 'you may go to havo (according to that year\'s rules)' },
        { nl: 'moet je terug naar groep 1', en: 'you must go back to grade 1' },
        { nl: 'krijg je geen diploma', en: 'you get no diploma' },
        { nl: 'hoef je nooit meer te leren', en: 'you never have to learn again' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'De doorstroomtoets bestaat uit…', en: 'The doorstroomtoets consists of…' },
      answer: 3,
      choices: [
        { nl: 'alleen tekenen', en: 'only drawing' },
        { nl: 'alleen gym', en: 'only gym' },
        { nl: 'alleen muziek', en: 'only music' },
        { nl: 'rekenen, taal en begrijpend lezen (centrale examens)', en: 'math, language and reading comprehension (central exams)' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Wanneer hoor je vaak of je bent geslaagd?', en: 'When do you often hear if you passed?' },
      answer: 1,
      choices: [
        { nl: 'De volgende dag', en: 'The next day' },
        { nl: 'Enkele weken na de toets', en: 'A few weeks after the test' },
        { nl: 'Na 5 jaar', en: 'After 5 years' },
        { nl: 'Nooit', en: 'Never' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Wat is slim als je de doorstroomtoets doet?', en: 'What is smart when taking the doorstroomtoets?' },
      answer: 2,
      choices: [
        { nl: 'Geen pen meenemen', en: 'Don\'t bring a pen' },
        { nl: 'Niet lezen wat er staat', en: 'Don\'t read what it says' },
        { nl: 'Rustig blijven, goed lezen en tijd houden', en: 'Stay calm, read carefully and watch the time' },
        { nl: 'Alles in 1 minuut afmaken', en: 'Finish everything in 1 minute' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Centrale eindtoets betekent…', en: 'Central final test means…' },
      answer: 0,
      choices: [
        { nl: 'dezelfde toets op dezelfde dag op veel scholen', en: 'the same test on the same day at many schools' },
        { nl: 'elke school maakt een andere toets op een andere dag', en: 'each school makes a different test on a different day' },
        { nl: 'alleen thuis oefenen', en: 'only practice at home' },
        { nl: 'geen toets', en: 'no test' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Als je niet slaagt voor doorstroom…', en: 'If you don\'t pass doorstroom…' },
      answer: 1,
      choices: [
        { nl: 'ga je automatisch naar vwo', en: 'you automatically go to vwo' },
        { nl: 'ga je meestal naar het niveau van je schooladvies', en: 'you usually go to your school advice level' },
        { nl: 'stop je met school', en: 'you quit school' },
        { nl: 'blijf je in groep 8 voor altijd', en: 'you stay in grade 8 forever' },
      ],
    },
  ],
  cito_tips: [
    {
      type: 'choice',
      q: { nl: 'Wat is een goede oefenroutine voor Cito?', en: 'What is a good Cito practice routine?' },
      answer: 2,
      choices: [
        { nl: 'Alles de nacht ervoor', en: 'Everything the night before' },
        { nl: 'Nooit oefenen', en: 'Never practice' },
        { nl: 'Elke dag een beetje, regelmatig', en: 'A little every day, regularly' },
        { nl: 'Alleen in de pauze', en: 'Only during break' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Bij een moeilijke vraag is het slim om…', en: 'With a hard question it\'s smart to…' },
      answer: 1,
      choices: [
        { nl: 'meteen te stoppen', en: 'stop immediately' },
        { nl: 'even door te gaan, later terug te komen als er tijd is', en: 'keep going, come back later if there\'s time' },
        { nl: 'willekeurig te gokken zonder te lezen', en: 'guess randomly without reading' },
        { nl: 'de toets weg te gooien', en: 'throw away the test' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Goed slapen voor een toets helpt omdat…', en: 'Sleeping well before a test helps because…' },
      answer: 0,
      choices: [
        { nl: 'je dan scherper bent en je kunt concentreren', en: 'you are sharper and can concentrate' },
        { nl: 'je dan niets hoeft te doen', en: 'you don\'t have to do anything' },
        { nl: 'de toets dan verdwijnt', en: 'the test disappears' },
        { nl: 'je dan extra vragen krijgt', en: 'you get extra questions' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Bij meerkeuzevragen: eerst…', en: 'With multiple choice: first…' },
      answer: 3,
      choices: [
        { nl: 'altijd antwoord d kiezen', en: 'always pick answer d' },
        { nl: 'niet lezen', en: 'don\'t read' },
        { nl: 'de vraag overslaan zonder te kijken', en: 'skip the question without looking' },
        { nl: 'de vraag goed lezen, dan antwoorden vergelijken', en: 'read the question well, then compare answers' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Als je zenuwachtig bent, helpt het om…', en: 'If you\'re nervous, it helps to…' },
      answer: 1,
      choices: [
        { nl: 'niet ademen', en: 'not breathe' },
        { nl: 'rustig ademen en positief denken', en: 'breathe calmly and think positively' },
        { nl: 'te rennen door het lokaal', en: 'run through the classroom' },
        { nl: 'te schreeuwen', en: 'to scream' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Fouten maken tijdens oefenen is…', en: 'Making mistakes while practicing is…' },
      answer: 2,
      choices: [
        { nl: 'slecht — stop met oefenen', en: 'bad — stop practicing' },
        { nl: 'verboden', en: 'forbidden' },
        { nl: 'normaal — je leert ervan', en: 'normal — you learn from it' },
        { nl: 'het einde van school', en: 'the end of school' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Tijdens de toets: controleer…', en: 'During the test: check…' },
      answer: 0,
      choices: [
        { nl: 'of je naam erop staat en je antwoorden kloppen', en: 'that your name is on it and your answers make sense' },
        { nl: 'alleen de klok op je telefoon', en: 'only the clock on your phone' },
        { nl: 'het weer buiten', en: 'the weather outside' },
        { nl: 'niets', en: 'nothing' },
      ],
    },
    {
      type: 'choice',
      q: { nl: 'Ouders kunnen helpen door…', en: 'Parents can help by…' },
      answer: 3,
      choices: [
        { nl: 'de antwoorden voor te zeggen', en: 'saying the answers for you' },
        { nl: 'je te laten overslaan van school', en: 'letting you skip school' },
        { nl: 'je te laten nachten doorwerken', en: 'making you work all night' },
        { nl: 'rust te geven, vragen te oefenen en te ondersteunen', en: 'giving rest, practicing questions and supporting you' },
      ],
    },
  ],
  cito_oefentoets: [
    {
      type: 'input',
      q: { nl: '[Oefentoets] 1/4 + 1/2 = ? (breuk)', en: '[Practice test] 1/4 + 1/2 = ? (fraction)' },
      answer: '3/4',
    },
    {
      type: 'choice',
      q: { nl: '[Oefentoets] Synoniem van "snel":', en: '[Practice test] Synonym of "snel":' },
      answer: 2,
      choices: [
        { nl: 'langzaam', en: 'slow' },
        { nl: 'zwaar', en: 'heavy' },
        { nl: 'vlug', en: 'quick' },
        { nl: 'stil', en: 'quiet' },
      ],
    },
    {
      type: 'input',
      q: { nl: '[Oefentoets] 20% van 150 = ?', en: '[Practice test] 20% of 150 = ?' },
      answer: '30',
    },
    {
      type: 'choice',
      q: {
        nl: '[Oefentoets] Lees:\n"De toets duurt 2 uur. Pauze na 1 uur."\n\nHoe lang duurt de toets totaal?',
        en: '[Practice test] Read:\n"The test lasts 2 hours. Break after 1 hour."\n\nHow long does the test last in total?',
      },
      answer: 0,
      choices: [
        { nl: '2 uur', en: '2 hours' },
        { nl: '1 uur', en: '1 hour' },
        { nl: '3 uur', en: '3 hours' },
        { nl: '30 minuten', en: '30 minutes' },
      ],
    },
    {
      type: 'input',
      q: { nl: '[Oefentoets] Vierkant: zijde 9 cm. Oppervlakte in cm²?', en: '[Practice test] Square: side 9 cm. Area in cm²?' },
      answer: '81',
    },
    {
      type: 'choice',
      q: { nl: '[Oefentoets] Welk schoolniveau is het hoogst?', en: '[Practice test] Which school level is highest?' },
      answer: 3,
      choices: [
        { nl: 'vmbo', en: 'vmbo' },
        { nl: 'havo', en: 'havo' },
        { nl: 'groep 8', en: 'grade 8' },
        { nl: 'vwo', en: 'vwo' },
      ],
    },
    {
      type: 'input',
      q: { nl: '[Oefentoets] 7 − 12 = ?', en: '[Practice test] 7 − 12 = ?' },
      answer: '-5',
    },
    {
      type: 'choice',
      q: { nl: '[Oefentoets] "Zij ___ gisteren thuis." (blijven)', en: '[Practice test] "Zij ___ gisteren thuis." (to stay)' },
      answer: 1,
      choices: [
        { nl: 'blijft', en: 'blijft' },
        { nl: 'bleven', en: 'bleven' },
        { nl: 'blijven', en: 'blijven' },
        { nl: 'gebleven', en: 'gebleven' },
      ],
    },
    {
      type: 'input',
      q: {
        nl: '[Oefentoets] 5 boeken × €6,80 = ? euro',
        en: '[Practice test] 5 books × €6.80 = ? euros',
      },
      answer: '34',
    },
    {
      type: 'choice',
      q: { nl: '[Oefentoets] Cito en doorstroomtoets zijn vooral bedoeld om…', en: '[Practice test] Cito and doorstroomtoets are mainly meant to…' },
      answer: 0,
      choices: [
        { nl: 'te meten wat je kunt aan het eind van de basisschool', en: 'measure what you can do at the end of primary school' },
        { nl: 'te kijken wie het hardst kan rennen', en: 'see who can run fastest' },
        { nl: 'te tekenen', en: 'to draw' },
        { nl: 'groep 1 te testen', en: 'test grade 1' },
      ],
    },
    {
      type: 'input',
      q: { nl: '[Oefentoets] Vereenvoudig 8/12', en: '[Practice test] Simplify 8/12' },
      answer: '2/3',
    },
    {
      type: 'choice',
      q: {
        nl: '[Oefentoets] Lees:\n"Na de Cito bespreekt de meester het advies met ouders."\n\nMet wie bespreekt de meester het advies?',
        en: '[Practice test] Read:\n"After Cito the teacher discusses the advice with parents."\n\nWith whom does the teacher discuss the advice?',
      },
      answer: 2,
      choices: [
        { nl: 'Alleen met groep 1', en: 'Only with grade 1' },
        { nl: 'Met niemand', en: 'With nobody' },
        { nl: 'Met ouders', en: 'With parents' },
        { nl: 'Met de bakker', en: 'With the baker' },
      ],
    },
  ],
};
