// Extra exercises — merged into MATH_EXERCISES, TAAL_EXERCISES, CITO_EXERCISES on load

const MATH_EXERCISES_EXTRA = {
  breuken: [
    { type: 'input', q: { nl: 'Wat is 2/5 + 1/5?', en: 'What is 2/5 + 1/5?' }, answer: '3/5' },
    { type: 'input', q: { nl: 'Vereenvoudig 10/15', en: 'Simplify 10/15' }, answer: '2/3' },
    { type: 'input', q: { nl: 'Wat is 7/8 − 3/8?', en: 'What is 7/8 − 3/8?' }, answer: '4/8', altAnswers: ['1/2'] },
    { type: 'choice', q: { nl: 'Welke breuk is gelijk aan 1/2?', en: 'Which fraction equals 1/2?' }, answer: 2, choices: [{ nl: '2/5', en: '2/5' }, { nl: '3/8', en: '3/8' }, { nl: '4/8', en: '4/8' }, { nl: '1/3', en: '1/3' }] },
    { type: 'input', q: { nl: 'Wat is 1/3 + 1/6?', en: 'What is 1/3 + 1/6?' }, answer: '1/2' },
    { type: 'input', q: { nl: 'Emma eet 3/8 van een taart. Broer eet 2/8. Hoeveel samen? (als breuk)', en: 'Emma eats 3/8 of a cake. Brother eats 2/8. How much together? (as fraction)' }, answer: '5/8' },
    { type: 'choice', q: { nl: 'Op welke breuk kom je uit als je 1/4 verdubbelt?', en: 'What fraction do you get when you double 1/4?' }, answer: 1, choices: [{ nl: '1/8', en: '1/8' }, { nl: '1/2', en: '1/2' }, { nl: '2/4', en: '2/4' }, { nl: '1/6', en: '1/6' }] },
    { type: 'input', q: { nl: 'Wat is 5/12 + 1/12?', en: 'What is 5/12 + 1/12?' }, answer: '6/12', altAnswers: ['1/2'] },
    { type: 'input', q: { nl: 'Wat is 2/3 van 18?', en: 'What is 2/3 of 18?' }, answer: '12' },
    { type: 'choice', q: { nl: 'Rangschik van klein naar groot: welke volgorde klopt?', en: 'Order from smallest to largest: which order is correct?' }, answer: 0, choices: [{ nl: '1/4, 1/2, 3/4', en: '1/4, 1/2, 3/4' }, { nl: '3/4, 1/2, 1/4', en: '3/4, 1/2, 1/4' }, { nl: '1/2, 1/4, 3/4', en: '1/2, 1/4, 3/4' }, { nl: '1/4, 3/4, 1/2', en: '1/4, 3/4, 1/2' }] },
    { type: 'input', q: { nl: 'Wat is 1 1/2 als onechte breuk?', en: 'What is 1 1/2 as an improper fraction?' }, answer: '3/2' },
    { type: 'input', q: { nl: 'Vereenvoudig 15/20', en: 'Simplify 15/20' }, answer: '3/4' },
  ],
  procenten: [
    { type: 'input', q: { nl: 'Hoeveel procent is 3/5?', en: 'What percentage is 3/5?' }, answer: '60', hint: { nl: 'Alleen het getal', en: 'Number only' } },
    { type: 'input', q: { nl: '15% van 80 = ?', en: '15% of 80 = ?' }, answer: '12' },
    { type: 'input', q: { nl: 'Een trui was €40, nu 25% korting. Nieuwe prijs in euro?', en: 'A sweater was €40, now 25% off. New price in euros?' }, answer: '30' },
    { type: 'choice', q: { nl: '0,05 = ? procent', en: '0.05 = ? percent' }, answer: 0, choices: [{ nl: '5%', en: '5%' }, { nl: '50%', en: '50%' }, { nl: '0,5%', en: '0.5%' }, { nl: '15%', en: '15%' }] },
    { type: 'input', q: { nl: 'In een klas van 30 leerlingen is 40% jongens. Hoeveel jongens?', en: 'In a class of 30, 40% are boys. How many boys?' }, answer: '12' },
    { type: 'input', q: { nl: '120% van 50 = ?', en: '120% of 50 = ?' }, answer: '60' },
    { type: 'choice', q: { nl: 'Welk percentage is het grootst?', en: 'Which percentage is the largest?' }, answer: 3, choices: [{ nl: '45%', en: '45%' }, { nl: '4,5%', en: '4.5%' }, { nl: '40%', en: '40%' }, { nl: '450%', en: '450%' }] },
    { type: 'input', q: { nl: 'Een batterij is 75% vol. Als de batterij 4000 mAh is, hoeveel mAh resteert?', en: 'A battery is 75% full. If capacity is 4000 mAh, how many mAh remain?' }, answer: '3000' },
    { type: 'input', q: { nl: 'Van 250 mensen stemt 32% op partij A. Hoeveel stemmen?', en: 'Of 250 people, 32% vote for party A. How many votes?' }, answer: '80' },
    { type: 'input', q: { nl: '1/5 = ? procent', en: '1/5 = ? percent' }, answer: '20', hint: { nl: 'Alleen het getal', en: 'Number only' } },
    { type: 'choice', q: { nl: 'Prijs stijgt van €20 naar €25. Hoeveel procent stijging?', en: 'Price rises from €20 to €25. What percent increase?' }, answer: 2, choices: [{ nl: '5%', en: '5%' }, { nl: '20%', en: '20%' }, { nl: '25%', en: '25%' }, { nl: '125%', en: '125%' }] },
    { type: 'input', q: { nl: '90% van ? = 54', en: '90% of ? = 54' }, answer: '60' },
  ],
  verhoudingen: [
    { type: 'input', q: { nl: 'Verhouding appels : peren = 3 : 5. Bij 15 appels, hoeveel peren?', en: 'Ratio apples : pears = 3 : 5. With 15 apples, how many pears?' }, answer: '25' },
    { type: 'choice', q: { nl: 'Schaal 1 : 50000. 2 cm op kaart = ? km in werkelijkheid', en: 'Scale 1 : 50000. 2 cm on map = ? km in reality' }, answer: 1, choices: [{ nl: '0,5 km', en: '0.5 km' }, { nl: '1 km', en: '1 km' }, { nl: '5 km', en: '5 km' }, { nl: '10 km', en: '10 km' }] },
    { type: 'input', q: { nl: 'Recept: 2 eieren voor 8 pannenkoeken. Hoeveel eieren voor 20 pannenkoeken?', en: 'Recipe: 2 eggs for 8 pancakes. How many eggs for 20 pancakes?' }, answer: '5' },
    { type: 'input', q: { nl: 'Op elke 4 blauwe knikkers zijn 6 rode. Bij 12 blauwe, hoeveel rode?', en: 'For every 4 blue marbles there are 6 red. With 12 blue, how many red?' }, answer: '18' },
    { type: 'choice', q: { nl: 'Welke verhouding is gelijk aan 2 : 3?', en: 'Which ratio equals 2 : 3?' }, answer: 0, choices: [{ nl: '8 : 12', en: '8 : 12' }, { nl: '4 : 9', en: '4 : 9' }, { nl: '6 : 8', en: '6 : 8' }, { nl: '3 : 2', en: '3 : 2' }] },
    { type: 'input', q: { nl: 'Auto rijdt 240 km in 3 uur. Gemiddelde snelheid in km/u?', en: 'Car drives 240 km in 3 hours. Average speed in km/h?' }, answer: '80' },
    { type: 'input', q: { nl: 'Mengsel verf blauw : wit = 1 : 4. Voor 500 ml wit, hoeveel ml blauw?', en: 'Paint mix blue : white = 1 : 4. For 500 ml white, how much blue in ml?' }, answer: '125' },
    { type: 'choice', q: { nl: 'Kaart 1 cm = 25 km. 6 cm = ? km', en: 'Map 1 cm = 25 km. 6 cm = ? km' }, answer: 3, choices: [{ nl: '31 km', en: '31 km' }, { nl: '100 km', en: '100 km' }, { nl: '125 km', en: '125 km' }, { nl: '150 km', en: '150 km' }] },
    { type: 'input', q: { nl: 'Team scoort 5 doelpunten in 4 wedstrijden (gemiddeld). In 12 wedstrijden: hoeveel doelpunten?', en: 'Team scores 5 goals in 4 matches (average). In 12 matches: how many goals?' }, answer: '15' },
    { type: 'input', q: { nl: 'Verhouding jongens : meisjes = 7 : 8. Totaal 45 leerlingen. Hoeveel meisjes?', en: 'Ratio boys : girls = 7 : 8. Total 45 students. How many girls?' }, answer: '24' },
    { type: 'input', q: { nl: 'Schaal 1 : 100. Modelauto 4 cm. Werkelijke lengte in cm?', en: 'Scale 1 : 100. Model car 4 cm. Real length in cm?' }, answer: '400' },
    { type: 'choice', q: { nl: '3 liter sap kost €6. Hoeveel kost 5 liter?', en: '3 liters of juice cost €6. How much for 5 liters?' }, answer: 2, choices: [{ nl: '€8', en: '€8' }, { nl: '€9', en: '€9' }, { nl: '€10', en: '€10' }, { nl: '€12', en: '€12' }] },
  ],
  meetkunde: [
    { type: 'input', q: { nl: 'Rechthoek: lengte 9 cm, breedte 4 cm. Oppervlakte in cm²?', en: 'Rectangle: length 9 cm, width 4 cm. Area in cm²?' }, answer: '36' },
    { type: 'input', q: { nl: 'Vierkant: omtrek 36 cm. Zijde in cm?', en: 'Square: perimeter 36 cm. Side in cm?' }, answer: '9' },
    { type: 'choice', q: { nl: 'Welke eenheid gebruik je voor inhoud van een zwembad?', en: 'Which unit do you use for volume of a swimming pool?' }, answer: 2, choices: [{ nl: 'cm²', en: 'cm²' }, { nl: 'meter', en: 'meter' }, { nl: 'm³', en: 'm³' }, { nl: 'gram', en: 'gram' }] },
    { type: 'input', q: { nl: 'Cirkel: straal 5 cm. Diameter in cm?', en: 'Circle: radius 5 cm. Diameter in cm?' }, answer: '10' },
    { type: 'input', q: { nl: 'Driehoek: grondlijn 10 cm, hoogte 6 cm. Oppervlakte?', en: 'Triangle: base 10 cm, height 6 cm. Area?' }, answer: '30' },
    { type: 'input', q: { nl: 'Balk: 5 × 4 × 3 cm. Volume in cm³?', en: 'Cuboid: 5 × 4 × 3 cm. Volume in cm³?' }, answer: '60' },
    { type: 'choice', q: { nl: 'Hoeveel hoeken heeft een achthoek?', en: 'How many corners does an octagon have?' }, answer: 1, choices: [{ nl: '6', en: '6' }, { nl: '8', en: '8' }, { nl: '10', en: '10' }, { nl: '12', en: '12' }] },
    { type: 'input', q: { nl: 'Parallellogram: grondlijn 12 cm, hoogte 5 cm. Oppervlakte?', en: 'Parallelogram: base 12 cm, height 5 cm. Area?' }, answer: '60' },
    { type: 'input', q: { nl: 'Kamer: 4 m × 3 m. Vloeroppervlak in m²?', en: 'Room: 4 m × 3 m. Floor area in m²?' }, answer: '12' },
    { type: 'choice', q: { nl: 'Welke vorm heeft geen rechte hoeken?', en: 'Which shape has no right angles?' }, answer: 0, choices: [{ nl: 'cirkel', en: 'circle' }, { nl: 'vierkant', en: 'square' }, { nl: 'rechthoek', en: 'rectangle' }, { nl: 'ruit', en: 'rhombus' }] },
    { type: 'input', q: { nl: 'Trapezium: parallelle zijden 6 cm en 10 cm, hoogte 4 cm. Oppervlakte?', en: 'Trapezium: parallel sides 6 cm and 10 cm, height 4 cm. Area?' }, answer: '32' },
    { type: 'input', q: { nl: 'Kubus: ribbe 5 cm. Totaal oppervlak van alle 6 vlakken in cm²?', en: 'Cube: edge 5 cm. Total surface area of all 6 faces in cm²?' }, answer: '150' },
  ],
  negatief: [
    { type: 'input', q: { nl: '−6 + 9 = ?', en: '−6 + 9 = ?' }, answer: '3' },
    { type: 'input', q: { nl: '−4 − 5 = ?', en: '−4 − 5 = ?' }, answer: '-9' },
    { type: 'input', q: { nl: '−2 × 6 = ?', en: '−2 × 6 = ?' }, answer: '-12' },
    { type: 'choice', q: { nl: 'Welk getal is het kleinst?', en: 'Which number is the smallest?' }, answer: 0, choices: [{ nl: '−8', en: '−8' }, { nl: '−2', en: '−2' }, { nl: '0', en: '0' }, { nl: '3', en: '3' }] },
    { type: 'input', q: { nl: 'Temperatuur daalt van 4°C naar −3°C. Hoeveel graden verschil?', en: 'Temperature drops from 4°C to −3°C. How many degrees difference?' }, answer: '7' },
    { type: 'input', q: { nl: '−15 + 20 = ?', en: '−15 + 20 = ?' }, answer: '5' },
    { type: 'input', q: { nl: '3 − 10 = ?', en: '3 − 10 = ?' }, answer: '-7' },
    { type: 'choice', q: { nl: '−3 + (−4) = ?', en: '−3 + (−4) = ?' }, answer: 1, choices: [{ nl: '7', en: '7' }, { nl: '−7', en: '−7' }, { nl: '−1', en: '−1' }, { nl: '1', en: '1' }] },
    { type: 'input', q: { nl: 'Lift start op verdieping 2, gaat 5 verdiepingen omlaag. Waar kom je? (gebruik − voor onder nul)', en: 'Elevator starts at floor 2, goes 5 floors down. Where do you end? (use − for below zero)' }, answer: '-3' },
    { type: 'input', q: { nl: '−20 ÷ 4 = ?', en: '−20 ÷ 4 = ?' }, answer: '-5' },
    { type: 'input', q: { nl: '|−9| = ? (absolute waarde)', en: '|−9| = ? (absolute value)' }, answer: '9' },
    { type: 'choice', q: { nl: 'Welk getal ligt het verst rechts op de getallenlijn?', en: 'Which number is farthest right on the number line?' }, answer: 3, choices: [{ nl: '−10', en: '−10' }, { nl: '−1', en: '−1' }, { nl: '0', en: '0' }, { nl: '5', en: '5' }] },
  ],
  verhaalsom: [
    { type: 'input', q: { nl: 'Bus heeft 48 plaatsen. 31 passagiers. Hoeveel plaatsen vrij?', en: 'Bus has 48 seats. 31 passengers. How many seats free?' }, answer: '17' },
    { type: 'choice', q: { nl: 'Fiets €189, helm €24. Totaal?', en: 'Bike €189, helmet €24. Total?' }, answer: 2, choices: [{ nl: '€203', en: '€203' }, { nl: '€205', en: '€205' }, { nl: '€213', en: '€213' }, { nl: '€223', en: '€223' }] },
    { type: 'input', q: { nl: 'Fabriek maakt 1250 onderdelen per dag. In 5 werkdagen?', en: 'Factory makes 1250 parts per day. In 5 workdays?' }, answer: '6250' },
    { type: 'input', q: { nl: 'Tom heeft €45. Hij koopt 3 boeken van €12. Hoeveel houdt hij over?', en: 'Tom has €45. He buys 3 books at €12. How much left?' }, answer: '9' },
    { type: 'choice', q: { nl: 'Trein vertrekt 14:20, reist 1 uur 35 min. Aankomst?', en: 'Train leaves 14:20, travels 1 h 35 min. Arrival?' }, answer: 1, choices: [{ nl: '15:45', en: '15:45' }, { nl: '15:55', en: '15:55' }, { nl: '16:05', en: '16:05' }, { nl: '15:35', en: '15:35' }] },
    { type: 'input', q: { nl: 'Tuin: 12 m lang, 8 m breed. Omheining rondom (in m)?', en: 'Garden: 12 m long, 8 m wide. Fence around (in m)?' }, answer: '40' },
    { type: 'input', q: { nl: 'Sportclub verkoopt 85 kaartjes à €8. Opbrengst?', en: 'Sports club sells 85 tickets at €8. Revenue?' }, answer: '680' },
    { type: 'choice', q: { nl: 'Recept voor 4 personen: 500 g pasta. Voor 10 personen?', en: 'Recipe for 4 people: 500 g pasta. For 10 people?' }, answer: 3, choices: [{ nl: '750 g', en: '750 g' }, { nl: '1000 g', en: '1000 g' }, { nl: '1100 g', en: '1100 g' }, { nl: '1250 g', en: '1250 g' }] },
    { type: 'input', q: { nl: 'Zwembad vult 240 liter per uur. Hoe lang voor 1200 liter? (uren)', en: 'Pool fills 240 liters per hour. How long for 1200 liters? (hours)' }, answer: '5' },
    { type: 'input', q: { nl: 'Sara spaart €15 per week. Na 8 weken?', en: 'Sara saves €15 per week. After 8 weeks?' }, answer: '120' },
    { type: 'choice', q: { nl: 'Korting 20% op €75. Betaal je?', en: '20% discount on €75. You pay?' }, answer: 0, choices: [{ nl: '€60', en: '€60' }, { nl: '€55', en: '€55' }, { nl: '€65', en: '€65' }, { nl: '€70', en: '€70' }] },
    { type: 'input', q: { nl: 'Vrachtwagen: 3 ton hout per rit, 7 ritten. Totaal ton?', en: 'Truck: 3 tons wood per trip, 7 trips. Total tons?' }, answer: '21' },
  ],
};

