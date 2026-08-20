// Begrijpend lezen — langere teksten (Cito/doorstroom stijl)
const LEZEN_EXERCISES = {
  korte_teksten: [
    {
      type: 'choice',
      q: {
        nl: 'Lees de tekst:\n\n"Groep 8 van De Regenboog gaat donderdag op schoolreis naar Nijmegen. Vertrek is om 8:30 bij school. Neem een broodtrommel, drinken en regenkleding mee. Rond 15:00 zijn we weer terug."\n\nHoe laat vertrekken ze?',
        en: 'Read the text:\n\n"Grade 8 from De Regenboog goes on a school trip to Nijmegen on Thursday. Departure is at 8:30 at school. Bring a lunchbox, drinks and rain gear. Around 15:00 we return."\n\nWhat time do they leave?',
      },
      answer: 1,
      choices: [
        { nl: '15:00', en: '15:00' },
        { nl: '8:30', en: '8:30' },
        { nl: '8:00', en: '8:00' },
        { nl: 'Donderdagmiddag', en: 'Thursday afternoon' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees de tekst:\n\n"Groep 8 van De Regenboog gaat donderdag op schoolreis naar Nijmegen. Vertrek is om 8:30 bij school. Neem een broodtrommel, drinken en regenkleding mee. Rond 15:00 zijn we weer terug."\n\nWat moet je meenemen?',
        en: 'Read the same text.\n\nWhat should you bring?',
      },
      answer: 3,
      choices: [
        { nl: 'Alleen geld', en: 'Money only' },
        { nl: 'Zwemkleding', en: 'Swimwear' },
        { nl: 'Huiswerk', en: 'Homework' },
        { nl: 'Broodtrommel, drinken en regenkleding', en: 'Lunchbox, drinks and rain gear' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"De bibliotheek leent maximaal 4 boeken uit voor 3 weken. Te laat? Dan betaal je €0,20 per boek per week."\n\nHoe lang mag je een boek houden?',
        en: 'Read:\n\n"The library lends up to 4 books for 3 weeks. Late? You pay €0.20 per book per week."\n\nHow long may you keep a book?',
      },
      answer: 2,
      choices: [
        { nl: '1 week', en: '1 week' },
        { nl: '2 weken', en: '2 weeks' },
        { nl: '3 weken', en: '3 weeks' },
        { nl: '4 weken', en: '4 weeks' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"De bibliotheek leent maximaal 4 boeken uit voor 3 weken. Te laat? Dan betaal je €0,20 per boek per week."\n\nHoeveel boeken mag je maximaal lenen?',
        en: 'Read the same text.\n\nHow many books can you borrow at most?',
      },
      answer: 0,
      choices: [
        { nl: '4', en: '4' },
        { nl: '3', en: '3' },
        { nl: '20', en: '20' },
        { nl: 'Onbeperkt', en: 'Unlimited' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Het zwemseizoen start op 15 april. Lessen zijn op dinsdag en donderdag van 16:00 tot 17:00. Neem handdoek, badpak en €2,50 muntgeld mee voor de kluis."\n\nOp welke dagen zijn er zwemlessen?',
        en: 'Read:\n\n"Swimming season starts 15 April. Lessons are Tuesday and Thursday 16:00–17:00. Bring towel, swimsuit and €2.50 coin for the locker."\n\nOn which days are there swimming lessons?',
      },
      answer: 2,
      choices: [
        { nl: 'Maandag en woensdag', en: 'Monday and Wednesday' },
        { nl: 'Alleen zaterdag', en: 'Saturday only' },
        { nl: 'Dinsdag en donderdag', en: 'Tuesday and Thursday' },
        { nl: 'Elke dag', en: 'Every day' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees dezelfde zwemtekst.\n\nWat moet je meenemen voor de kluis?',
        en: 'Read the same swimming text.\n\nWhat do you need for the locker?',
      },
      answer: 1,
      choices: [
        { nl: 'Alleen handdoek', en: 'Towel only' },
        { nl: '€2,50 muntgeld', en: '€2.50 coin' },
        { nl: 'Schoolboeken', en: 'School books' },
        { nl: 'Fietshelm', en: 'Bike helmet' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Beste ouder, groep 8 heeft woensdag 14 maart oudergesprekken. U kunt tussen 15:30 en 19:00 langskomen. Duur per gesprek: 10 minuten. Meld u aan via de online agenda."\n\nHoe lang duurt één gesprek?',
        en: 'Read:\n\n"Dear parent, grade 8 has parent talks on Wednesday 14 March. You can come between 15:30 and 19:00. Duration per talk: 10 minutes. Sign up via the online calendar."\n\nHow long is one talk?',
      },
      answer: 0,
      choices: [
        { nl: '10 minuten', en: '10 minutes' },
        { nl: '30 minuten', en: '30 minutes' },
        { nl: '1 uur', en: '1 hour' },
        { nl: 'Hele dag', en: 'All day' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"De kantine verkoopt broodjes van €1,80 en fruit van €0,75. Vandaag krijg je €5 mee. Je koopt 1 broodje en 2 stuks fruit."\n\nHoeveel geld houd je over?',
        en: 'Read:\n\n"The canteen sells sandwiches for €1.80 and fruit for €0.75. Today you get €5. You buy 1 sandwich and 2 pieces of fruit."\n\nHow much money do you have left?',
      },
      answer: 0,
      choices: [
        { nl: '€1,70', en: '€1.70' },
        { nl: '€2,55', en: '€2.55' },
        { nl: '€3,30', en: '€3.30' },
        { nl: '€0,75', en: '€0.75' },
      ],
    },
  ],
  lange_teksten: [
    {
      type: 'choice',
      q: {
        nl: 'Lees het verhaal:\n\n"Noor zat in groep 8 en oefende elke dag een half uur voor de eindtoets. Eerst deed ze rekenen, daarna las ze een tekst en ten slotte taalverzorging. Haar moeder hielp door de klok te zetten, zodat Noor wist wanneer ze klaar was. Na twee weken merkte Noor dat rekenen makkelijker ging. Toch vond ze lange leesteksten nog spannend, omdat je alle details moet onthouden."\n\nWat merkte Noor na twee weken?',
        en: 'Read the story about Noor practicing for the final test.\n\nWhat did Noor notice after two weeks?',
      },
      answer: 1,
      choices: [
        { nl: 'Lezen ging het best', en: 'Reading went best' },
        { nl: 'Rekenen ging makkelijker', en: 'Math got easier' },
        { nl: 'Ze stopte met oefenen', en: 'She stopped practicing' },
        { nl: 'Taalverzorging was het moeilijkst', en: 'Language care was hardest' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees hetzelfde verhaal over Noor.\n\nWaarom vond ze lange leesteksten spannend?',
        en: 'Read the same story.\n\nWhy did she find long reading texts exciting/nervous?',
      },
      answer: 2,
      choices: [
        { nl: 'Ze mocht niet oefenen', en: 'She was not allowed to practice' },
        { nl: 'Haar moeder hielp niet', en: 'Her mother did not help' },
        { nl: 'Je moet alle details onthouden', en: 'You must remember all details' },
        { nl: 'Rekenen duurde te lang', en: 'Math took too long' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Bas wilde graag naar het havo, maar zijn schooladvies was vmbo gl-tl. Zijn juf zei dat hij de doorstroomtoets kon proberen als hij hard bleef oefenen. Bas maakte elke week een oefentoets: 45% rekenen, 30% lezen en 25% taalverzorging — net als de echte toets. In maart deed hij de doorstroomtoets op school. Een week later hoorde hij dat hij voor havo geslaagd was."\n\nWat was Bas\' schooladvies eerst?',
        en: 'Read about Bas and the doorstroomtoets.\n\nWhat was Bas\' school advice first?',
      },
      answer: 0,
      choices: [
        { nl: 'vmbo gl-tl', en: 'vmbo gl-tl' },
        { nl: 'havo', en: 'havo' },
        { nl: 'vwo', en: 'vwo' },
        { nl: 'Geen advies', en: 'No advice' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees het verhaal over Bas.\n\nWaarvoor slaagde Bas uiteindelijk?',
        en: 'Read about Bas.\n\nWhat did Bas pass for in the end?',
      },
      answer: 2,
      choices: [
        { nl: 'vmbo bb', en: 'vmbo bb' },
        { nl: 'vwo', en: 'vwo' },
        { nl: 'havo', en: 'havo' },
        { nl: 'Groep 7', en: 'Grade 7' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"De gemeente bouwt een nieuw fietspad langs de school. Het werk duurt van april tot juni. Auto\'s mogen dan niet parkeren voor de ingang. Ouders krijgen een brief met een andere kiss & ride plek achter het sportveld."\n\nWaarom krijgen ouders een brief?',
        en: 'Read about the municipality building a bike path.\n\nWhy do parents get a letter?',
      },
      answer: 1,
      choices: [
        { nl: 'School is dicht', en: 'School is closed' },
        { nl: 'Parkeren voor de ingang gaat niet', en: 'Parking at the entrance is not allowed' },
        { nl: 'Er is geen fietspad', en: 'There is no bike path' },
        { nl: 'De toets is vervroegd', en: 'The test is early' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees het verhaal:\n\n"Sam en Lot waren klasgenoten in groep 8. Voor het project Energie bouwden ze samen een windmolentje van karton. Lot zorgde voor het ontwerp en Sam voor het verslag. Tijdens de presentatie viel het molentje om, maar ze legden rustig uit wat ze anders zouden doen. De jury was onder de indruk van hun eerlijkheid en gaf ze een 8."\n\nWie schreef het verslag?',
        en: 'Read the story about Sam and Lot\'s energy project.\n\nWho wrote the report?',
      },
      answer: 2,
      choices: [
        { nl: 'Lot', en: 'Lot' },
        { nl: 'De jury', en: 'The jury' },
        { nl: 'Sam', en: 'Sam' },
        { nl: 'De meester', en: 'The teacher' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees het verhaal over Sam en Lot.\n\nWaarom was de jury onder de indruk?',
        en: 'Read the same story.\n\nWhy was the jury impressed?',
      },
      answer: 0,
      choices: [
        { nl: 'Ze legden eerlijk uit wat beter kon', en: 'They honestly explained what could be better' },
        { nl: 'Het molentje bleef staan', en: 'The windmill stayed up' },
        { nl: 'Ze hadden geen verslag', en: 'They had no report' },
        { nl: 'Ze waren absent', en: 'They were absent' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Mila verhuisde in groep 8 naar een nieuwe stad. De eerste week voelde alles anders: andere school, andere vrienden, andere route op de fiets. Haar juf stelde haar voor aan Finn, die haar de school liet zien. Na een maand speelde Mila al mee op het plein en durfde ze vragen te stellen in de les. Ze ontdekte dat verandering eng kan zijn, maar ook nieuwe kansen geeft."\n\nWie liet Mila de school zien?',
        en: 'Read about Mila moving to a new city.\n\nWho showed Mila around the school?',
      },
      answer: 1,
      choices: [
        { nl: 'Haar moeder', en: 'Her mother' },
        { nl: 'Finn', en: 'Finn' },
        { nl: 'De directeur', en: 'The principal' },
        { nl: 'Niemand', en: 'Nobody' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees het verhaal over Mila.\n\nWat is de boodschap van de tekst?',
        en: 'Read about Mila.\n\nWhat is the message of the text?',
      },
      answer: 3,
      choices: [
        { nl: 'Verhuizen is altijd fout', en: 'Moving is always wrong' },
        { nl: 'Je mag geen vragen stellen', en: 'You may not ask questions' },
        { nl: 'Groep 8 is te moeilijk', en: 'Grade 8 is too hard' },
        { nl: 'Verandering kan eng zijn maar ook kansen geven', en: 'Change can be scary but also bring chances' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"De klas van meester Paul ging op kamp in de Veluwe. Eerst regende het, waardoor het kampvuur moeilijk aanwakkerde. Toch kookten ze soep op een gasbrander en speelden ze spellen in de tent. \'s Avonds vertelden leerlingen verhalen. Tim vond het eng in het donker, maar zijn kampeergenoot liet een zaklamp branden. De volgende ochtend scheen de zon en gingen ze orienteren met kaart en kompas."\n\nWaarom lukte het kampvuur niet meteen?',
        en: 'Read the camp story.\n\nWhy did the campfire not work at first?',
      },
      answer: 0,
      choices: [
        { nl: 'Het regende', en: 'It was raining' },
        { nl: 'Er was geen hout', en: 'There was no wood' },
        { nl: 'School was dicht', en: 'School was closed' },
        { nl: 'Ze hadden geen tent', en: 'They had no tent' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees het kampverhaal.\n\nWat deden ze de volgende ochtend?',
        en: 'Read the camp story.\n\nWhat did they do the next morning?',
      },
      answer: 2,
      choices: [
        { nl: 'Direct naar huis', en: 'Straight home' },
        { nl: 'Zwemmen in zee', en: 'Swim in the sea' },
        { nl: 'Orienteren met kaart en kompas', en: 'Orienteering with map and compass' },
        { nl: 'Toets maken', en: 'Take a test' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Yara wilde vrijwilliger worden bij het dierenasiel. Eerst moest ze een introductieavond volgen en laten zien dat ze rustig met honden kon omgaan. Elke zaterdag veegde ze kennels schoon en gaf ze water. Na drie maanden mocht ze meelopen met een wandeling. Yara leerde dat verantwoordelijkheid belangrijker is dan alleen knuffelen met dieren."\n\nWanneer mocht Yara meelopen met een wandeling?',
        en: 'Read about Yara at the animal shelter.\n\nWhen could Yara join a walk?',
      },
      answer: 1,
      choices: [
        { nl: 'Meteen de eerste dag', en: 'Right on the first day' },
        { nl: 'Na drie maanden', en: 'After three months' },
        { nl: 'Nooit', en: 'Never' },
        { nl: 'Alleen op maandag', en: 'Only on Monday' },
      ],
    },
  ],
  nieuws: [
    {
      type: 'choice',
      q: {
        nl: 'Lees het nieuwsbericht:\n\n"Scholen in het hele land oefenen in groep 8 voor Cito en IEP (doorstroomtoets). Leerlingen maken proefexamens en krijgen tips over werkhouding. Ouders mogen het schooladvies bespreken in een gesprek met de leerkracht. Het definitieve advies volgt meestal in april."\n\nWanneer volgt het definitieve advies meestal?',
        en: 'Read the news item about grade 8 test prep.\n\nWhen does final advice usually follow?',
      },
      answer: 3,
      choices: [
        { nl: 'Januari', en: 'January' },
        { nl: 'Februari', en: 'February' },
        { nl: 'Maart', en: 'March' },
        { nl: 'April', en: 'April' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Onderzoekers van de universiteit Utrecht vonden uit dat korte, vaste oefenmomenten beter werken dan af en toe uren achter elkaar leren. Groep-8-leerlingen die 20 minuten per dag oefenden, scoorden gemiddeld hoger op proeftoetsen dan leerlingen die alleen in het weekend leerden."\n\nWat werkte volgens het onderzoek beter?',
        en: 'Read the research text.\n\nWhat worked better according to the research?',
      },
      answer: 0,
      choices: [
        { nl: '20 minuten per dag oefenen', en: '20 minutes practice per day' },
        { nl: 'Alleen weekend oefenen', en: 'Only weekend practice' },
        { nl: 'Helemaal niet oefenen', en: 'Not practicing at all' },
        { nl: '5 uur achter elkaar', en: '5 hours in a row' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"De doorstroomtoets bestaat uit rekenen, lezen en taalverzorging. Rekenen telt voor 45% mee. Daardoor oefenen veel scholen extra met verhoudingen, grafieken en verhaalsommen in de maanden voor de toets."\n\nWelk onderdeel telt het zwaarst?',
        en: 'Read about doorstroomtoets parts.\n\nWhich part counts the most?',
      },
      answer: 1,
      choices: [
        { nl: 'Lezen', en: 'Reading' },
        { nl: 'Rekenen', en: 'Math' },
        { nl: 'Taalverzorging', en: 'Language care' },
        { nl: 'Tekenen', en: 'Drawing' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"De doorstroomtoets bestaat uit rekenen, lezen en taalverzorging. Rekenen telt voor 45% mee. Daardoor oefenen veel scholen extra met verhoudingen, grafieken en verhaalsommen in de maanden voor de toets."\n\nHoeveel procent is rekenen?',
        en: 'Read the same text.\n\nWhat percentage is math?',
      },
      answer: 2,
      choices: [
        { nl: '25%', en: '25%' },
        { nl: '30%', en: '30%' },
        { nl: '45%', en: '45%' },
        { nl: '55%', en: '55%' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Meer basisscholen laten leerlingen in groep 8 oefenen met langere leesteksten. Lezen telt voor 30% mee op Cito en IEP (doorstroomtoets). Daarom lezen kinderen niet alleen korte stukjes, maar ook nieuwsartikelen en instructies van twee kolommen. Leerkrachten adviseren om thuis elke dag 15 minuten te lezen, bij voorkeur hardop of samen met een ouder."\n\nHoeveel procent is lezen op de toets?',
        en: 'Read about schools practicing longer texts.\n\nWhat percentage is reading on the test?',
      },
      answer: 2,
      choices: [
        { nl: '45%', en: '45%' },
        { nl: '25%', en: '25%' },
        { nl: '30%', en: '30%' },
        { nl: '55%', en: '55%' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees dezelfde tekst over lezen op school.\n\nWat adviseren leerkrachten voor thuis?',
        en: 'Read the same text.\n\nWhat do teachers advise for home?',
      },
      answer: 0,
      choices: [
        { nl: '15 minuten per dag lezen', en: '15 minutes reading per day' },
        { nl: 'Alleen tv kijken', en: 'Only watch TV' },
        { nl: 'Geen boeken', en: 'No books' },
        { nl: '1 uur gamen', en: '1 hour gaming' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"In het nieuws: door de droogte mogen tuinen in juli maar twee keer per week sproeien. Dat geldt voor alle inwoners in de regio. Handhaving gebeurt met patrouilles. Overtreders krijgen een boete van €250. De gemeente vraagt mensen regenwater op te vangen in tonnen."\n\nHoe vaak mag je sproeien in juli?',
        en: 'Read the drought news.\n\nHow often may you spray in July?',
      },
      answer: 1,
      choices: [
        { nl: 'Elke dag', en: 'Every day' },
        { nl: 'Twee keer per week', en: 'Twice a week' },
        { nl: 'Nooit meer', en: 'Never again' },
        { nl: 'Vijf keer per week', en: 'Five times a week' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees het nieuws over droogte.\n\nWat krijg je bij overtreding?',
        en: 'Read the drought news.\n\nWhat do you get if you break the rule?',
      },
      answer: 3,
      choices: [
        { nl: 'Een cadeau', en: 'A gift' },
        { nl: 'Gratis water', en: 'Free water' },
        { nl: 'Geen straf', en: 'No penalty' },
        { nl: 'Boete van €250', en: 'Fine of €250' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Wetenschappers ontdekten een nieuwe soort vlinder in de Biesbosch. Het insect is 3 cm groot en heeft oranje vleugels met zwarte stippen. Het leeft vooral bij wilgen. Natuurorganisaties roepen wandelaars op foto\'s te maken en meldingen door te geven via een app, zodat de populatie in de gaten kan worden gehouden."\n\nWaar leeft de vlinder vooral?',
        en: 'Read about the new butterfly species.\n\nWhere does the butterfly mainly live?',
      },
      answer: 0,
      choices: [
        { nl: 'Bij wilgen', en: 'Near willows' },
        { nl: 'In de zee', en: 'In the sea' },
        { nl: 'In klaslokalen', en: 'In classrooms' },
        { nl: 'Alleen in winter', en: 'Only in winter' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"De bibliotheek opent een zomerleescampagne voor groep 7 en 8. Wie minstens zes boeken leest in de vakantie, krijgt een diploma en een gratis bladwijzer. Inschrijven kan tot 1 juli. Er zijn ook voorleesmiddagen op woensdag om 14:00."\n\nHoeveel boeken moet je minimaal lezen voor het diploma?',
        en: 'Read the summer reading campaign.\n\nHow many books must you read minimum for the diploma?',
      },
      answer: 2,
      choices: [
        { nl: '1', en: '1' },
        { nl: '3', en: '3' },
        { nl: '6', en: '6' },
        { nl: '20', en: '20' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Verkeersorganisatie VeiligNL waarschuwt: fietsers zonder licht in de herfst zien automobilisten te laat. Regel: witte lamp voor, rode achterlicht. Controles vinden plaats bij donkere avonden rond scholen. Zonder licht riskeer je een boete van €55."\n\nWelke lamp hoort achter op de fiets?',
        en: 'Read the traffic safety warning.\n\nWhich light belongs on the back of the bike?',
      },
      answer: 1,
      choices: [
        { nl: 'Witte lamp', en: 'White light' },
        { nl: 'Rode achterlicht', en: 'Red rear light' },
        { nl: 'Geen lamp', en: 'No light' },
        { nl: 'Groene lamp', en: 'Green light' },
      ],
    },
  ],
};

if (typeof TOPIC_ICONS !== 'undefined') {
  TOPIC_ICONS.korte_teksten = '📄';
  TOPIC_ICONS.lange_teksten = '📰';
  TOPIC_ICONS.nieuws = '🗞️';
}
