const FDBS_CENTRE_ADDRESSES = {
  'CRTS Timișoara':'Str. Martir Marius Ciopec nr. 1',
  'CTS Sălaj':'Str. Simion Bărnuțiu nr. 45',
  'CTS Vrancea':'Str. Comisia Centrală nr. 82A',
  'CTS Vâlcea':'Calea lui Traian nr. 138, bl. D3',
  'CTS Tulcea':'Str. Alunișului nr. 15',
  'CTS Teleorman':'Str. Mihăiță Filipescu nr. 12–14',
  'CTS Mureș':'Str. Molter Károly nr. 2',
  'CTS Suceava':'Bd. 1 Mai nr. 11',
  'CTS Ialomița':'Str. Răzoare nr. 3',
  'CTS Sibiu':'Bd. Corneliu Coposu nr. 2–4',
  'CTS Satu Mare':'Str. Careiului nr. 26',
  'CTS Caraș-Severin':'Str. I. L. Caragiale nr. 1',
  'CTS Prahova':'Șoseaua Vestului nr. 24A',
  'CTS Argeș':'Str. Negru Vodă nr. 43',
  'CTS Neamț':'Bd. Traian nr. 5',
  'CTS Petroșani':'Str. 1 Decembrie 1918 nr. 137A, Policlinica Stomatologică, et. II',
  'CTS Bihor':'Str. Louis Pasteur nr. 30',
  'CTS Olt':'Str. Ecaterina Teodoroiu nr. 28',
  'CTS Mehedinți':'Str. Topolniței nr. 6A',
  'CTS Iași':'Str. Nicolae Bălcescu nr. 21',
  'CTS Hunedoara':'Policlinica Spitalului Municipal Hunedoara et.2, Strada Victoriei nr. 14',
  'CTS Harghita':'Aleea Avântului nr. 1',
  'CTS Covasna':'Str. Bánki Donát nr. 15',
  'CTS Gorj':'Str. 22 Decembrie 1989 nr. 28',
  'CTS Giurgiu':'Șos. Alexandriei nr. 7–9',
  'CRTS Galați':'Str. Regiment 11 Siret nr. 48A',
  'CTS Deva':'Str. 22 Decembrie, bl. D1, parter',
  'CTS Dâmbovița':'Str. I. C. Brătianu nr. 4',
  'CRTS Constanța':'Str. Nicolae Iorga nr. 85',
  'CRTS Cluj':'Str. Nicolae Bălcescu nr. 18',
  'CTS Călărași':'Str. Bărăganului nr. 1',
  'CTS Buzău':'Str. Horticolei nr. 54B',
  'CTS Brașov':'Str. Dr. Victor Babeș nr. 21',
  'CTS Brăila':'Str. Radu Câmpiniu nr. 25',
  'CTS Botoșani':'Str. Arhimandrit Marchian nr. 9',
  'CTS Bistrița':'Bd. Nicolae Bălcescu nr. 11A',
  'CTS Vaslui':'Str. Mihail Kogălniceanu nr. 11',
  'CTS Maramureș':'Str. George Coșbuc nr. 20/C',
  'CTS Bacău':'Str. Mărășești nr. 22',
  'CTS Arad':'Str. Andrenyi Károly nr. 25–29',
  'CTS Alba':'Bd. Revoluției 1989 nr. 23',
  'CRTS Dolj':'Str. Tabaci nr. 1',
  'CTS Câmpulung':'Str. Poenaru Bordea nr. 12',
  'CTS București':'Str. Dr. Constantin Caracaș nr. 2–8',
  'CTS MApN — Spitalul Militar':'Calea Plevnei nr. 134',
  'Spitalul Universitar':'Splaiul Independenței nr. 169',
  'Spitalul Clinic „Prof. Dr. D. Gerota”':'Str. Vasile Vasilievici Stroescu nr. 29–31',
  'Spitalul Clinic de Urgență (Floreasca)':'Calea Floreasca nr. 8, Intrarea C, București'
};