const TAAL_EXERCISES_EXTRA = {
  spelling: [
    { type: 'choice', q: { nl: 'Kies de juiste spelling:', en: 'Choose the correct spelling:' }, answer: 0, choices: [{ nl: 'gebeurtenis', en: 'gebeurtenis' }, { nl: 'gebeurtennis', en: 'gebeurtennis' }, { nl: 'gebeurtenies', en: 'gebeurtenies' }, { nl: 'gebeurdtenis', en: 'gebeurdtenis' }] },
    { type: 'choice', q: { nl: '"De hond ___ blaffend weg." (lopen)', en: '"The dog ran away barking." (lopen)' }, answer: 1, choices: [{ nl: 'loop', en: 'loop' }, { nl: 'liep', en: 'liep' }, { nl: 'lopen', en: 'lopen' }, { nl: 'gelopen', en: 'gelopen' }] },
    { type: 'choice', q: { nl: 'Woord met open lettergreep:', en: 'Word with an open syllable:' }, answer: 2, choices: [{ nl: 'kamp', en: 'kamp' }, { nl: 'stok', en: 'stok' }, { nl: 'ma-nen', en: 'ma-nen' }, { nl: 'ring', en: 'ring' }] },
    { type: 'choice', q: { nl: 'Juiste spelling:', en: 'Correct spelling:' }, answer: 0, choices: [{ nl: 'academie', en: 'academie' }, { nl: 'akademie', en: 'akademie' }, { nl: 'accademie', en: 'accademie' }, { nl: 'académie', en: 'académie' }] },
    { type: 'choice', q: { nl: '"Zij ___ naar huis." (gaan, verleden tijd)', en: '"They ___ home." (gaan, past tense)' }, answer: 0, choices: [{ nl: 'gingen', en: 'gingen' }, { nl: 'gaan', en: 'gaan' }, { nl: 'gegaan', en: 'gegaan' }, { nl: 'gaat', en: 'gaat' }] },
    { type: 'choice', q: { nl: 'dt-fout: welk woord is GOED?', en: 'd/t error: which word is CORRECT?' }, answer: 1, choices: [{ nl: 'word', en: 'word' }, { nl: 'wordt', en: 'wordt' }, { nl: 'werdt', en: 'werdt' }, { nl: 'worddt', en: 'worddt' }] },
    { type: 'choice', q: { nl: 'Meervoud van "hoofd":', en: 'Plural of "hoofd" (head):' }, answer: 1, choices: [{ nl: 'hoofds', en: 'hoofds' }, { nl: 'hoofden', en: 'hoofden' }, { nl: 'hoofdes', en: 'hoofdes' }, { nl: 'hoofdenn', en: 'hoofdenn' }] },
    { type: 'choice', q: { nl: 'Welk woord schrijf je met "ei"?', en: 'Which word is spelled with "ei"?' }, answer: 0, choices: [{ nl: 'eigen', en: 'eigen' }, { nl: 'ijgen', en: 'ijgen' }, { nl: 'ygen', en: 'ygen' }, { nl: 'pijpen', en: 'pijpen' }] },
    { type: 'choice', q: { nl: '"Het ___ morgen koud." (worden)', en: '"It ___ cold tomorrow." (worden)' }, answer: 2, choices: [{ nl: 'word', en: 'word' }, { nl: 'werd', en: 'werd' }, { nl: 'wordt', en: 'wordt' }, { nl: 'werden', en: 'werden' }] },
    { type: 'choice', q: { nl: 'Juiste spelling:', en: 'Correct spelling:' }, answer: 1, choices: [{ nl: 'intressant', en: 'intressant' }, { nl: 'interessant', en: 'interessant' }, { nl: 'interesant', en: 'interesant' }, { nl: 'intresant', en: 'intresant' }] },
  ],
  werkwoorden: [
    { type: 'choice', q: { nl: '"Wij ___ elke dag fietsen." (kunnen)', en: '"We ___ cycle every day." (kunnen)' }, answer: 1, choices: [{ nl: 'kan', en: 'kan' }, { nl: 'kunnen', en: 'kunnen' }, { nl: 'kon', en: 'kon' }, { nl: 'gekund', en: 'gekund' }] },
    { type: 'choice', q: { nl: '"Hij ___ gisteren gevallen." (zijn)', en: '"He ___ fallen yesterday." (zijn)' }, answer: 0, choices: [{ nl: 'is', en: 'is' }, { nl: 'was', en: 'was' }, { nl: 'zijn', en: 'zijn' }, { nl: 'wees', en: 'wees' }] },
    { type: 'choice', q: { nl: 'Tegenwoordige tijd: "Jullie ___ hard." (werken)', en: 'Present tense: "You ___ hard." (werken)' }, answer: 2, choices: [{ nl: 'werk', en: 'werk' }, { nl: 'werkt', en: 'werkt' }, { nl: 'werken', en: 'werken' }, { nl: 'werkte', en: 'werkte' }] },
    { type: 'choice', q: { nl: '"Ik ___ dat niet geweten." (hebben)', en: '"I ___ not known that." (hebben)' }, answer: 2, choices: [{ nl: 'heb', en: 'heb' }, { nl: 'heeft', en: 'heeft' }, { nl: 'had', en: 'had' }, { nl: 'hebben', en: 'hebben' }] },
    { type: 'choice', q: { nl: 'Voltooid deelwoord van "schrijven":', en: 'Past participle of "schrijven":' }, answer: 0, choices: [{ nl: 'geschreven', en: 'geschreven' }, { nl: 'geschrijven', en: 'geschrijven' }, { nl: 'schreef', en: 'schreef' }, { nl: 'schrijft', en: 'schrijft' }] },
    { type: 'choice', q: { nl: '"Zij ___ naar de film." (gaan, verleden)', en: '"They ___ to the movie." (gaan, past)' }, answer: 1, choices: [{ nl: 'gaat', en: 'gaat' }, { nl: 'gingen', en: 'gingen' }, { nl: 'gegaan', en: 'gegaan' }, { nl: 'gaan', en: 'gaan' }] },
    { type: 'choice', q: { nl: '"Het kind ___ al slaapt." — fout woord. Wat hoort: "Het kind ___ al." (slapen)', en: '"Het kind ___ al slaapt." — wrong. Correct: "Het kind ___ al." (slapen)' }, answer: 2, choices: [{ nl: 'slapen', en: 'slapen' }, { nl: 'sliep', en: 'sliep' }, { nl: 'slaapt', en: 'slaapt' }, { nl: 'geslapen', en: 'geslapen' }] },
    { type: 'choice', q: { nl: '"Ik ___ je morgen bellen." (zullen)', en: '"I ___ call you tomorrow." (zullen)' }, answer: 0, choices: [{ nl: 'zal', en: 'zal' }, { nl: 'zou', en: 'zou' }, { nl: 'zullen', en: 'zullen' }, { nl: 'zult', en: 'zult' }] },
    { type: 'choice', q: { nl: 'Verleden tijd enkelvoud van "lopen":', en: 'Past tense singular of "lopen":' }, answer: 1, choices: [{ nl: 'loop', en: 'loop' }, { nl: 'liep', en: 'liep' }, { nl: 'gelopen', en: 'gelopen' }, { nl: 'lopen', en: 'lopen' }] },
    { type: 'choice', q: { nl: '"Wij ___ het huis schoongemaakt." (hebben)', en: '"We ___ cleaned the house." (hebben)' }, answer: 0, choices: [{ nl: 'hebben', en: 'hebben' }, { nl: 'zijn', en: 'zijn' }, { nl: 'had', en: 'had' }, { nl: 'hebt', en: 'hebt' }] },
  ],
  woordenschat: [
    { type: 'choice', q: { nl: 'Synoniem van "snel":', en: 'Synonym of "snel" (fast):' }, answer: 0, choices: [{ nl: 'vlug', en: 'vlug' }, { nl: 'langzaam', en: 'langzaam' }, { nl: 'zwaar', en: 'zwaar' }, { nl: 'koud', en: 'koud' }] },
    { type: 'choice', q: { nl: 'Antoniem van "droog":', en: 'Antonym of "droog" (dry):' }, answer: 2, choices: [{ nl: 'warm', en: 'warm' }, { nl: 'leeg', en: 'leeg' }, { nl: 'nat', en: 'nat' }, { nl: 'koud', en: 'koud' }] },
    { type: 'choice', q: { nl: 'Betekenis van "voorzichtig":', en: 'Meaning of "voorzichtig":' }, answer: 1, choices: [{ nl: 'hard rijden', en: 'driving fast' }, { nl: 'oplettend en voorzichtig', en: 'careful and cautious' }, { nl: 'boos', en: 'angry' }, { nl: 'luid', en: 'loud' }] },
    { type: 'choice', q: { nl: 'Welk woord past: "De leraar gaf een duidelijke ___."', en: 'Which word fits: "The teacher gave a clear ___."' }, answer: 3, choices: [{ nl: 'antwoord', en: 'antwoord' }, { nl: 'vraag', en: 'vraag' }, { nl: 'boek', en: 'boek' }, { nl: 'uitleg', en: 'uitleg' }] },
    { type: 'choice', q: { nl: 'Synoniem van "groot":', en: 'Synonym of "groot" (big):' }, answer: 2, choices: [{ nl: 'klein', en: 'klein' }, { nl: 'smal', en: 'smal' }, { nl: 'enorm', en: 'enorm' }, { nl: 'kort', en: 'kort' }] },
    { type: 'choice', q: { nl: '"Hij was ___ na het nieuws." (verdrietig)', en: '"He was ___ after the news." (sad)' }, answer: 0, choices: [{ nl: 'bedroefd', en: 'bedroefd' }, { nl: 'vrolijk', en: 'vrolijk' }, { nl: 'hongerig', en: 'hongerig' }, { nl: 'moe', en: 'moe' }] },
    { type: 'choice', q: { nl: 'Antoniem van "begin":', en: 'Antonym of "begin":' }, answer: 1, choices: [{ nl: 'start', en: 'start' }, { nl: 'einde', en: 'einde' }, { nl: 'midden', en: 'midden' }, { nl: 'deel', en: 'deel' }] },
    { type: 'choice', q: { nl: 'Woordsoort van "hardlopen":', en: 'Word type of "hardlopen":' }, answer: 2, choices: [{ nl: 'zelfstandig naamwoord', en: 'noun' }, { nl: 'bijvoeglijk naamwoord', en: 'adjective' }, { nl: 'werkwoord', en: 'verb' }, { nl: 'bijwoord', en: 'adverb' }] },
    { type: 'choice', q: { nl: 'Synoniem van "moeilijk":', en: 'Synonym of "moeilijk":' }, answer: 0, choices: [{ nl: 'lastig', en: 'lastig' }, { nl: 'makkelijk', en: 'makkelijk' }, { nl: 'simpel', en: 'simpel' }, { nl: 'kort', en: 'kort' }] },
    { type: 'choice', q: { nl: 'Welk woord is een tegenstelling van "op":', en: 'Which word is the opposite of "op" (up):' }, answer: 3, choices: [{ nl: 'boven', en: 'boven' }, { nl: 'hoog', en: 'hoog' }, { nl: 'omhoog', en: 'omhoog' }, { nl: 'neer', en: 'neer' }] },
  ],
  zinsbouw: [
    { type: 'choice', q: { nl: 'Wat is het onderwerp?\n"De kat slaapt op de bank."', en: 'What is the subject?\n"De kat slaapt op de bank."' }, answer: 0, choices: [{ nl: 'De kat', en: 'De kat' }, { nl: 'slaapt', en: 'slaapt' }, { nl: 'op de bank', en: 'op de bank' }, { nl: 'bank', en: 'bank' }] },
    { type: 'choice', q: { nl: 'Wat is het werkwoord?\n"Morgen gaan wij zwemmen."', en: 'What is the verb?\n"Morgen gaan wij zwemmen."' }, answer: 2, choices: [{ nl: 'Morgen', en: 'Morgen' }, { nl: 'wij', en: 'wij' }, { nl: 'gaan', en: 'gaan' }, { nl: 'zwemmen', en: 'zwemmen' }] },
    { type: 'choice', q: { nl: 'Lijdend voorwerp in:\n"De juf corrigeert de toets."', en: 'Direct object in:\n"De juf corrigeert de toets."' }, answer: 3, choices: [{ nl: 'De juf', en: 'De juf' }, { nl: 'corrigeert', en: 'corrigeert' }, { nl: 'de', en: 'de' }, { nl: 'de toets', en: 'de toets' }] },
    { type: 'choice', q: { nl: 'Welke zin is een vraagzin?', en: 'Which sentence is a question?' }, answer: 1, choices: [{ nl: 'Ik ga naar school.', en: 'Ik ga naar school.' }, { nl: 'Ga jij mee?', en: 'Ga jij mee?' }, { nl: 'Wat leuk!', en: 'Wat leuk!' }, { nl: 'Kom hier.', en: 'Kom hier.' }] },
    { type: 'choice', q: { nl: 'Bijwoord van tijd:', en: 'Adverb of time:' }, answer: 0, choices: [{ nl: 'gisteren', en: 'gisteren' }, { nl: 'hard', en: 'hard' }, { nl: ' daar', en: ' daar' }, { nl: 'zeer', en: 'zeer' }] },
    { type: 'choice', q: { nl: 'Welke zin heeft de juiste woordvolgorde?', en: 'Which sentence has correct word order?' }, answer: 2, choices: [{ nl: 'Morgen ik ga sporten.', en: 'Morgen ik ga sporten.' }, { nl: 'Ga ik morgen sporten.', en: 'Ga ik morgen sporten.' }, { nl: 'Ik ga morgen sporten.', en: 'Ik ga morgen sporten.' }, { nl: 'Sporten ik ga morgen.', en: 'Sporten ik ga morgen.' }] },
    { type: 'choice', q: { nl: 'Wat is het gezegde?\n"Pieter heeft een goal gescoord."', en: 'What is the predicate?\n"Pieter heeft een goal gescoord."' }, answer: 1, choices: [{ nl: 'Pieter', en: 'Pieter' }, { nl: 'heeft een goal gescoord', en: 'heeft een goal gescoord' }, { nl: 'een goal', en: 'een goal' }, { nl: 'gescoord', en: 'gescoord' }] },
    { type: 'choice', q: { nl: 'Voegwoord dat tegenstelling aangeeft:', en: 'Conjunction showing contrast:' }, answer: 0, choices: [{ nl: 'maar', en: 'maar' }, { nl: 'en', en: 'en' }, { nl: 'omdat', en: 'omdat' }, { nl: 'als', en: 'als' }] },
    { type: 'choice', q: { nl: 'Welk zinsdeel is het onderwerp?\n"Vanmorgen fietsten de leerlingen naar school."', en: 'Which part is the subject?\n"Vanmorgen fietsten de leerlingen naar school."' }, answer: 2, choices: [{ nl: 'Vanmorgen', en: 'Vanmorgen' }, { nl: 'fietsten', en: 'fietsten' }, { nl: 'de leerlingen', en: 'de leerlingen' }, { nl: 'naar school', en: 'naar school' }] },
    { type: 'choice', q: { nl: 'Welke zin is een hoofdzin?', en: 'Which is a main clause?' }, answer: 0, choices: [{ nl: 'Ik eet brood.', en: 'Ik eet brood.' }, { nl: 'omdat ik honger heb', en: 'omdat ik honger heb' }, { nl: 'als het regent', en: 'als het regent' }, { nl: 'dat hij komt', en: 'dat hij komt' }] },
  ],
  interpunctie: [
    { type: 'choice', q: { nl: 'Waar hoort een komma?\n"Als het regent ___ blijven we binnen."', en: 'Where does a comma go?\n"Als het regent ___ blijven we binnen."' }, answer: 1, choices: [{ nl: 'geen komma', en: 'no comma' }, { nl: 'na regent', en: 'after regent' }, { nl: 'na als', en: 'after als' }, { nl: 'na binnen', en: 'after binnen' }] },
    { type: 'choice', q: { nl: 'Juiste interpunctie:', en: 'Correct punctuation:' }, answer: 0, choices: [{ nl: '"Hoe laat is het?"', en: '"Hoe laat is het?"' }, { nl: '"Hoe laat is het."', en: '"Hoe laat is het."' }, { nl: '"Hoe laat is het"', en: '"Hoe laat is het"' }, { nl: 'Hoe laat is het?', en: 'Hoe laat is het?' }] },
    { type: 'choice', q: { nl: 'Aanhef brief:', en: 'Letter greeting:' }, answer: 2, choices: [{ nl: 'Beste mevrouw de Jonge', en: 'Beste mevrouw de Jonge' }, { nl: 'beste mevrouw de jonge', en: 'beste mevrouw de jonge' }, { nl: 'Beste mevrouw De Jonge,', en: 'Beste mevrouw De Jonge,' }, { nl: 'Beste Mevrouw de jonge:', en: 'Beste Mevrouw de jonge:' }] },
    { type: 'choice', q: { nl: 'Waar eindigt een vraagzin?', en: 'How does a question end?' }, answer: 3, choices: [{ nl: 'met een punt', en: 'with a period' }, { nl: 'met een komma', en: 'with a comma' }, { nl: 'met een uitroepteken', en: 'with exclamation' }, { nl: 'met een vraagteken', en: 'with question mark' }] },
    { type: 'choice', q: { nl: 'Directe rede:\nDe leraar zei ___ Kom binnen ___', en: 'Direct speech:\nThe teacher said ___ Come in ___' }, answer: 1, choices: [{ nl: ': Kom binnen.', en: ': Kom binnen.' }, { nl: ': "Kom binnen."', en: ': "Come in."' }, { nl: ', Kom binnen', en: ', Come in' }, { nl: '— Kom binnen', en: '— Come in' }] },
    { type: 'choice', q: { nl: 'Opsomming:\n"Ik koop brood ___ kaas ___ melk."', en: 'List:\n"I buy bread ___ cheese ___ milk."' }, answer: 0, choices: [{ nl: ', kaas en', en: ', cheese and' }, { nl: 'kaas melk', en: 'cheese milk' }, { nl: '; kaas ;', en: '; cheese ;' }, { nl: '. kaas .', en: '. cheese .' }] },
    { type: 'choice', q: { nl: 'Uitroepzin:', en: 'Exclamation:' }, answer: 2, choices: [{ nl: 'Wat mooi.', en: 'Wat mooi.' }, { nl: 'Wat mooi?', en: 'Wat mooi?' }, { nl: 'Wat mooi!', en: 'Wat mooi!' }, { nl: 'Wat, mooi', en: 'Wat, mooi' }] },
    { type: 'choice', q: { nl: 'Komma bij bijzin:\n"Hij bleef thuis ___ omdat hij ziek was."', en: 'Comma with subordinate clause:\n"He stayed home ___ because he was sick."' }, answer: 1, choices: [{ nl: 'geen komma', en: 'no comma' }, { nl: 'na thuis', en: 'after thuis' }, { nl: 'na omdat', en: 'after omdat' }, { nl: 'na was', en: 'after was' }] },
    { type: 'choice', q: { nl: 'Tussen twee hoofdzinnen:', en: 'Between two main clauses:' }, answer: 0, choices: [{ nl: 'komma voor "maar"', en: 'comma before "maar"' }, { nl: 'puntkomma overal', en: 'semicolon everywhere' }, { nl: 'geen leestekens', en: 'no punctuation' }, { nl: 'alleen punt', en: 'period only' }] },
    { type: 'choice', q: { nl: 'Getallen boven de twintig in lopende tekst:', en: 'Numbers above twenty in running text:' }, answer: 2, choices: [{ nl: 'altijd als cijfers', en: 'always as digits' }, { nl: '35', en: '35' }, { nl: 'vijfendertig', en: 'vijfendertig' }, { nl: 'drieënvijftig voor 35', en: 'drieënvijftig for 35' }] },
  ],
  begrijpend: [
    { type: 'choice', q: { nl: 'Lees:\n"De bibliotheek is dinsdag tot 18:00 open. Op woensdag tot 20:00."\n\nTot hoe laat op woensdag?', en: 'Read:\n"The library is open until 18:00 on Tuesday. Until 20:00 on Wednesday."\n\nUntil what time on Wednesday?' }, answer: 2, choices: [{ nl: '18:00', en: '18:00' }, { nl: '19:00', en: '19:00' }, { nl: '20:00', en: '20:00' }, { nl: '17:00', en: '17:00' }] },
    { type: 'choice', q: { nl: 'Lees:\n"Sem koopt 3 pennen van €1,20 en 2 schriften van €2,50."\n\nTotaalbedrag?', en: 'Read:\n"Sem buys 3 pens at €1.20 and 2 notebooks at €2.50."\n\nTotal?' }, answer: 0, choices: [{ nl: '€8,60', en: '€8.60' }, { nl: '€7,60', en: '€7.60' }, { nl: '€9,10', en: '€9.10' }, { nl: '€6,60', en: '€6.60' }] },
    { type: 'choice', q: { nl: 'Lees:\n"Recycle: glas in de witte bak, papier in de blauwe."\n\nWaar hoort papier?', en: 'Read:\n"Recycle: glass in white bin, paper in blue."\n\nWhere does paper go?' }, answer: 1, choices: [{ nl: 'witte bak', en: 'white bin' }, { nl: 'blauwe bak', en: 'blue bin' }, { nl: 'groene bak', en: 'green bin' }, { nl: 'niet genoemd', en: 'not mentioned' }] },
    { type: 'choice', q: { nl: 'Lees:\n"De wedstrijd werd gewonnen door team Blauw met 3-1."\n\nWie won?', en: 'Read:\n"The match was won by team Blue 3-1."\n\nWho won?' }, answer: 0, choices: [{ nl: 'team Blauw', en: 'team Blue' }, { nl: 'team Rood', en: 'team Red' }, { nl: 'gelijkspel', en: 'draw' }, { nl: 'onbekend', en: 'unknown' }] },
    { type: 'choice', q: { nl: 'Lees:\n"Max moet om 8:15 op school zijn. Hij vertrekt om 7:50, fiets duurt 18 min."\n\nKomt Max op tijd?', en: 'Read:\n"Max must be at school at 8:15. He leaves at 7:50, bike takes 18 min."\n\nIs Max on time?' }, answer: 0, choices: [{ nl: 'Ja (aankomst 8:08)', en: 'Yes (arrives 8:08)' }, { nl: 'Nee, te laat', en: 'No, late' }, { nl: 'Nee, te vroeg', en: 'No, too early' }, { nl: 'Kan niet uit tekst', en: 'Cannot tell' }] },
    { type: 'choice', q: { nl: 'Lees:\n"Korting: 2e product halve prijs. Eerste shirt €20, tweede hetzelfde."\n\nTotaal?', en: 'Read:\n"Discount: 2nd item half price. First shirt €20, second same."\n\nTotal?' }, answer: 2, choices: [{ nl: '€20', en: '€20' }, { nl: '€25', en: '€25' }, { nl: '€30', en: '€30' }, { nl: '€40', en: '€40' }] },
    { type: 'choice', q: { nl: 'Lees:\n"Omdat het stormde, viel het sportfeest uit."\n\nWaarom viel het uit?', en: 'Read:\n"Because of the storm, the sports day was cancelled."\n\nWhy cancelled?' }, answer: 1, choices: [{ nl: 'ziekte', en: 'illness' }, { nl: 'storm', en: 'storm' }, { nl: 'vakantie', en: 'holiday' }, { nl: 'regels', en: 'rules' }] },
    { type: 'choice', q: { nl: 'Lees:\n"Groep 8 gaat donderdag op excursie naar het museum. Neem lunch en regenjas mee."\n\nWat moet je meenemen?', en: 'Read:\n"Grade 8 goes Thursday on trip to museum. Bring lunch and raincoat."\n\nWhat to bring?' }, answer: 3, choices: [{ nl: 'alleen lunch', en: 'lunch only' }, { nl: 'zwemkleding', en: 'swimwear' }, { nl: 'geld alleen', en: 'money only' }, { nl: 'lunch en regenjas', en: 'lunch and raincoat' }] },
    { type: 'choice', q: { nl: 'Lees:\n"De oven voorverwarmen op 180°C. Taart 35 minuten bakken."\n\nHoe lang bakken?', en: 'Read:\n"Preheat oven to 180°C. Bake cake 35 minutes."\n\nHow long to bake?' }, answer: 0, choices: [{ nl: '35 minuten', en: '35 minutes' }, { nl: '180 minuten', en: '180 minutes' }, { nl: '18 minuten', en: '18 minutes' }, { nl: '45 minuten', en: '45 minutes' }] },
    { type: 'choice', q: { nl: 'Lees:\n"Li heeft 48 stickers. Ze geeft 12 aan haar zus en plakt 15 op haar map."\n\nHoeveel stickers houdt ze over?', en: 'Read:\n"Li has 48 stickers. She gives 12 to her sister and uses 15 on her folder."\n\nHow many left?' }, answer: 1, choices: [{ nl: '33', en: '33' }, { nl: '21', en: '21' }, { nl: '27', en: '27' }, { nl: '36', en: '36' }] },
  ],
  taalverzorging: [
    { type: 'choice', q: { nl: '[Taalverzorging] Welke zin is correct?', en: '[Language care] Which sentence is correct?' }, answer: 0, choices: [{ nl: 'Wij gaan morgen naar het museum.', en: 'Wij gaan morgen naar het museum.' }, { nl: 'Wij gaan morgen naar het museum', en: 'Wij gaan morgen naar het museum' }, { nl: 'wij gaan morgen naar het museum.', en: 'wij gaan morgen naar het museum.' }, { nl: 'Wij gaat morgen naar het museum.', en: 'Wij gaat morgen naar het museum.' }] },
    { type: 'choice', q: { nl: 'tt, dt of d?\n"Hij ___ gisteren voetbal." (spelen)', en: 'tt, dt or d?\n"Hij ___ gisteren voetbal."' }, answer: 2, choices: [{ nl: 'speelt', en: 'speelt' }, { nl: 'spelt', en: 'spelt' }, { nl: 'speelde', en: 'speelde' }, { nl: 'spelen', en: 'spelen' }] },
    { type: 'choice', q: { nl: 'Juiste spelling:', en: 'Correct spelling:' }, answer: 1, choices: [{ nl: 'intresant', en: 'intresant' }, { nl: 'interessant', en: 'interessant' }, { nl: 'interesant', en: 'interesant' }, { nl: 'intressant', en: 'intressant' }] },
    { type: 'choice', q: { nl: 'Welk woord hoort niet in de zin?\n"De snelle ___ fietst naar school."', en: 'Which word does not fit?\n"De snelle ___ fietst naar school."' }, answer: 3, choices: [{ nl: 'jongen', en: 'jongen' }, { nl: 'meid', en: 'meid' }, { nl: 'leerling', en: 'leerling' }, { nl: 'tafel', en: 'tafel' }] },
    { type: 'choice', q: { nl: 'Taalverzorging telt ___ procent op de doorstroomtoets.', en: 'Language care counts ___ percent on the doorstroomtoets.' }, answer: 2, choices: [{ nl: '45', en: '45' }, { nl: '30', en: '30' }, { nl: '25', en: '25' }, { nl: '55', en: '55' }] },
    { type: 'choice', q: { nl: 'Kies de juiste vorm:\n"Morgen ___ wij een toets." (hebben)', en: 'Choose the correct form:\n"Morgen ___ wij een toets."' }, answer: 0, choices: [{ nl: 'hebben', en: 'hebben' }, { nl: 'heeft', en: 'heeft' }, { nl: 'heb', en: 'heb' }, { nl: 'had', en: 'had' }] },
    { type: 'choice', q: { nl: 'Waar hoort een komma?\n"Als het regent ___ blijven we binnen."', en: 'Where does a comma go?\n"Als het regent ___ blijven we binnen."' }, answer: 0, choices: [{ nl: 'na regent', en: 'after regent' }, { nl: 'na als', en: 'after als' }, { nl: 'geen komma', en: 'no comma' }, { nl: 'na binnen', en: 'after binnen' }] },
    { type: 'choice', q: { nl: 'Synoniem van "moeilijk":', en: 'Synonym of "moeilijk" (difficult):' }, answer: 1, choices: [{ nl: 'makkelijk', en: 'makkelijk' }, { nl: 'lastig', en: 'lastig' }, { nl: 'snel', en: 'snel' }, { nl: 'kort', en: 'kort' }] },
  ],
};

