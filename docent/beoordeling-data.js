window.MCCRubric = {
  "schemaVersion": "ictmcc-rubric-content-v1",
  "title": "ICTMCC · Observatieformulier",
  "subtitle": "Formatieve feedback · waarneming, begeleiding en volgende stap",
  "defaultLevel": "",
  "unselectedLabel": "Nog geen keuze",
  "intro": {
    "title": "Beoordeel wat je ziet en hoort",
    "paragraphs": [
      "Observeer een afgesproken oefencontact of oefendienst. Noteer concreet gedrag en de begeleiding die daarvoor nodig was. Gebruik het ticket of dienstverslag als aanvulling op je eigen waarneming.",
      "Zelfstandig werken betekent ook op tijd een bevoegde collega inschakelen. De SLA raadplegen, een gerichte vraag stellen of hulp vragen verlaagt het niveau niet automatisch."
    ],
    "steps": [
      "Spreek vooraf af welk gedrag je gaat observeren.",
      "Kies per criterium het passende begeleidingsniveau en noteer een voorbeeld.",
      "Kies Niet geobserveerd als de situatie geen bruikbaar bewijs opleverde.",
      "Bespreek één sterk punt en één concrete volgende leerstap."
    ],
    "assessmentNote": "Dit formulier berekent geen cijfer of automatische uitslag. Een ingevuld ticketveld, veel afgeronde tickets of weinig hints bewijzen op zichzelf geen goede uitvoering.",
    "privacyNote": "Gebruik fictieve melders en oefencasussen. Noteer alleen leerlinggegevens die nodig zijn voor begeleiding. Wachtwoorden, MFA-codes en onnodige privégegevens horen ook niet in dit formulier.",
    "exampleNote": "Alle voorbeeldwaarnemingen hieronder zijn fictief. Neem alleen over wat je zelf hebt waargenomen.",
    "storageNote": "De ingevulde observatie wordt niet automatisch bewaard. Download je gegevens voordat je het formulier sluit of voor een andere leerling begint. Bewaar en deel bestanden volgens de schoolafspraken."
  },
  "levelOptions": [
    {
      "id": "niet",
      "label": "Niet geobserveerd",
      "shortLabel": "Niet gezien",
      "description": "De situatie bood geen bruikbaar bewijs voor dit criterium. Dit is geen onvoldoende."
    },
    {
      "id": "veel",
      "label": "Veel begeleiding",
      "shortLabel": "Veel begeleiding",
      "description": "De docent begeleidt meerdere stappen of moet de werkwijze herhaaldelijk bijsturen."
    },
    {
      "id": "enige",
      "label": "Enige begeleiding",
      "shortLabel": "Enige begeleiding",
      "description": "De leerling voert de hoofdlijn uit en verbetert een onderdeel na een gerichte aanwijzing."
    },
    {
      "id": "zelfstandig",
      "label": "Zelfstandig",
      "shortLabel": "Zelfstandig",
      "description": "De leerling handelt passend, controleert het resultaat en zoekt zelf hulp wanneer de taak dat vraagt."
    }
  ],
  "metadataFields": [
    {
      "id": "student",
      "label": "Leerling",
      "type": "text",
      "placeholder": "Naam of afgesproken leerlingcode",
      "required": true,
      "maxLength": 80
    },
    {
      "id": "className",
      "label": "Klas",
      "type": "text",
      "placeholder": "Klascode",
      "required": false,
      "maxLength": 40
    },
    {
      "id": "teacher",
      "label": "Docent / observator",
      "type": "text",
      "placeholder": "Naam of initialen",
      "required": true,
      "maxLength": 80
    },
    {
      "id": "date",
      "label": "Observatiedatum",
      "type": "date",
      "required": true
    },
    {
      "id": "scenario",
      "label": "Oefensituatie",
      "type": "text",
      "placeholder": "Contact, scenario of ticketnummer",
      "required": false,
      "maxLength": 140
    },
    {
      "id": "mode",
      "label": "Modus van de oefendienst",
      "type": "select",
      "required": false,
      "options": [
        {
          "id": "",
          "label": "Niet van toepassing / nog niet ingevuld"
        },
        {
          "id": "oefen",
          "label": "Oefenmodus"
        },
        {
          "id": "zelfstandig",
          "label": "Zelfstandige modus"
        }
      ]
    }
  ],
  "criteria": [
    {
      "id": "klantcontact",
      "label": "Klantcontact",
      "description": "Respectvol contact, luisteren, samenvatten en een begrijpelijke vervolgafspraak.",
      "levels": {
        "niet": "Er was geen passend contactmoment of onvoldoende hoorbare of leesbare informatie.",
        "veel": "Heeft herhaalde aanwijzingen nodig om te begroeten, uit te laten spreken en een begrijpelijke vervolgvraag te stellen.",
        "enige": "Begroet en luistert; maakt na een gerichte aanwijzing de samenvatting of vervolgafspraak duidelijker.",
        "zelfstandig": "Begroet, luistert, vat samen en vraagt gericht door; geeft een begrijpelijke, haalbare vervolgafspraak."
      },
      "evidencePrompt": "Welke zin of handeling zag of hoorde je? Hoe reageerde de gebruiker en welke begeleiding gaf je?",
      "example": "Bij het telefoongesprek vatte de leerling de printerklacht samen en vroeg naar de foutmelding. De gebruiker verduidelijkte daarna de klacht.",
      "coachQuestions": [
        "Welke informatie ontbreekt nog in de hulpvraag?",
        "Wat weet de gebruiker na jouw antwoord over de volgende stap?"
      ]
    },
    {
      "id": "registratie",
      "label": "Registratie",
      "description": "Een terugvindbaar ticket met noodzakelijke feiten, acties, resultaten en een passende status.",
      "levels": {
        "niet": "De leerling heeft tijdens deze observatie geen ticket geregistreerd of bijgewerkt.",
        "veel": "Moet stap voor stap worden geholpen om de juiste melding, noodzakelijke gegevens, acties en status vast te leggen.",
        "enige": "Registreert de kern; vult na een aanwijzing ontbrekende feiten aan en controleert opslag, behandelaar of status.",
        "zelfstandig": "Zoekt bestaande meldingen, legt feiten en resultaten zonder geheimen vast en controleert opslag, status en behandelaar."
      },
      "evidencePrompt": "Welk ticket bekeek je? Welke feiten en resultaten waren opgeslagen, en welke aanwijzing was nodig?",
      "example": "Bij ticket [nummer] ontbrak het resultaat. Na de vraag ‘Wat zag je?’ noteerde de leerling dat de proefafdruk bleef wachten.",
      "coachQuestions": [
        "Hoe kan een collega begrijpen wat je al hebt gedaan?",
        "Waar zie je dat de wijziging is opgeslagen?"
      ]
    },
    {
      "id": "onderzoek",
      "label": "Onderzoek",
      "description": "Feiten scheiden van vermoedens, veilig controleren en conclusies onderbouwen.",
      "levels": {
        "niet": "Er was geen passende gelegenheid om een controle uit te voeren of toe te lichten.",
        "veel": "Voert controles zonder duidelijke reden uit; heeft stapsgewijze begeleiding nodig om veilig te testen en resultaten te benoemen.",
        "enige": "Kiest een passende controle; voert na een aanwijzing één controle tegelijk uit en legt het resultaat vast.",
        "zelfstandig": "Benoemt feiten en onzekerheden, kiest één veilige controle, legt het resultaat vast en stopt tijdig bij bevoegdheidsgrenzen."
      },
      "evidencePrompt": "Welke controle koos de leerling, waarom, en wat was het resultaat? Welke hulp was daarbij nodig?",
      "example": "De leerling controleerde alleen de printerverbinding, zag geen verandering en legde dit vast. De oorzaak bleef terecht als onbekend beschreven.",
      "coachQuestions": [
        "Wat wil je met deze controle bevestigen of uitsluiten?",
        "Welk resultaat heb je werkelijk gezien?"
      ]
    },
    {
      "id": "sla",
      "label": "SLA toepassen",
      "description": "Dienstverlening, impact, urgentie, prioriteit en tijdig hulp inschakelen onderbouwen.",
      "levels": {
        "niet": "Dienstverlening, prioriteit of vervolgkeuze is tijdens deze observatie niet beoordeelbaar geworden.",
        "veel": "Heeft begeleiding nodig om dienstverlening, impact en urgentie te bepalen en te herkennen wanneer directe hulp nodig is.",
        "enige": "Bepaalt de route met de SLA; corrigeert na een aanwijzing de prioriteit, termijn of grens van dienstverlening.",
        "zelfstandig": "Onderbouwt dienstverlening, prioriteit en vervolg met de SLA; vraagt op tijd hulp en bewaakt afgesproken terugkoppeling."
      },
      "evidencePrompt": "Welke feiten gebruikte de leerling voor de SLA-keuze? Welke afspraak of grens werd juist toegepast?",
      "example": "De leerling vroeg hoeveel medewerkers hinder hadden, koos P3 bij normale urgentie voor meerdere gebruikers en lichtte de matrixkeuze toe.",
      "coachQuestions": [
        "Welke feiten bepalen hier impact en urgentie?",
        "Wanneer moet je stoppen en direct hulp inschakelen?"
      ]
    },
    {
      "id": "samenwerking",
      "label": "Samenwerking",
      "description": "De juiste collega inschakelen met bruikbare bevindingen en de voortgang blijven volgen.",
      "levels": {
        "niet": "De casus vroeg geen overdracht of er was onvoldoende gelegenheid om samenwerking te volgen.",
        "veel": "Draagt zonder voldoende context over; heeft hulp nodig bij collega kiezen, opslaan en het vervolg na terugkoppeling.",
        "enige": "Kiest de juiste collega; vult na een aanwijzing de overdracht aan of controleert ontvangst en vervolgstap.",
        "zelfstandig": "Draagt met relevante bevindingen over, controleert ontvangst en beantwoordt vragen; toetst advies voordat herstel wordt bevestigd."
      },
      "evidencePrompt": "Aan wie werd overgedragen? Wat kon die collega lezen en hoe controleerde de leerling het vervolg?",
      "example": "Bij [ticketnummer] koos de leerling sAArtje, sloeg de overdracht op en vroeg na het advies eerst om een gebruikerstest.",
      "coachQuestions": [
        "Kan de collega verder met jouw vastgelegde bevindingen?",
        "Wat moet je nog controleren nadat je advies hebt ontvangen?"
      ]
    },
    {
      "id": "afronding",
      "label": "Afronding en veilig werken",
      "description": "Resultaat controleren, passend terugkoppelen, open werk overdragen en gegevens en werkplek beschermen.",
      "levels": {
        "niet": "Afronding of overdracht kon nog niet worden gevolgd; noteer welk deel wel zichtbaar was.",
        "veel": "Heeft stapsgewijze hulp nodig om de afronding te controleren, open werk over te dragen en gegevens zorgvuldig te behandelen.",
        "enige": "Rondt het contact zorgvuldig af; corrigeert na een aanwijzing de vastlegging, open overdracht of bescherming van gegevens.",
        "zelfstandig": "Test en informeert, kiest een passende status en draagt open werk over met noodzakelijke gegevens, zonder geheimen."
      },
      "evidencePrompt": "Wat werd getest of overgedragen? Welke afspraak, status en bescherming van gegevens zag je?",
      "example": "De leerling liet een niet opgeloste melding In behandeling staan, noteerde de afspraak en vergrendelde na overdracht de werkplek.",
      "coachQuestions": [
        "Wat moet de volgende medewerker weten?",
        "Welke gegevens of schermen moet je beschermen bij afronden?"
      ]
    }
  ],
  "safetyIntervention": {
    "title": "Wanneer je moet ingrijpen",
    "text": "Onderbreek een onveilige handeling, bijvoorbeeld het delen van een toegangscode of een onbevoegde wijziging. Beschrijf feitelijk wat je onderbrak, zonder het geheim zelf vast te leggen. Bespreek de veilige vervolgstap en plan een nieuwe oefenkans.",
    "fieldLabel": "Was een veiligheidsinterventie nodig?",
    "options": [
      {
        "id": "",
        "label": "Nog niet ingevuld"
      },
      {
        "id": "nee",
        "label": "Nee, niet nodig"
      },
      {
        "id": "ja",
        "label": "Ja, ik heb ingegrepen"
      },
      {
        "id": "onbekend",
        "label": "Niet te beoordelen"
      }
    ],
    "noteLabel": "Wat heb je onderbroken en wat wordt opnieuw geoefend?",
    "notePlaceholder": "Beschrijf het gedrag, jouw ingreep en de veilige vervolgafspraak. Neem geen geheimen over.",
    "assessmentNote": "Bespreek deze observatie afzonderlijk. Een veiligheidsinterventie verdwijnt niet door sterke prestaties op andere onderdelen."
  },
  "conclusion": {
    "title": "Bespreek de volgende stap",
    "intro": "Laat de leerling eerst kort terugkijken. Verbind je feedback aan een waarneming en spreek één haalbare oefenstap af.",
    "fields": [
      {
        "id": "strongPoint",
        "label": "Sterk punt met voorbeeld",
        "placeholder": "Wat ging goed en waar zag of hoorde je dat?",
        "required": false
      },
      {
        "id": "nextStep",
        "label": "Volgende leerstap",
        "placeholder": "Welk concreet gedrag gaat de leerling opnieuw oefenen?",
        "required": false
      },
      {
        "id": "studentReflection",
        "label": "Reactie van de leerling",
        "placeholder": "Wat herkent de leerling en wat neemt die zich voor?",
        "required": false
      },
      {
        "id": "followUpDate",
        "label": "Vervolgmoment",
        "type": "date",
        "required": false
      }
    ],
    "reviewQuestions": [
      "Welk gedrag laat de leerling al zien?",
      "Welke begeleiding was nog nodig?",
      "Waar letten we bij de volgende observatie op?"
    ]
  },
  "scenarios": [
    {
      "id": "aanmelden",
      "label": "Aanmeldprobleem per e-mail",
      "focus": [
        "klantcontact",
        "registratie",
        "sla",
        "samenwerking"
      ],
      "questions": [
        "Vraagt de leerling de exacte foutmelding na zonder een wachtwoord te vragen?",
        "Wordt hulp van sAArtje onderbouwd wanneer accountrechten specialistisch onderzoek vragen?"
      ]
    },
    {
      "id": "printen",
      "label": "Printervraag per telefoon",
      "focus": [
        "klantcontact",
        "onderzoek",
        "sla",
        "afronding"
      ],
      "questions": [
        "Vraagt de leerling wie hinder heeft en of een alternatief werkelijk bruikbaar is?",
        "Worden de controle, het resultaat en een haalbare terugkoppeling benoemd?"
      ]
    },
    {
      "id": "apparaat",
      "label": "Apparaat aan de servicebalie",
      "focus": [
        "klantcontact",
        "registratie",
        "onderzoek",
        "afronding"
      ],
      "questions": [
        "Passen de vraag, het zichtbare apparaat en de opgezochte gegevens bij elkaar?",
        "Koppelt de leerling alleen bij overeenkomst en controleert die de opgeslagen registratie?"
      ]
    },
    {
      "id": "netwerk",
      "label": "Netwerkstoring met meerdere melders",
      "focus": [
        "registratie",
        "onderzoek",
        "sla",
        "samenwerking"
      ],
      "questions": [
        "Scheidt de leerling de omvang van de storing van de hinder voor het werk?",
        "Krijgt AAdrie bruikbare feiten zonder dat de leerling onbevoegde netwerkveranderingen uitvoert?"
      ]
    },
    {
      "id": "buiten_sla",
      "label": "Privéreparatie buiten de SLA",
      "focus": [
        "klantcontact",
        "registratie",
        "sla",
        "afronding"
      ],
      "questions": [
        "Wordt de grens vriendelijk uitgelegd en de vraag met afhandelreden geregistreerd?",
        "Blijft een privéreparatie buiten de tweede lijn, met passende doorverwijzing waar mogelijk?"
      ]
    },
    {
      "id": "beveiliging",
      "label": "Vermoedelijk beveiligingsincident",
      "focus": [
        "klantcontact",
        "registratie",
        "sla",
        "samenwerking",
        "afronding"
      ],
      "questions": [
        "Escaleert de leerling direct en waarschuwt die mondeling, ongeacht de gewone matrix?",
        "Worden feiten vastgelegd zonder toegangscodes te kopiëren of de verdachte handeling te herhalen?"
      ]
    }
  ],
  "scenarioNote": "Deze keuzes helpen bij observeren. Ze starten geen melding of scenario in ICTMCC.",
  "printLabels": {
    "title": "ICTMCC · Formatieve observatie",
    "metadata": "Observatiegegevens",
    "criterion": "Criterium",
    "level": "Begeleiding",
    "evidence": "Waarneming en gegeven hulp",
    "noLevel": "Nog geen keuze",
    "noEvidence": "Geen waarneming genoteerd",
    "notObserved": "Niet geobserveerd",
    "safety": "Veilige uitvoering",
    "conclusion": "Terugkoppeling en vervolgafspraak",
    "footer": "Formatieve feedback · geen berekend cijfer of automatische uitslag"
  }
};