const FDBS_CENTRE_NOTES = {
  'CTS Gorj': ["CTS Gorj efectuează colecte mobile cu un minimum de 25-30 donatori anunțați.","Perioada minimă între 2 donări de sânge total este de 72 de zile calendaristice pentru bărbați și 92 de zile calendaristice pentru femei.","Donatorii de peste 50 ani trebuie să prezinte: EKG + adeverință de la medicul de familie că nu sunt luați în evidență cu boli cronice.",'<span class="holiday-schedule">Program de sărbători: 8 ianuarie: închis.</span>'],
  'CTS Covasna': ['Centrul realizează colecte mobile la Târgu Secuiesc în ultima miercuri a fiecărei luni, cu excepția lunilor de vară, dar și la Întorsura Buzăului, Barcani și Covasna.', 'Perioada minimă între două donări de sânge este de 3 luni, iar donatorii cu vârsta peste 50 de ani trebuie să aducă o adeverință de la medicul de familie.'],
  'CTS Harghita': ['Perioada minimă dintre două donări de sânge este de 80 de zile. Bărbații pot dona de maximum 4 ori pe an, iar femeile de maximum 3.', 'Centrul face colecte mobile în Odorheiul Secuiesc, în clădirea policlinicii, în fiecare marți (8:00-12:00 sau ultimul donator) și în fiecare primă și a treia miercuri din lună în Gheorgheni (8:00 - 11:00), în vechea clădire a policlinicii.'],
  'CTS Arad': ['Donatorii de peste 50 de ani trebuie să aducă o adeverință de la medicul de familie înainte de prima donare.', 'Centrul organizează colecte mobile pentru minimum 20 de donatori înscriși.', 'Donatorii bărbați trebuie să aștepte minimum 75 de zile între donările de sânge întreg, iar femeile minimum 92 de zile.'],
  'CTS Alba': ['Donatorii trebuie să prezinte anual o adeverință de la medicul de familie privind starea de sănătate.', 'Perioada minimă între 2 donări de sânge este de 73 de zile pentru bărbați și 92 de zile pentru femei.', '<span class="holiday-schedule">Program de sărbători: 31 decembrie, 4, 5 și 8 ianuarie: deschis.</span>'],
  'CRTS Cluj': ['Centrul realizează colecte mobile în perioada în care nu e o parte importantă a personalului în concediu de odihnă. Donatorii de peste 50 de ani trebuie să aducă o adeverință de la medicul de familie.', 'Perioada minimă între 2 donări de sânge este de 73 de zile pentru bărbați și 92 de zile pentru femei.'],
  'CRTS Galați': ['Perioada minimă între 2 donări de sânge este de 73 de zile pentru bărbați și 92 de zile pentru femei.'],
  'CTS Vâlcea': ['Perioada minimă între 2 donări de sânge este de 75 de zile pentru bărbați și 92 de zile pentru femei.'],
  'CTS Bihor': ['Donatorii cu vârsta peste 50 de ani trebuie să aducă anual o adeverință de la medicul de familie.', 'Donatorii de peste 60 de ani pot continua să doneze dacă donează minimum o dată la 6 luni.', 'Perioada minimă între 2 donări de sânge este de 70 de zile pentru bărbați și 90 de zile pentru femei.', '<span class="holiday-schedule">Program de sărbători: 8 ianuarie: închis.</span>'],
  'CTS Mehedinți': ['Donatorii noi sunt invitați la centru înainte de ora 11. Donatorii de peste 50 de ani trebuie să aducă o adeverință de la medicul cardiolog.', "Donatoarele trebuie să aibă masa corporală între 55 și 100 de kg, iar donatorii între 60 și 110 kg."],
  'CRTS Timișoara': [
    'CRTS Timișoara recomandă 73 de zile între donări pentru bărbați și 92 de zile pentru femei, dar acceptă și minimul prevăzut de lege, de 56 de zile (8 săptămâni).',
    'Persoanele de peste 50 de ani aflate la prima donare trebuie să aducă o adeverință de la medicul de familie care să ateste că nu suferă de o afecțiune cronică.',
    'Se pot face colecte mobile pentru minimum 45 de donatori: Dr. Cojan — <button class="phone-reveal" type="button" data-phone-reveal aria-expanded="false" aria-controls="timisoara-mobile-phone">Arată numărul</button><span class="phone-value" id="timisoara-mobile-phone" hidden><a href="tel:+40721502238">0721.502.238</a></span>',
    '<span class="holiday-schedule">Program de sărbători: 31 decembrie: 07:30–13:00.</span>'
  ],
  'CTS Brașov': [
    '<span class="centre-note">Donatorii care au împlinit 50 de ani trebuie să aducă o adeverință de la medicul de familie în care să apară și antecedentele personale patologice, precum și eventualele tratamente.</span>',
    '<span class="centre-note">Persoanele aflate la prima donare trebuie să nu fi împlinit 55 de ani.</span>',
    '<span class="centre-note">Perioada minimă între 2 donări de sânge este de 74 de zile pentru bărbați și 92 de zile pentru femei.</span>',
    '<span class="holiday-schedule">Program de sărbători: 24 și 31 decembrie: 07:00–10:30.</span>'
  ],
  'CTS Mureș': [
    '<span class="holiday-schedule">Program de sărbători: 24 și 31 decembrie: 07:30–11:00.</span>'
  ],
  'CRTS Dolj': [
    '<span class="holiday-schedule">Program de sărbători: 24 și 31 decembrie: 07:30–11:30.</span>'
  ],
  'CTS Sibiu': [
    'Număr de contact: 0369.437.127<br>Centrul face și colecte mobile, pentru minimum 50 de donatori înscriși.',
    '<span class="holiday-schedule">Program de sărbători: 31 decembrie, 4, 5 și 8 ianuarie: program normal.</span>'
  ],
  'CRTS Constanța': [
    'CRTS Constanța recomandă 75 de zile între donări pentru bărbați și 92 de zile pentru femei, dar acceptă și minimul prevăzut de lege, de 56 de zile (8 săptămâni).',
    'Se donează cu programare în Donorium, fără programare sau cu programare telefonică la numărul 0774665815, între 12:30 și 14:30, de luni până vineri.',
    'Centrul organizează colecte mobile pentru minimum 40 de donatori. Detalii la <a href="tel:0241616035">0241616035</a> sau prin e-mail la <a href="mailto:crts_constanta@yahoo.com">crts_constanta@yahoo.com</a>.',
    '<span class="holiday-schedule">Program de sărbători: 31 decembrie: 07:30–12:00.</span>'
  ],
  'CTS Hunedoara': [
    'Centrul primește și donatori programați și neprogramați, având prioritate cei dintâi.',
    'Donatorii de peste 50 de ani aflați la prima donare trebuie să aducă o scrisoare medicală de la medicul cardiolog.'
  ],
  'CTS Sălaj': ['<span class="holiday-schedule">Program de sărbători: 31 decembrie: 07:30–10:00.</span>'],
  'CTS Vaslui': ['<span class="holiday-schedule">Program de sărbători: 31 decembrie: 07:30–10:00.</span>'],
  'CTS Teleorman': ['<span class="holiday-schedule">Program de sărbători: 31 decembrie: 07:30–11:00.</span>'],
  'CTS Maramureș': ['<span class="holiday-schedule">Program de sărbători: 31 decembrie: 07:30–12:00; 8 ianuarie: deschis.</span>'],
  'CTS Argeș': ['<span class="holiday-schedule">Program de sărbători: 31 decembrie: doar un număr limitat de donatori fidelizați, fără donatori noi.</span>'],
  'Spitalul Universitar': ['<span class="holiday-schedule">Program de sărbători: 31 decembrie, 4 și 5 ianuarie: program normal; 8 ianuarie: închis.</span>'],
  'Spitalul Clinic „Prof. Dr. D. Gerota”': ['<span class="holiday-schedule">Program de sărbători: 31 decembrie, 4 și 5 ianuarie: program normal; 8 ianuarie: închis.</span>'],
  'Spitalul Clinic de Urgență (Floreasca)': ['<span class="holiday-schedule">Program de sărbători: 31 decembrie, 4 și 5 ianuarie: program normal; 8 ianuarie: închis.</span>'],
  'CTS București': ['<span class="holiday-schedule">Program de sărbători: 31 decembrie, 4, 5 și 8 ianuarie: program normal.</span>'],
  'CTS Satu Mare': ['<span class="holiday-schedule">Program de sărbători: 31 decembrie, 4, 5 și 8 ianuarie: program normal.</span>'],
  'CTS Giurgiu': ['<span class="holiday-schedule">Program de sărbători: 31 decembrie, 4, 5 și 8 ianuarie: deschis.</span>'],
  'CTS Prahova': ['<span class="holiday-schedule">Program de sărbători: 1 ianuarie: închis.</span>'],
  'CTS Suceava': ['<span class="holiday-schedule">Program de sărbători: 1 ianuarie: închis.</span>']
};