const CITO_EXERCISES_EXTRA = {
  cito_kennis: [
    { type: 'choice', q: { nl: 'Wanneer is het schooladvies meestal definitief?', en: 'When is the school advice usually final?' }, answer: 2, choices: [{ nl: 'September', en: 'September' }, { nl: 'Januari', en: 'January' }, { nl: 'April', en: 'April' }, { nl: 'Juli', en: 'July' }] },
    { type: 'choice', q: { nl: 'Wat meten Cito en doorstroomtoets vooral?', en: 'What do Cito and doorstroomtoets mainly measure?' }, answer: 0, choices: [{ nl: 'Rekenen, taal en begrijpend lezen', en: 'Math, language and reading' }, { nl: 'Alleen tekenen', en: 'Only drawing' }, { nl: 'Alleen sport', en: 'Only sports' }, { nl: 'Muziek', en: 'Music' }] },
    { type: 'choice', q: { nl: 'IEP (doorstroomtoets) staat voor…', en: 'IEP (doorstroomtoets) stands for…' }, answer: 1, choices: [{ nl: 'Internationale Eindtoets Primair', en: 'International Final Primary Test' }, { nl: 'Instituut voor Toetsontwikkeling (eindtoets)', en: 'Institute for Test Development (final test)' }, { nl: 'Inspectie Elke Primary', en: 'Inspection Every Primary' }, { nl: 'Ik Eet Pizza', en: 'I Eat Pizza' }] },
    { type: 'input', q: { nl: 'In welke groep van het basisonderwijs zit je meestal als je Cito of de doorstroomtoets maakt? (cijfer)', en: 'In which grade do you usually take Cito or the doorstroomtoets? (number)' }, answer: '8' },
    { type: 'choice', q: { nl: 'Mag je Cito of de doorstroomtoets thuis maken?', en: 'Can you take Cito or the doorstroomtoets at home?' }, answer: 1, choices: [{ nl: 'Ja, altijd', en: 'Yes, always' }, { nl: 'Nee, op school', en: 'No, at school' }, { nl: 'Alleen in groep 1', en: 'Only in grade 1' }, { nl: 'Alleen online', en: 'Only online' }] },
  ],
  cito_schooladvies: [
    { type: 'choice', q: { nl: 'Welk niveau is meestal het hoogst?', en: 'Which level is usually highest?' }, answer: 3, choices: [{ nl: 'vmbo', en: 'vmbo' }, { nl: 'havo', en: 'havo' }, { nl: 'mavo', en: 'mavo' }, { nl: 'vwo', en: 'vwo' }] },
    { type: 'choice', q: { nl: 'Het voorlopig schooladvies krijg je meestal in…', en: 'Preliminary school advice usually comes in…' }, answer: 0, choices: [{ nl: 'februari/maart', en: 'February/March' }, { nl: 'groep 1', en: 'grade 1' }, { nl: 'augustus', en: 'August' }, { nl: 'december', en: 'December' }] },
    { type: 'choice', q: { nl: 'Wat telt mee voor het schooladvies?', en: 'What counts for school advice?' }, answer: 2, choices: [{ nl: 'Alleen lengte', en: 'Only height' }, { nl: 'Alleen haarkleur', en: 'Only hair color' }, { nl: 'Toetsen, werkhouding en ontwikkeling', en: 'Tests, work ethic and development' }, { nl: 'Alleen gym', en: 'Only gym' }] },
    { type: 'choice', q: { nl: 'VMBO staat voor voorbereidend…', en: 'VMBO stands for preparatory…' }, answer: 0, choices: [{ nl: 'middelbaar beroepsonderwijs', en: 'vocational secondary education' }, { nl: 'militair beroep', en: 'military profession' }, { nl: 'master beroep', en: 'master profession' }, { nl: 'media beroep', en: 'media profession' }] },
    { type: 'choice', q: { nl: 'HAVO is een niveau tussen…', en: 'HAVO is a level between…' }, answer: 1, choices: [{ nl: 'groep 1 en 2', en: 'grade 1 and 2' }, { nl: 'vmbo en vwo', en: 'vmbo and vwo' }, { nl: 'basisschool en kleuters', en: 'primary and kindergarten' }, { nl: 'universiteit en college', en: 'university and college' }] },
  ],
  cito_rekenen: [
    { type: 'input', q: { nl: '[Cito-stijl] 0,75 + 0,25 = ?', en: '[Cito-style] 0.75 + 0.25 = ?' }, answer: '1' },
    { type: 'input', q: { nl: '[Cito-stijl] 15% van 200 = ?', en: '[Cito-style] 15% of 200 = ?' }, answer: '30' },
    { type: 'choice', q: { nl: '[Cito-stijl] Welke som klopt?', en: '[Cito-style] Which calculation is correct?' }, answer: 2, choices: [{ nl: '2,5 × 4 = 8', en: '2.5 × 4 = 8' }, { nl: '12 ÷ 4 = 4', en: '12 ÷ 4 = 4' }, { nl: '7 × 8 = 56', en: '7 × 8 = 56' }, { nl: '9 − 12 = 4', en: '9 − 12 = 4' }] },
    { type: 'input', q: { nl: '[Cito-stijl] Rechthoek 6 × 9 cm. Oppervlakte?', en: '[Cito-style] Rectangle 6 × 9 cm. Area?' }, answer: '54' },
    { type: 'choice', q: { nl: '[Cito-stijl] 3/4 is…', en: '[Cito-style] 3/4 is…' }, answer: 1, choices: [{ nl: '25%', en: '25%' }, { nl: '75%', en: '75%' }, { nl: '34%', en: '34%' }, { nl: '50%', en: '50%' }] },
  ],
  cito_taal: [
    { type: 'choice', q: { nl: '[Cito-stijl] Synoniem van "aardig":', en: '[Cito-style] Synonym of "aardig" (kind):' }, answer: 0, choices: [{ nl: 'vriendelijk', en: 'vriendelijk' }, { nl: 'gemeen', en: 'gemeen' }, { nl: 'luid', en: 'luid' }, { nl: '0', en: '0' }] },
    { type: 'choice', q: { nl: '[Cito-stijl] "Hij ___ gisteren thuisgebleven." (blijven)', en: '[Cito-style] "He ___ home yesterday." (blijven)' }, answer: 2, choices: [{ nl: 'blijft', en: 'blijft' }, { nl: 'blijven', en: 'blijven' }, { nl: 'is', en: 'is' }, { nl: 'bleef', en: 'bleef' }] },
    { type: 'choice', q: { nl: '[Cito-stijl] Juiste spelling:', en: '[Cito-style] Correct spelling:' }, answer: 0, choices: [{ nl: 'academie', en: 'academie' }, { nl: 'akademie', en: 'akademie' }, { nl: 'accademie', en: 'accademie' }, { nl: 'académie', en: 'académie' }] },
    { type: 'choice', q: { nl: '[Cito-stijl] Antoniem van "oud":', en: '[Cito-style] Antonym of "oud" (old):' }, answer: 3, choices: [{ nl: 'groot', en: 'groot' }, { nl: 'lang', en: 'lang' }, { nl: 'traag', en: 'traag' }, { nl: 'nieuw', en: 'nieuw' }] },
    { type: 'choice', q: { nl: '[Cito-stijl] Lees: "De les begint om 8:30 en duurt 45 minuten." Eindtijd?', en: '[Cito-style] Read: "Class starts 8:30 and lasts 45 min." End time?' }, answer: 0, choices: [{ nl: '9:15', en: '9:15' }, { nl: '9:00', en: '9:00' }, { nl: '8:45', en: '8:45' }, { nl: '9:30', en: '9:30' }] },
  ],
  cito_doorstroom: [
    { type: 'choice', q: { nl: 'Hoeveel procent telt rekenen mee voor het doorstroomtoets-advies?', en: 'What percentage does math count for the doorstroomtoets advice?' }, answer: 2, choices: [{ nl: '25%', en: '25%' }, { nl: '30%', en: '30%' }, { nl: '45%', en: '45%' }, { nl: '55%', en: '55%' }] },
    { type: 'choice', q: { nl: 'Hoeveel procent is lezen?', en: 'What percentage is reading?' }, answer: 1, choices: [{ nl: '45%', en: '45%' }, { nl: '30%', en: '30%' }, { nl: '25%', en: '25%' }, { nl: '15%', en: '15%' }] },
    { type: 'choice', q: { nl: 'Taalverzorging telt voor…', en: 'Language care counts for…' }, answer: 0, choices: [{ nl: '25%', en: '25%' }, { nl: '45%', en: '45%' }, { nl: '55%', en: '55%' }, { nl: '10%', en: '10%' }] },
    { type: 'choice', q: { nl: 'Lezen + taalverzorging samen = ? procent', en: 'Reading + language care together = ? percent' }, answer: 3, choices: [{ nl: '45%', en: '45%' }, { nl: '50%', en: '50%' }, { nl: '60%', en: '60%' }, { nl: '55%', en: '55%' }] },
    { type: 'choice', q: { nl: 'Welk toetsadvies hoort bij de hoogste categorie?', en: 'Which test advice is the highest category?' }, answer: 2, choices: [{ nl: 'vmbo bb/kb', en: 'vmbo bb/kb' }, { nl: 'havo/vwo', en: 'havo/vwo' }, { nl: 'vwo', en: 'vwo' }, { nl: 'pro/vmbo bb', en: 'pro/vmbo bb' }] },
    { type: 'choice', q: { nl: 'havo/vwo betekent…', en: 'havo/vwo means…' }, answer: 1, choices: [{ nl: 'alleen vwo', en: 'only vwo' }, { nl: 'tussen havo en vwo in', en: 'between havo and vwo' }, { nl: 'alleen havo', en: 'only havo' }, { nl: 'terug naar groep 7', en: 'back to grade 7' }] },
    { type: 'choice', q: { nl: 'Welk niveau komt na vmbo gl/tl (hoger)?', en: 'Which level comes after vmbo gl/tl (higher)?' }, answer: 0, choices: [{ nl: 'havo', en: 'havo' }, { nl: 'vmbo bb', en: 'vmbo bb' }, { nl: 'groep 6', en: 'grade 6' }, { nl: 'pro', en: 'pro' }] },
    { type: 'choice', q: { nl: 'VWO duurt meestal…', en: 'VWO usually takes…' }, answer: 2, choices: [{ nl: '4 jaar', en: '4 years' }, { nl: '5 jaar', en: '5 years' }, { nl: '6 jaar', en: '6 years' }, { nl: '2 jaar', en: '2 years' }] },
    { type: 'choice', q: { nl: 'De doorstroomtoets is bedoeld om…', en: 'The doorstroomtoets is meant to…' }, answer: 0, choices: [{ nl: 'een hoger niveau te proberen', en: 'try a higher level' }, { nl: 'terug naar groep 7', en: 'back to grade 7' }, { nl: 'sport te meten', en: 'measure sports' }, { nl: 'te tekenen', en: 'to draw' }] },
    { type: 'choice', q: { nl: 'Wanneer is de doorstroomtoets meestal?', en: 'When is the doorstroomtoets usually?' }, answer: 2, choices: [{ nl: 'juli', en: 'July' }, { nl: 'oktober', en: 'October' }, { nl: 'februari–april', en: 'February–April' }, { nl: 'groep 4', en: 'grade 4' }] },
    { type: 'choice', q: { nl: 'Met advies vmbo kun je soms proberen…', en: 'With vmbo advice you can sometimes try…' }, answer: 1, choices: [{ nl: 'kleuterschool', en: 'kindergarten' }, { nl: 'havo', en: 'havo' }, { nl: 'universiteit direct', en: 'university directly' }, { nl: 'niets', en: 'nothing' }] },
    { type: 'choice', q: { nl: 'Na slagen doorstroomtoets…', en: 'After passing doorstroomtoets…' }, answer: 3, choices: [{ nl: 'stop je school', en: 'you quit school' }, { nl: 'ga je naar groep 1', en: 'you go to grade 1' }, { nl: 'hoef je nooit te leren', en: 'never study again' }, { nl: 'mag je hoger niveau proberen (volgens regels)', en: 'you may try higher level (per rules)' }] },
    { type: 'choice', q: { nl: 'Doorstroomtoets is voor leerlingen met…', en: 'Doorstroomtoets is for students with…' }, answer: 0, choices: [{ nl: 'lager advies dan hun doel', en: 'lower advice than their goal' }, { nl: 'alleen vwo-advies', en: 'only vwo advice' }, { nl: 'groep 1', en: 'grade 1' }, { nl: 'vakantie', en: 'holiday' }] },
  ],
  cito_tips: [
    { type: 'choice', q: { nl: 'Wat is slim bij een moeilijke vraag?', en: 'What is smart with a hard question?' }, answer: 2, choices: [{ nl: 'meteen stoppen', en: 'quit immediately' }, { nl: 'alle antwoorden hetzelfde', en: 'all answers the same' }, { nl: 'eerst lezen, dan antwoorden', en: 'read first, then answer' }, { nl: 'niet kijken', en: 'do not look' }] },
    { type: 'choice', q: { nl: 'Als je klaar bent…', en: 'When you are done…' }, answer: 1, choices: [{ nl: 'direct inleveren zonder check', en: 'hand in without checking' }, { nl: 'controleer je antwoorden', en: 'check your answers' }, { nl: 'teken overal op', en: 'draw everywhere' }, { nl: 'slaap', en: 'sleep' }] },
    { type: 'choice', q: { nl: 'Goede voorbereiding is…', en: 'Good preparation is…' }, answer: 0, choices: [{ nl: 'elke dag een beetje oefenen', en: 'practice a little every day' }, { nl: 'de nacht niet slapen', en: 'not sleep the night before' }, { nl: 'niets eten', en: 'eat nothing' }, { nl: 'boeken vergeten', en: 'forget books' }] },
    { type: 'choice', q: { nl: 'Bij meerkeuzevragen…', en: 'With multiple choice…' }, answer: 3, choices: [{ nl: 'kies altijd a', en: 'always pick a' }, { nl: 'laat leeg', en: 'leave blank' }, { nl: 'kies willekeurig', en: 'pick randomly' }, { nl: 'lees alle opties', en: 'read all options' }] },
    { type: 'choice', q: { nl: 'Op de toetsdag…', en: 'On test day…' }, answer: 2, choices: [{ nl: 'te laat komen', en: 'arrive late' }, { nl: 'geen ontbijt', en: 'no breakfast' }, { nl: 'rustig blijven en opletten', en: 'stay calm and focus' }, { nl: 'niet luisteren', en: 'do not listen' }] },
  ],
  cito_oefentoets: [
    { type: 'input', q: { nl: '[Oefentoets] 48 ÷ 6 = ?', en: '[Practice test] 48 ÷ 6 = ?' }, answer: '8' },
    { type: 'choice', q: { nl: '[Oefentoets] 1/2 + 1/4 = ?', en: '[Practice test] 1/2 + 1/4 = ?' }, answer: 2, choices: [{ nl: '2/6', en: '2/6' }, { nl: '1/8', en: '1/8' }, { nl: '3/4', en: '3/4' }, { nl: '2/4', en: '2/4' }] },
    { type: 'choice', q: { nl: '[Oefentoets] "Wij ___ naar het park." (gaan)', en: '[Practice test] "We ___ to the park." (gaan)' }, answer: 0, choices: [{ nl: 'gaan', en: 'gaan' }, { nl: 'gaat', en: 'gaat' }, { nl: 'ging', en: 'ging' }, { nl: 'gegaan', en: 'gegaan' }] },
    { type: 'input', q: { nl: '[Oefentoets] 20% van 150 = ?', en: '[Practice test] 20% of 150 = ?' }, answer: '30' },
    { type: 'choice', q: { nl: '[Oefentoets] Schooladvies helpt bij keuze…', en: '[Practice test] School advice helps choose…' }, answer: 1, choices: [{ nl: 'welk brood', en: 'which bread' }, { nl: 'voortgezet onderwijs', en: 'secondary school' }, { nl: 'kleur shirt', en: 'shirt color' }, { nl: 'huisdier', en: 'pet' }] },
  ],
};