/* Sezonul programului de sărbători. După data „until”, notele .holiday-schedule, secțiunea de pe /centre/ și titlurile dispar automat.
   Pentru anul următor: actualizează notele „Program de sărbători” de mai sus, câmpurile de aici și traducerile din i18n/. */
const FDBS_HOLIDAY_SEASON = {
  year: 2026,
  until: '2027-01-08',
  heading: 'Program de sărbători la centrele de transfuzie: Crăciun 2026 și Anul Nou 2027',
  closed: 'Toate centrele din țară sunt închise în zilele de sărbătoare națională: 25 și 26 decembrie, 1, 2, 6 și 7 ianuarie.',
  others: 'Pentru celelalte centre nu avem un program special confirmat. Verifică înainte de deplasare.'
};
if (new Date() > new Date(`${FDBS_HOLIDAY_SEASON.until}T23:59:59+02:00`)) {
  for (const name of Object.keys(FDBS_CENTRE_NOTES)) FDBS_CENTRE_NOTES[name] = FDBS_CENTRE_NOTES[name].filter(note => !note.includes('holiday-schedule'));
}

/* Note afișate doar în versiunea în engleză a site-ului. Se scriu direct în engleză. */
const FDBS_CENTRE_NOTES_EN = {
  'Spitalul Universitar': [
    'Foreign donors are accepted but must understand basic Romanian, at least A2/B1, to fill in the questionnaire, which is in Romanian.'
  ]
};