const LEZEN_EXERCISES_EXTRA = {
  korte_teksten: [
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Woensdag is sportdag. Draag gymkleding, witte sokken en gym schoenen zonder zwarte zolen. Haar vast met elastiek. Sieraden thuis laten. Start om 9:15 op het plein."\n\nWaar begint sportdag?',
        en: 'Read the sports day notice.\n\nWhere does sports day start?',
      },
      answer: 2,
      choices: [
        { nl: 'In de klas', en: 'In class' },
        { nl: 'Thuis', en: 'At home' },
        { nl: 'Op het plein', en: 'On the playground' },
        { nl: 'In de winkel', en: 'In the shop' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"De oven voorverwarmen op 180°C. Meng bloem, suiker en eieren. Bak de cake 35 minuten. Laat 10 minuten afkoelen voor je snijdt."\n\nHoe lang bak je de cake?',
        en: 'Read the cake recipe.\n\nHow long do you bake the cake?',
      },
      answer: 0,
      choices: [
        { nl: '35 minuten', en: '35 minutes' },
        { nl: '10 minuten', en: '10 minutes' },
        { nl: '180 minuten', en: '180 minutes' },
        { nl: '1 minuut', en: '1 minute' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Let op: de schoolbel doet het niet vandaag. Lessen beginnen om 8:30 zoals altijd. Groep 8 gaat direct naar lokaal 12 voor een gastles over mediawijsheid."\n\nWaar gaat groep 8 heen?',
        en: 'Read the school notice.\n\nWhere does grade 8 go?',
      },
      answer: 1,
      choices: [
        { nl: 'Naar huis', en: 'Home' },
        { nl: 'Lokaal 12', en: 'Room 12' },
        { nl: 'Sportveld', en: 'Sports field' },
        { nl: 'Kantine', en: 'Canteen' },
      ],
    },
  ],
  lange_teksten: [
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"De Klimaatklas van groep 8 onderzocht afval op het schoolplein. Ze telden drie dagen lang hoeveel plastic flesjes in de prullenbak belandden versus op de grond. Resultaat: 42 flesjes in de bak, 18 op de grond. Daarna maakten ze posters en gaven ze presentaties aan groep 6. De directeur beloofde extra afvalbakken te plaatsen bij de ingang."\n\nHoeveel flesjes lagen op de grond?',
        en: 'Read the climate class investigation.\n\nHow many bottles were on the ground?',
      },
      answer: 3,
      choices: [
        { nl: '42', en: '42' },
        { nl: '60', en: '60' },
        { nl: '3', en: '3' },
        { nl: '18', en: '18' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees het klimaatproject-verhaal.\n\nWat beloofde de directeur?',
        en: 'Read the climate project story.\n\nWhat did the principal promise?',
      },
      answer: 0,
      choices: [
        { nl: 'Extra afvalbakken bij de ingang', en: 'Extra bins at the entrance' },
        { nl: 'Geen school meer', en: 'No more school' },
        { nl: 'Minder huiswerk', en: 'Less homework' },
        { nl: 'Gratis ijs', en: 'Free ice cream' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Ravi was nerveus voor zijn sollicitatie op het schoolkoor, al was het geen echte baan maar een auditie. Hij oefende elke avond een lied en liet zijn zus meeluisteren. Op de auditie trilde zijn stem in het begin, maar na de eerste zin voelde hij zich zekerder. De docent muziek knikte en zei dat hij volgende week mag starten. Ravi leerde dat oefenen helpt, ook als je bang bent."\n\nWanneer mag Ravi starten?',
        en: 'Read about Ravi\'s choir audition.\n\nWhen may Ravi start?',
      },
      answer: 2,
      choices: [
        { nl: 'Direct na de auditie', en: 'Right after the audition' },
        { nl: 'Over een jaar', en: 'In a year' },
        { nl: 'Volgende week', en: 'Next week' },
        { nl: 'Nooit', en: 'Never' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Historische wandeling door Dordrecht: start bij het Grote Kerkhof om 10:00. Gids vertelt over de Sint-Elisabethbrug en het stadskasteel. Route duurt 90 minuten. Neem water en comfortabele schoenen mee. Bij regen gaat de wandeling door onder de markthal."\n\nHoe lang duurt de route?',
        en: 'Read the historical walk info.\n\nHow long does the route take?',
      },
      answer: 1,
      choices: [
        { nl: '30 minuten', en: '30 minutes' },
        { nl: '90 minuten', en: '90 minutes' },
        { nl: '10 minuten', en: '10 minutes' },
        { nl: 'Hele dag', en: 'All day' },
      ],
    },
  ],
  nieuws: [
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Basisscholen krijgen extra subsidie voor digitale lesmiddelen. Scholen kunnen tablets lenen voor groep 7 en 8. Leraren volgen training om veilig online te werken. Ouders ontvangen een folder met tips over schermtijd en privacy."\n\nVoor welke groepen zijn tablets bedoeld?',
        en: 'Read about digital learning subsidy.\n\nFor which grades are tablets intended?',
      },
      answer: 0,
      choices: [
        { nl: 'Groep 7 en 8', en: 'Grade 7 and 8' },
        { nl: 'Groep 1', en: 'Grade 1' },
        { nl: 'Alleen leerkrachten', en: 'Teachers only' },
        { nl: 'Ouders', en: 'Parents' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Recordtemperatuur gemeten: 34 graden in Limburg. GGD adviseert veel water te drinken, hoed op en tussen 12:00–15:00 niet sporten in de zon. Scholen mogen extra pauzes nemen en ramen openzetten."\n\nWat adviseert de GGD tussen 12:00 en 15:00?',
        en: 'Read the heat record news.\n\nWhat does the health service advise between 12:00 and 15:00?',
      },
      answer: 3,
      choices: [
        { nl: 'Extra sporten', en: 'Extra sports' },
        { nl: 'School sluiten', en: 'Close school' },
        { nl: 'Geen water drinken', en: 'Do not drink water' },
        { nl: 'Niet sporten in de zon', en: 'Do not sport in the sun' },
      ],
    },
    {
      type: 'choice',
      q: {
        nl: 'Lees:\n\n"Nieuwe regels voor de fiets: kinderen tot 14 moeten een helm dragen bij lesfietsen op openbare weg. Scholen organiseren helmacties met korting. Doel is minder hoofdletsel bij valpartijen."\n\nTot welke leeftijd geldt de helmplicht?',
        en: 'Read the bike helmet news.\n\nUp to what age does the helmet rule apply?',
      },
      answer: 1,
      choices: [
        { nl: 'Tot 8 jaar', en: 'Up to 8' },
        { nl: 'Tot 14 jaar', en: 'Up to 14' },
        { nl: 'Tot 18 jaar', en: 'Up to 18' },
        { nl: 'Alleen volwassenen', en: 'Adults only' },
      ],
    },
  ],
};

(function mergeExtraExercises() {
  if (typeof MATH_EXERCISES === 'undefined') return;
  for (const [topic, items] of Object.entries(MATH_EXERCISES_EXTRA)) {
    if (MATH_EXERCISES[topic]) MATH_EXERCISES[topic].push(...items);
  }
  if (typeof TAAL_EXERCISES !== 'undefined') {
    for (const [topic, items] of Object.entries(TAAL_EXERCISES_EXTRA)) {
      if (TAAL_EXERCISES[topic]) TAAL_EXERCISES[topic].push(...items);
    }
  }
  if (typeof CITO_EXERCISES !== 'undefined') {
    for (const [topic, items] of Object.entries(CITO_EXERCISES_EXTRA)) {
      if (CITO_EXERCISES[topic]) CITO_EXERCISES[topic].push(...items);
    }
  }
  if (typeof LEZEN_EXERCISES !== 'undefined') {
    for (const [topic, items] of Object.entries(LEZEN_EXERCISES_EXTRA)) {
      if (LEZEN_EXERCISES[topic]) LEZEN_EXERCISES[topic].push(...items);
    }
  }
})();