/* Cum se poate dona la fiecare centru. Completează doar ce este confirmat; câmpurile lipsă nu se afișează.
   walkIn: true = primește donatori fără programare, false = doar cu programare.
   collectionPoint: true = punct de colectă (spital), nu centru de transfuzie.
   walkInNote: text propriu sub „Poți veni fără programare” (înlocuiește textul standard).
   donorium / bloodochallenge: DONORIUM / BLOODOCHALLENGE (sau un link anume pentru centru).
   phone: { number, extension, hours } pentru programări telefonice. */
/* Linkurile se aleg după sistemul de operare: Android → Google Play, iPhone/iPad → App Store, altfel site-ul aplicației. */
const DONORIUM = { web: 'https://donorium.ro/#descarca', android: 'https://play.google.com/store/apps/details?id=ro.donorium.app', ios: 'https://apps.apple.com/ro/app/donorium/id1444729150' };
const BLOODOCHALLENGE = { web: 'https://bloodochallenge.com/', android: 'https://play.google.com/store/apps/details?id=com.fourgirlsforchange.bloodochallenge', ios: 'https://apps.apple.com/ro/app/bloodochallenge/id1543200460' };
const FDBS_CENTRE_BOOKING = {
  'CRTS Cluj': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CRTS Constanța': { walkIn: true, donorium: DONORIUM, phone: { number: '0774.665.815', hours: 'Luni–Vineri, 12:30–14:30' } },
  'CRTS Dolj': { walkIn: true, donorium: DONORIUM },
  'CRTS Galați': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CRTS Timișoara': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Alba': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Arad': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Argeș': { walkIn: false, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Bacău': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Bihor': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Bistrița': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Botoșani': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Brașov': { walkIn: true, walkInNote: 'în timpul programului centrului dacă ai donat în ultimele 12 luni.', donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Brăila': { walkIn: true },
  'CTS București': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Buzău': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Caraș-Severin': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Covasna': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Câmpulung': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Călărași': { walkIn: true },
  'CTS Deva': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Dâmbovița': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Giurgiu': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Gorj': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Harghita': { walkIn: true },
  'CTS Hunedoara': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Ialomița': { walkIn: true },
  'CTS Iași': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS MApN — Spitalul Militar': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Maramureș': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Mehedinți': { walkIn: true, donorium: DONORIUM },
  'CTS Mureș': { walkIn: true, donorium: DONORIUM },
  'CTS Neamț': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Olt': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Petroșani': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Prahova': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Satu Mare': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Sibiu': { walkIn: false, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Suceava': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Sălaj': { walkIn: true, bloodochallenge: BLOODOCHALLENGE },
  'CTS Teleorman': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Tulcea': { walkIn: true, donorium: DONORIUM },
  'CTS Vaslui': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'CTS Vrancea': { walkIn: true, donorium: DONORIUM },
  'CTS Vâlcea': { walkIn: true, donorium: DONORIUM, bloodochallenge: BLOODOCHALLENGE },
  'Spitalul Clinic de Urgență (Floreasca)': { walkIn: true, collectionPoint: true },
  'Spitalul Universitar': { walkIn: true, collectionPoint: true },
  'Spitalul Clinic „Prof. Dr. D. Gerota”': { walkIn: true, collectionPoint: true, phone: { number: '021.303.7080', extension: '28180' } }
};

window.FDBS_DATA = {
  holidaySeason: FDBS_HOLIDAY_SEASON,
  centres: [
    ['CRTS Timișoara','Timișoara','Timiș','45.737144','21.240118','07:30–13:30'],['CTS Sălaj','Zalău','Sălaj','47.195311','23.045391','07:30–12:00'],['CTS Vrancea','Focșani','Vrancea','45.705036','27.193296','L–J 08:00–13:00 · V 08:00–12:00'],['CTS Vâlcea','Râmnicu Vâlcea','Vâlcea','45.107872','24.363859','07:30–12:00'],['CTS Tulcea','Tulcea','Tulcea','45.177656','28.782682','07:30–11:00'],['CTS Teleorman','Alexandria','Teleorman','43.970303','25.332887','07:30–13:30'],['CTS Mureș','Târgu Mureș','Mureș','46.560582','24.583088','07:30–13:00'],['CTS Suceava','Suceava','Suceava','47.638604','26.240790','07:30–12:00'],['CTS Ialomița','Slobozia','Ialomița','44.567967','27.357847','08:00–13:00'],['CTS Sibiu','Sibiu','Sibiu','45.794567','24.159404','07:30–13:00'],
    ['CTS Satu Mare','Satu Mare','Satu Mare','47.783298','22.857931','07:30–12:00'],['CTS Caraș-Severin','Reșița','Caraș-Severin','45.290125','21.885734','08:00–13:00'],['CTS Prahova','Ploiești','Prahova','44.941406','25.993446','07:30–12:30'],['CTS Argeș','Pitești','Argeș','44.864053','24.859410','08:00–13:00'],['CTS Neamț','Piatra Neamț','Neamț','46.925872','26.371716','07:00–12:30'],['CTS Petroșani','Petroșani','Hunedoara','45.411485','23.375486','08:00–11:00'],['CTS Bihor','Oradea','Bihor','47.064358','21.945036','07:30–13:00'],['CTS Olt','Slatina','Olt','44.424562','24.373993','08:30–12:30'],['CTS Mehedinți','Drobeta-Turnu Severin','Mehedinți','44.630752','22.673040','07:00–12:00'],['CTS Iași','Iași','Iași','47.169666','27.580380','07:30–13:30'],['CTS Hunedoara','Hunedoara','Hunedoara','45.749928','22.907494','08:00–12:45'],
    ['CTS Harghita','Miercurea Ciuc','Harghita','46.3539207','25.806833','07:30–11:30'],['CTS Covasna','Sfântu Gheorghe','Covasna','45.861377','25.787716','08:00–12:00'],['CTS Gorj','Târgu Jiu','Gorj','45.032880','23.274310','08:00–12:00'],['CTS Giurgiu','Giurgiu','Giurgiu','43.894500','25.957210','07:30–13:00'],['CRTS Galați','Galați','Galați','45.426275','28.036627','L–J 08:00–13:00 · V 08:00–12:00'],['CTS Deva','Deva','Hunedoara','45.874536','22.907132','08:00–13:00'],['CTS Dâmbovița','Târgoviște','Dâmbovița','44.919720','25.456603','07:30–13:30'],['CRTS Constanța','Constanța','Constanța','44.186626','28.641157','07:30–13:30'],['CRTS Cluj','Cluj-Napoca','Cluj','46.775749','23.597750','07:30–13:30'],['CTS Călărași','Călărași','Călărași','44.206472','27.316847','08:00–12:00'],['CTS Buzău','Buzău','Buzău','45.146428','26.849871','07:30–13:30'],['CTS Brașov','Brașov','Brașov','45.651391','25.599072','Luni–Joi 07:00–12:00 · Vineri 07:00–11:30'],
    ['CTS Brăila','Brăila','Brăila','45.269659','27.967396','07:30–11:00'],['CTS Botoșani','Botoșani','Botoșani','47.741933','26.661595','07:30–11:30'],['CTS Bistrița','Bistrița','Bistrița-Năsăud','47.1294692','24.4845508','07:30–13:00'],['CTS Vaslui','Bârlad','Vaslui','46.232090','27.666587','07:30–12:30'],['CTS Maramureș','Baia Mare','Maramureș','47.657672','23.559924','07:30–13:00'],['CTS Bacău','Bacău','Bacău','46.559074','26.910925','07:30–12:30'],['CTS Arad','Arad','Arad','46.182743','21.306915','07:30–13:30'],['CTS Alba','Alba Iulia','Alba','46.072273','23.554879','07:30–11:00'],['CRTS Dolj','Craiova','Dolj','44.305912','23.791097','07:30–13:30'],['CTS Câmpulung','Câmpulung Muscel','Argeș','45.2753549','25.0461083',''],
    ['CTS București','București','București','44.453758','26.079757','07:30–13:30'],['CTS MApN — Spitalul Militar','București','București','44.442995','26.073507','07:00–12:00'],['Spitalul Universitar','București','București','44.436055','26.072064','08:00–12:20'],['Spitalul Clinic „Prof. Dr. D. Gerota”','București','București','44.440621','26.123954','08:30–12:00'],['Spitalul Clinic de Urgență (Floreasca)','București','București','44.453964','26.101041','07:30–12:00']
  ].map((x,i)=>({id:i,name:x[0],city:x[1],county:x[2],lat:+x[3],lng:+x[4],hours:x[5],days:'Luni–Vineri',secondaryPhone:x[0]==='CTS Gorj'?'0774.665.887':'',phone:x[0]==='CTS Gorj'?'0353.414.174':x[0]==='CTS Covasna'?'0267.311.980':x[0]==='CTS Harghita'?'0366.401.521':'',email:'',address:FDBS_CENTRE_ADDRESSES[x[0]]||'Adresă editabilă în CMS',notes:FDBS_CENTRE_NOTES[x[0]]||[],notesEn:FDBS_CENTRE_NOTES_EN[x[0]]||[],booking:FDBS_CENTRE_BOOKING[x[0]]||null,apheresisBooking:x[0]==='CTS București'?{text:'Donatorii fidelizați pot face programări pentru citafereză la numărul',phone:'0787.522.150'}:null,verified:x[5]?'FDBS confirmat':'De completat',active:true})),
  faqs: [
    ['Pot să donez?','Cine poate dona sânge?','În general, poți dona dacă ai între 18 și 60 de ani, cântărești între 50 și 130 kg, ești într-o stare bună de sănătate și îndeplinești criteriile medicale. Decizia finală aparține medicului care face triajul.','eligibilitate varsta greutate'],
    ['Pot să donez?','Am sub 50 kg. Pot dona o cantitate mai mică?','Nu. În România se recoltează o cantitate standard de aproximativ 450 ml.','greutate kilograme'],
    ['Pot să donez?','Pot dona după un tatuaj sau piercing?','Trebuie să treacă minimum 6 luni după un tatuaj sau piercing.','tatuaj tattoo piercing'],
    ['Pot să donez?','Pot dona dacă sunt la menstruație?','Nu dona în timpul menstruației sau în primele 5 zile după terminarea acesteia.','menstruatie ciclu'],
    ['Pot să donez?','Cât timp după naștere nu pot dona?','Donarea se amână 12 luni dacă nu alăptezi. Dacă alăptezi, perioada se extinde până la 18 luni după naștere.','nastere alaptare sarcina'],
    ['Pot să donez?','Iau medicamente. Pot dona?','Depinde de medicament și de motivul tratamentului. Spune întotdeauna medicului de la triaj ce tratament urmezi sau ai urmat recent.','pastile medicamente tratament'],
    ['Înainte de donare','Pot să mănânc înainte să donez?','DA! Donarea nu se face pe nemâncate. Mănâncă ceva consistent, dar evită mâncarea excesiv de bogată în grăsimi (avocado, înghețată, slănină etc).','mancare mic dejun grasimi'],
    ['Înainte de donare','Pot consuma alcool înainte de donare?','Nu consuma alcool în cele 48 de ore înainte de donare.','alcool bautura'],
    ['La centrul de transfuzie','Ce documente trebuie să am la mine?','Ai nevoie de un document de identitate valabil. Dacă ai carnet de donator, ia-l și pe acesta.','buletin acte identitate'],
    ['Donarea propriu-zisă','Cât sânge se recoltează?','La o donare de sânge total se recoltează aproximativ 450 ml.','cantitate ml'],
    ['Donarea propriu-zisă','Cât durează recoltarea?','Recoltarea propriu-zisă durează în jur de 7–10 minute. Întreaga vizită durează mai mult, și variază funcție de aglomerația din centru din ziua donării.','durata timp'],
    ['După donare','Ce fac dacă amețesc?','Așază-te sau întinde-te, preferabil cu picioarele ridicate, până când senzația dispare. Dacă ești încă în centru, anunță personalul.','ameteala lesin'],
    ['Cât de des pot dona?','Cât trebuie să aștept între două donări?','Termenul minim legal între 2 donări de sânge întreg este de 56 de zile (8 săptămâni) atât pentru bărbaţi, cât şi pentru femei. Toate centrele însă recomandă un minimum de 75 de zile între donări pentru bărbați și 92 de zile pentru femei, iar unele centre chiar impun aceste limite.<br><br>Durata minimă între două <a class="faq-inline-link" href="#faq-ce-este-afereza" data-faq-target="ce-este-afereza">plasmafereze</a> este de 14 zile, iar durata minimă între 2 <a class="faq-inline-link" href="#faq-ce-este-afereza" data-faq-target="ce-este-afereza">citafereze</a> este de 28 de zile.<br><br>Este bine să ştii că bărbaţii pot dona sânge de maximum 5 ori/an, iar femeile de maximum 4 ori/an.','frecventa interval plasmafereza citafereza afereza'],
    ['Cât de des pot dona?','Ce este afereza?','Este procedura de donare prin care este extras sânge din brațul donatorului, sângele este filtrat reținându-se doar plasma (plasmafereză) sau trombocitele (citafereză), restul componentelor sanguine fiind reintroduse în donator.<br><br>Pentru că implică acest proces, este o procedură de durată mai mare, 45-50 de minute.','afereza plasmafereza citafereza'],
    ['Drepturile donatorului','Ce beneficii primesc după o donare?','Pentru fiecare donare efectivă: un card preîncărcat cu 280 lei, o zi liberă în ziua donării și o adeverință pentru reducere de 50% la abonamentul de transport în comun, pentru o lună.','280 lei card zi libera beneficii'],
    ['Analize și grupa sanguină','Nu-mi știu grupa sanguină. Pot dona?','Da. Grupa sanguină este determinată în cadrul procesului de donare.','grupa rh analize'],
    ['Drepturile donatorului','Ziua liberă primită după donare este plătită?','Legea nu menționează că ziua liberă este plătită, deci nu obligă angajatorii să o plătească, dar practica majorității angajatorilor include și plata ei.','zi libera platita salariu angajator beneficii']
  ].map((x,i)=>({id:i,category:x[0],question:x[1],answer:x[2],keywords:x[3],order:i,related_page:'',legal_source:[10,11,15].includes(i)?'':[7,14,16].includes(i)?'HG 1364/2006':'Norme aplicare 282 (OMS 1193/2007)'})),
  homeHeroImages: window.FDBS_IMAGE_POOLS?.hero||[],
  gallery: [
    ['1996–2000','Începuturile FDBS','Primele inițiative pentru promovarea donării benevole.'],['2001–2004','O comunitate în creștere','Informare și mobilizare în jurul donării regulate.'],['2005–2009','Campanii și parteneriate','FDBS ajunge la mai mulți donatori și comunități.'],['2010–2014','Proiecte naționale','Experiența donatorului intră tot mai mult în centrul activității.'],['2015–2019','Instrumente noi','Inițiative digitale și comunități active de donatori.'],['2020–prezent','Donorium și criterii actualizate','Peste 240.000 de utilizatori Donorium și demersuri pentru criterii bazate pe dovezi.']
  ]
};

/* Centrele din caseta de pe /centre/: cele cu orar schimbat sau închise într-o zi lucrătoare. „Program normal”, „deschis” și 1 ianuarie apar doar pe pagina centrului. */
window.FDBS_DATA.holidayChange = c => (c.notes || []).some(n => n.includes('holiday-schedule') && /decembrie: (\d|doar)|(?<!\d)8 ianuarie: închis/.test(n));

/* Titlul din căutări și descrierea pentru paginile orașelor. Folosite de app.js și de generate-seo.cjs. */
window.FDBS_CITY_SEO = function (centres) {
  const city = centres[0].city, season = window.FDBS_DATA.holidaySeason;
  const holiday = c => (c.notes || []).map(n => n.replace(/<[^>]*>/g, '').match(/^Program de sărbători: (.+?)\.?$/)?.[1]).find(Boolean) || '';
  const bookable = c => Boolean(c.booking && (c.booking.donorium || c.booking.bloodochallenge || c.booking.phone));
  const hours = c => !c.hours ? '' : /^\d{2}:\d{2}/.test(c.hours) ? `${c.days}, ${c.hours}` : c.hours;
  const suffix = centres.some(c => holiday(c).includes('decembrie')) ? `program de sărbători ${season.year}` : !centres.some(hours) ? 'adresă și programare' : centres.some(bookable) ? 'program și programare' : 'program și adresă';
  const title = `Donare de sânge în ${city}: ${suffix} — FDBS`;
  if (centres.length > 1) return { title, description: `Unde poți dona sânge în ${city}: ${centres.length} locuri, cu adrese, program și programare. ${centres.map(c => c.name).join(', ')}.` };
  const c = centres[0], walkIn = c.booking?.walkIn === false ? ' Doar cu programare.' : c.booking?.walkIn && !c.booking.walkInNote ? ' Poți dona și fără programare.' : '';
  return { title, description: `Centrul de transfuzii din ${city} (${c.name}): ${c.address}.${hours(c) ? ` Program: ${hours(c)}.` : ''}${holiday(c) ? ` Program de sărbători: ${holiday(c)}.` : ''}${walkIn}` };
};
