/* ICTMCC - gecontroleerde docentcasussen. Alle scenario's zijn fictief. */
(function (root) {
  'use strict';
  const data = {
  "version": "2026-11-30",
  "source": {
    "repository": "https://github.com/teraasupportlab/ICTMCC",
    "directory": "https://github.com/teraasupportlab/ICTMCC/tree/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers",
    "current_directory": "https://github.com/teraasupportlab/ICTMCC/tree/main/assets/bezoekers",
    "commit": "f13affa9d9684f0a5ff8cedc92e2e0417650b2d1",
    "retrieved_at": "2026-11-30T09:18:25.409840+00:00",
    "sla": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/js/sla.js",
    "balie_code": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/js/balie.js"
  },
  "title": "ICTMCC · Bezoekers en oplossingen",
  "delivery_status": "Uitgewerkte scenario-catalogus; geen geïnstalleerde balie-update. Er zijn geen bronbestanden of bezoekersafbeeldingen gewijzigd.",
  "runtime_integration_required": true,
  "counts": {
    "laptop_or_tablet": 1,
    "tablet": 14,
    "smartphone": 2,
    "laptop": 15,
    "game_console": 4,
    "smartwatch": 3,
    "digital_video_camera": 1
  },
  "sla_counts": {
    "in_scope": 30,
    "limited_business_access": 1,
    "out_of_scope": 9
  },
  "shared_intake_and_handling_rules": [
    "Begin met naam, afdeling, contactmogelijkheid, locatie, toesteltype en zakelijk of privé. Deze persoonsgegevens zijn niet uit een portret vastgesteld.",
    "Vraag sinds wanneer, exacte melding, reeds geprobeerd, aantal getroffen gebruikers, gevolgen en beschikbaar alternatief. Zoek eerst naar een bestaande melding.",
    "Eén profiel vormt één samenhangende combinatie van afbeelding, zichtbaar hoofdapparaat, hulpvraag, antwoorden, inventarisregistratie en ticketcategorie. Aanvullende hoofdtelefoons en horloges zijn geen zelfstandig bewijs voor een tweede storing.",
    "Alle storingen, oorzaken, locaties, eigendomsgegevens en uitkomsten in deze catalogus zijn fictieve oefengegevens. De foto toont geen bewezen defect, eigendom, exact model, serienummer of urgentie.",
    "Vraag nooit om wachtwoorden of MFA-codes. Wachtwoord- of accountacties alleen volgens de bestaande procedure en na identiteitscontrole.",
    "Gebruik de bestaande impact/urgentie-matrix. Bekendheid van het bestandslabel levert geen hogere prioriteit op.",
    "Zakelijke laptops, tablets en smartphones en goedgekeurde zakelijke software vallen binnen de opgegeven dienstverlening. Privéapparatuur krijgt alleen beperkte hulp bij zakelijke toegang, geen reparatie.",
    "Spelconsoles en smartwatches zijn expliciet uitgesloten. Een privécamera-reparatie is buiten scope wegens privéreparatie; de SLA zegt niet in het algemeen dat alle zakelijke camera’s zijn uitgesloten.",
    "Bij buiten-SLA-verzoeken: registreren, vriendelijk uitleggen, passend verwijzen en de afhandelreden vastleggen. Een afgehandelde vraag betekent niet dat het apparaat is gerepareerd. Geen tweede lijn voor privéreparaties.",
    "Een beveiligingsvermoeden altijd direct escaleren en mondeling waarschuwen, ook als de prioriteitsmatrix P3 geeft of het apparaat buiten de normale ondersteuning valt.",
    "Bij P1 onmiddellijk escaleren; bij P2 direct overleggen als specialisten nodig zijn. Bij P3/P4 escaleren als standaardcontroles niet helpen, uiterlijk na 15 minuten actief onderzoek en eerder bij ontbrekende kennis of rechten.",
    "AAdrie: hardware, netwerk, server en infrastructuur. sAArtje: software, accounts, rechten en Microsoft 365. De eerste lijn bewaakt de overdracht en informeert de melder.",
    "Test herstel samen. Opgelost is alleen de uitkomst na bevestiging van de oplossing of afgeronde informatievraag; overdrachten blijven In behandeling. Sluit volgens de bestaande SLA na bevestiging of na de afgesproken herinneringstermijn.",
    "Koppel uitsluitend geverifieerde inventarisgegevens aan het passende toesteltype. Een privétablet, console of smartwatch krijgt geen verzonnen bedrijfsbarcode of standaardlaptoprecord."
  ],
  "device_labels": {
    "laptop": "Laptop",
    "tablet": "Tablet",
    "smartphone": "Smartphone",
    "game_console": "Spelconsole",
    "smartwatch": "Smartwatch",
    "digital_video_camera": "Videocamera",
    "laptop_or_tablet": "Laptop of tablet"
  },
  "scope_labels": {
    "in_scope": "Binnen SLA",
    "limited_business_access": "Beperkte zakelijke hulp",
    "out_of_scope": "Buiten SLA"
  },
  "entries": [
    {
      "id": "BALIE-01",
      "slug": "alexia",
      "label": "Alexia",
      "image": {
        "slug": "alexia",
        "filename": "alexia.png",
        "main_device": "laptop_or_tablet",
        "device_label_nl": "Waarschijnlijk gesloten laptop; tablet of 2-in-1 niet uitgesloten",
        "secondary_devices": [],
        "visual_evidence": [
          "Groot zilverkleurig, breed rechthoekig apparaat met kroonlogo, met beide handen vastgehouden. Een donkere naad loopt langs de onderkant. Er is geen cameramodule zichtbaar, maar ook geen toetsenbord of duidelijk scharnier; een tablet of gesloten 2-in-1 is daarom niet volledig uit te sluiten."
        ],
        "confidence": "middel",
        "quality_notes": [
          "Het apparaat is binnen het beeldkader aanwezig en alleen door de handen gedeeltelijk bedekt.",
          "Rode en lichte randresten zijn zichtbaar langs delen van het haar en de bovenrand van het apparaat.",
          "De vormfactor is minder eenduidig dan bij de afbeeldingen met een zichtbaar open toetsenbord."
        ],
        "needs_clarification": true,
        "review_status": "form_factor_to_confirm",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/alexia.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/alexia.png",
          "sha256": "0448f59bdd3af54025fbe5ffeb0f86dab7704847cc61a1a882185576ff08c240",
          "width": 1199,
          "height": 1312,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/alexia.png"
        },
        "src": "../assets/bezoekers/alexia.png"
      },
      "scenario": {
        "slug": "alexia",
        "title": "Nieuwe berichten ontbreken in zakelijke webmail",
        "target_device_type": "laptop_or_tablet",
        "ownership": "zakelijk",
        "opening": "Op dit apparaat zie ik in mijn zakelijke webmail niet alle nieuwe berichten. Een collega zegt dat er een bericht is verstuurd, maar ik kan het niet vinden. Kunt u meekijken?",
        "facts": {
          "location": "Medewerkersruimte van de school",
          "onset": "Sinds de melder vanochtend een filter in de webmail heeft gebruikt",
          "error_message": "Geen foutmelding; boven de berichtenlijst staat het filter Met bijlagen",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "De melder kan zakelijke berichten via de zoekfunctie vinden en kan blijven werken"
        },
        "intake_questions": [
          "Wat zijn uw naam, afdeling en het geregistreerde contactkanaal voor deze melding?",
          "Gaat het om zakelijke webmail en is dit apparaat zakelijk? Een exact model is voor deze webmailcontrole niet nodig.",
          "Welke berichten ontbreken, sinds wanneer, en staat boven de lijst een filter of zoekopdracht?",
          "Kunnen andere medewerkers hun berichten normaal zien en kunt u zelf via zoeken het ontbrekende bericht vinden?"
        ],
        "diagnosis_fictional": "Fictief oefengegeven: het filter Met bijlagen verbergt nieuwe berichten zonder bijlage. De berichten zijn afgeleverd; er is geen storing aan het apparaat of het account.",
        "checks": [
          {
            "action": "Controleer de identiteit volgens de bestaande procedure via naam, afdeling en een geregistreerd contactkanaal; vraag geen wachtwoord of MFA-code.",
            "result": "De identiteit is bevestigd en de melder toont zelf de zakelijke webmail. Er zijn geen inloggeheimen genoteerd."
          },
          {
            "action": "Controleer bestaande meldingen en vraag of anderen hetzelfde probleem ervaren.",
            "result": "Er is geen bijpassende algemene storing en alleen deze melder meldt ontbrekende berichten."
          },
          {
            "action": "Laat de melder de actieve weergavefilters benoemen en het filter Met bijlagen uitschakelen.",
            "result": "Na uitschakelen verschijnen de eerder verborgen berichten zonder bijlage."
          },
          {
            "action": "Laat de melder het verwachte bericht zoeken, de datum controleren en de berichtenlijst vernieuwen.",
            "result": "Het verwachte bericht staat in de lijst. De melder bevestigt dat de vraag is beantwoord en de gewone weergave weer bruikbaar is."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke webmail op een zakelijk apparaat valt onder zakelijke ICT-dienstverlening. Eén gebruiker met kleine hinder en een bruikbaar alternatief geeft P4."
        },
        "escalation": {
          "recipient": null,
          "when": "Niet nodig bij het beschreven resultaat. Als berichten na de standaardcontroles echt ontbreken, escaleren bij onvoldoende kennis of rechten en uiterlijk na 15 minuten actief onderzoek.",
          "required_in_authored_path": false,
          "fallback_recipient": "sAArtje"
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Zakelijke software",
          "subcategory": "Webmailweergave",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Actief bijlagenfilter uitgelegd en uitgeschakeld door de melder. Verwacht bericht teruggevonden; melder bevestigt herstel. Eerst opgelost geregistreerd en daarna na deze bevestiging gesloten."
        },
        "asset_handling": "Geen fysieke inname of reparatie. Leg vast dat het een zakelijk apparaat betreft en dat de vormfactor laptop of tablet niet is vastgesteld. De controles blijven in de zakelijke webmail; geen toetsenbord, laadpoort, merk of model veronderstellen.",
        "closing_reply": "Het filter Met bijlagen hield berichten zonder bijlage uit beeld. U hebt het filter uitgezet en bevestigd dat het verwachte bericht weer zichtbaar is. Ik heb de uitleg en uw bevestiging vastgelegd en de melding gesloten. Neem opnieuw contact op als hetzelfde probleem terugkomt.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop_or_tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-01"
      }
    },
    {
      "id": "BALIE-02",
      "slug": "amalia",
      "label": "Amalia",
      "image": {
        "slug": "amalia",
        "filename": "amalia.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet met Apple-logo",
        "secondary_devices": [],
        "visual_evidence": [
          "Dunne grijze tablet met afgeronde hoeken, Apple-logo en cameramodule aan de achterzijde. Wordt met twee handen vastgehouden; geen toetsenbord of laptopbasis zichtbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het hoofdapparaat is niet door het beeldkader afgesneden.",
          "Lichte en geel/rode randresten zijn zichtbaar rond de bovenzijde van het haar."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/amalia.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/amalia.png",
          "sha256": "32f9d7dd5ceb71013f4bf95853a6195655d113bc8a425e3b7faee8148cc7b680",
          "width": 1209,
          "height": 1301,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/amalia.png"
        },
        "src": "../assets/bezoekers/amalia.png"
      },
      "scenario": {
        "slug": "amalia",
        "title": "Zakelijke webmail openen op een privétablet",
        "target_device_type": "tablet",
        "ownership": "privé",
        "opening": "Mijn tablet werkt gewoon, maar via de zakelijke webmail kom ik steeds in het verkeerde account terecht. Ik wil alleen mijn schoolmail kunnen openen.",
        "facts": {
          "location": "Thuiswerkplek",
          "onset": "Sinds de melder op dezelfde browser ook een privéaccount heeft gebruikt",
          "error_message": "Dit account heeft geen toegang tot deze organisatie",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "De melder kan de schoolmail via de beschikbare zakelijke werkplek gebruiken"
        },
        "intake_questions": [
          "Wat zijn uw naam, afdeling en uw geregistreerde contactgegevens?",
          "Is de tablet privébezit en gaat de hulpvraag alleen over toegang tot zakelijke webmail?",
          "Welke zakelijke dienst probeert u te openen en wat is de letterlijke foutmelding?",
          "Wordt bij de aanmelding het bedoelde zakelijke account geselecteerd, en werkt dat account op uw zakelijke werkplek?"
        ],
        "diagnosis_fictional": "Fictief oefengegeven: de browser kiest automatisch een eerder gebruikte privésessie. Het zakelijke account is actief en heeft toegang; de tablet heeft geen technisch defect.",
        "checks": [
          {
            "action": "Verifieer de identiteit volgens de bestaande procedure via het geregistreerde contactkanaal en bevestig de beperkte zakelijke hulpvraag.",
            "result": "Identiteit en dienstverband zijn bevestigd. De melder vraagt geen reparatie of ondersteuning van privésoftware."
          },
          {
            "action": "Controleer het bekende storingenoverzicht en laat de melder bevestigen of zakelijke webmail op de zakelijke werkplek werkt.",
            "result": "Geen overeenkomstige storing; de zakelijke webmail werkt op de zakelijke werkplek."
          },
          {
            "action": "Laat de melder via het bekende zakelijke webadres de optie voor een ander account kiezen en het eigen zakelijke account selecteren. De melder voert eventuele authenticatie zelf uit; vraag geen wachtwoord of MFA-code.",
            "result": "De zakelijke aanmeldpagina accepteert het juiste account en opent de zakelijke mailbox. Privégegevens en privéaccountinstellingen zijn niet bekeken of gewijzigd."
          },
          {
            "action": "Laat de melder de zakelijke webmail opnieuw openen en controleren of recente berichten zichtbaar zijn.",
            "result": "De juiste zakelijke mailbox opent opnieuw. De melder bevestigt dat toegang werkt en dat daarmee de hulpvraag is afgehandeld."
          }
        ],
        "sla": {
          "disposition": "limited_business_access",
          "reason": "Op privéapparatuur ondersteunt de SLA alleen toegang tot zakelijke ICT-diensten. Deze hulp blijft binnen de zakelijke aanmelding. Eén gebruiker met beperkte werkmogelijkheden en een alternatief geeft P3."
        },
        "escalation": {
          "recipient": null,
          "when": "Niet nodig bij het beschreven resultaat. Als het juiste zakelijke account na de standaardaanmelding geen toegang krijgt, escaleren voor het zakelijke account bij onvoldoende rechten of uiterlijk na 15 minuten actief onderzoek; geen privéreparatie doorzetten.",
          "required_in_authored_path": false,
          "fallback_recipient": "sAArtje"
        },
        "ticket": {
          "kind": "Storing",
          "category": "Zakelijke toegang",
          "subcategory": "Webmail op privéapparatuur",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "Identiteit gecontroleerd. Melder heeft zelfstandig het juiste zakelijke account gekozen en toegang opnieuw getest. Herstel bevestigd; eerst opgelost en vervolgens gesloten. Beperkte ondersteuning op privéapparatuur vermeld."
        },
        "asset_handling": "Tablet blijft bij de eigenaar. Geen zakelijke assetregistratie verzinnen, geen reparatie, beheerprofiel of privésoftware installeren en geen privébestanden onderzoeken. Registreer alleen de voor zakelijke toegang noodzakelijke gegevens.",
        "closing_reply": "De zakelijke webmail opent nu met uw zakelijke account en u hebt dit opnieuw getest. De hulp is beperkt gebleven tot toegang tot de zakelijke dienst. Ik heb uw bevestiging vastgelegd en de melding gesloten.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "describe_unregistered",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-02"
      }
    },
    {
      "id": "BALIE-03",
      "slug": "andre-hazes",
      "label": "André Hazes",
      "image": {
        "slug": "andre-hazes",
        "filename": "andre-hazes.png",
        "main_device": "smartphone",
        "device_label_nl": "Smartphone",
        "secondary_devices": [
          "Analoog polshorloge; geen duidelijke smartwatch"
        ],
        "visual_evidence": [
          "Donkere telefoon in portretstand met een groep van drie achtercamera's. Het kleine handformaat en de cameramodule maken de apparaatsoort duidelijk."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "De smartphone valt volledig binnen het beeldkader, met de onderzijde gedeeltelijk achter de vingers.",
          "Kleine grijze en gekleurde randresten zijn zichtbaar boven het haar en langs de oren."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/andre-hazes.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/andre-hazes.png",
          "sha256": "56940e11e4f44d9f1143ed95c9f64275b9d7c3ec1dae09a2909a80daf53de65e",
          "width": 1199,
          "height": 1312,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/andre-hazes.png"
        },
        "src": "../assets/bezoekers/andre-hazes.png"
      },
      "scenario": {
        "slug": "andre-hazes",
        "title": "Onverwachte aanmeldverzoeken op zakelijke smartphone",
        "target_device_type": "smartphone",
        "ownership": "zakelijk",
        "opening": "Op mijn zakelijke telefoon verschijnen aanmeldverzoeken terwijl ik nergens probeer in te loggen. Ik heb ze niet goedgekeurd en durf mijn werkaccount nu niet te gebruiken.",
        "facts": {
          "location": "Medewerkersruimte van de school",
          "onset": "Drie onverwachte aanmeldverzoeken in de laatste tien minuten",
          "error_message": "Melding om een aanmelding goed te keuren; geen technische foutcode",
          "impact": "één gebruiker",
          "urgency": "hoog",
          "workaround": "Geen veilig afgesproken alternatief; de melder heeft accountgebruik gepauzeerd totdat de beveiligingsprocedure duidelijkheid geeft"
        },
        "intake_questions": [
          "Wat zijn uw naam en afdeling, en op welk geregistreerd contactkanaal kunnen we u bereiken?",
          "Hebt u deze aanmeldingen zelf gestart, en wanneer verschenen de verzoeken?",
          "Hebt u een verzoek goedgekeurd of een onbekende link geopend? Deel geen wachtwoord, MFA-code of volledig aanmeldscherm met codes.",
          "Zien andere medewerkers vergelijkbare verzoeken, voor zover u weet?"
        ],
        "diagnosis_fictional": "Fictief oefengegeven: iemand anders probeert aan te melden met het zakelijke account. De melder heeft niets goedgekeurd. Dit is een vermoeden van een beveiligingsincident; de eerste lijn stelt niet zelfstandig vast of het account is overgenomen.",
        "checks": [
          {
            "action": "Laat de melder onverwachte verzoeken niet goedkeuren en registreer alleen tijdstip, aantal en de mededeling dat de verzoeken niet zelf zijn gestart.",
            "result": "De melder bevestigt dat geen verzoek is goedgekeurd. Geen wachtwoord of MFA-code is gevraagd of opgeslagen."
          },
          {
            "action": "Zet de melding onmiddellijk door naar sAArtje, waarschuw mondeling en vraag bevestiging van overname voordat verder onderzoek de overdracht zou vertragen.",
            "result": "sAArtje bevestigt overname voor de beveiligingsprocedure. De melding blijft open en wordt niet als opgelost gemarkeerd."
          },
          {
            "action": "Verifieer de identiteit via een al geregistreerd contactkanaal en leg vast welke zakelijke dienst is geraakt; voer geen eigen account- of serverwijzigingen uit.",
            "result": "Identiteit en het betreffende zakelijke account zijn bevestigd. Verdere beveiligingsmaatregelen liggen bij de bevoegde behandelaar."
          },
          {
            "action": "Controleer bestaande tickets op dezelfde signalen en geef impact, urgentie, tijdstippen en al uitgevoerde stappen mee aan sAArtje.",
            "result": "Er is in deze oefening één bekende melder. sAArtje heeft de benodigde overdrachtsgegevens; de eerste lijn bewaakt terugkoppeling en informeert de melder."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke smartphone en zakelijk account vallen binnen de SLA. Eén gebruiker met stilgelegd werk en geen veilig alternatief geeft P3 volgens de matrix. Het beveiligingsvermoeden vereist daarnaast onmiddellijke escalatie, ongeacht die prioriteit."
        },
        "escalation": {
          "recipient": "sAArtje",
          "when": "Onmiddellijk bij herkenning van het beveiligingsvermoeden, met mondelinge waarschuwing en bevestiging van overname. Niet eerst 15 minuten zelfstandig onderzoeken.",
          "required_in_authored_path": true
        },
        "ticket": {
          "kind": "Storing",
          "category": "Beveiliging",
          "subcategory": "Onverwachte aanmeldverzoeken",
          "priority": "P3",
          "completion_status": "In behandeling",
          "completion_note": "Vermoeden direct en mondeling geëscaleerd; overname bevestigd. Nog geen herstel of veilige vrijgave bevestigd. Ticket blijft open; na terugkoppeling veilig gebruik samen testen en pas na bevestiging oplossen en sluiten."
        },
        "asset_handling": "Smartphone blijft bij de melder zolang de beveiligingsprocedure niets anders vraagt. Geen fabrieksreset, verwijdering van meldingen of zelfstandig herstel uitvoeren. Leg uitsluitend relevante zakelijke signalen vast, zonder authenticatiegeheimen.",
        "closing_reply": "U hebt goed gemeld dat de aanmeldverzoeken niet van u komen. Keur deze verzoeken niet goed. sAArtje heeft de melding onmiddellijk overgenomen voor de beveiligingsprocedure. Uw ticket blijft open; ik bewaak de terugkoppeling en laat u weten wat de volgende stap is.",
        "security_incident_suspected": true,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "smartphone",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-03"
      }
    },
    {
      "id": "BALIE-04",
      "slug": "andre-rieu",
      "label": "André Rieu",
      "image": {
        "slug": "andre-rieu",
        "filename": "andre-rieu.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet met Apple-logo",
        "secondary_devices": [],
        "visual_evidence": [
          "Grote dunne tablet met afgeronde hoeken, Apple-logo en cameramodule, rechtop in één hand gehouden. Geen toetsenbord of laptopbasis aanwezig."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het hoofdapparaat is niet afgesneden.",
          "Er zijn opvallende lichte en rood/gele randresten rondom delen van het krullende haar, en een lichte rand langs het apparaat."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/andre-rieu.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/andre-rieu.png",
          "sha256": "64cebbf21a4b61d5e9714ec71dbf3979850886e0a22fbaad0866712d6a15699d",
          "width": 1199,
          "height": 1312,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/andre-rieu.png"
        },
        "src": "../assets/bezoekers/andre-rieu.png"
      },
      "scenario": {
        "slug": "andre-rieu",
        "title": "Geen toegang tot zakelijke projectmap na taakwissel",
        "target_device_type": "tablet",
        "ownership": "zakelijk",
        "opening": "Op mijn zakelijke tablet kan ik mijn eigen documenten openen, maar de projectmap van mijn nieuwe werkzaamheden geeft Toegang geweigerd. Ik heb die map nodig voor mijn voorbereiding.",
        "facts": {
          "location": "Werkruimte onderwijsplanning",
          "onset": "Sinds de nieuwe projecttaak deze ochtend is begonnen",
          "error_message": "Toegang geweigerd",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "De melder kan andere voorbereiding en eigen documenten blijven bewerken"
        },
        "intake_questions": [
          "Wat zijn uw naam, afdeling en geregistreerde contactgegevens?",
          "Welke zakelijke projectmap probeert u te openen en wat is de exacte foutmelding?",
          "Had u eerder toegang tot deze map, of hoort de vraag bij nieuwe werkzaamheden?",
          "Wie is de eigenaar van de projectmap en is er al een goedgekeurde toegangsaanvraag?",
          "Werken andere zakelijke documenten en wie ondervindt hetzelfde probleem?"
        ],
        "diagnosis_fictional": "Fictief oefengegeven: de nieuwe projectrol is nog niet via een goedgekeurde toegangsaanvraag aan het zakelijke account gekoppeld. De tablet en documentendienst werken normaal.",
        "checks": [
          {
            "action": "Verifieer de identiteit via de bestaande procedure voordat account- of toegangsgegevens worden besproken; vraag geen wachtwoord of MFA-code.",
            "result": "De identiteit en nieuwe zakelijke taak zijn bevestigd. De identiteit alleen is geen toestemming om rechten toe te kennen."
          },
          {
            "action": "Controleer bestaande meldingen en laat de melder een eigen zakelijk document openen.",
            "result": "Geen algemene storing gevonden; het eigen document opent normaal."
          },
          {
            "action": "Laat de melder de projectmap via de bekende zakelijke route openen en noteer de foutmelding zonder documentinhoud te kopiëren.",
            "result": "Alleen de bedoelde projectmap geeft Toegang geweigerd."
          },
          {
            "action": "Controleer of een goedgekeurde aanvraag of toestemming van de bevoegde mapeigenaar beschikbaar is.",
            "result": "Er is nog geen goedgekeurde toegangsaanvraag. Er worden geen rechten verleend en geen documenten via een ander account gedeeld."
          },
          {
            "action": "Draag de vraag met identiteit, zakelijke taak, map, foutmelding en ontbrekende toestemming over aan sAArtje en controleer overname.",
            "result": "sAArtje heeft de melding overgenomen voor de bestaande toestemmingsprocedure. Toegang is nog niet hersteld of toegekend."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Toegang tot een zakelijke documentendienst op een zakelijke tablet valt binnen de SLA. Eén gebruiker kan gedeeltelijk doorwerken: urgentie normaal en prioriteit P3. De eerste lijn mag de ontbrekende rechten niet zelfstandig toekennen."
        },
        "escalation": {
          "recipient": "sAArtje",
          "when": "Zodra blijkt dat een rechtenwijziging en goedkeuring nodig zijn. Bij onvoldoende bevoegdheid direct overdragen; niet langer dan 15 minuten actief eerstelijnsonderzoek.",
          "required_in_authored_path": true
        },
        "ticket": {
          "kind": "Dienstverzoek",
          "category": "Gebruikersaccounts en rechten",
          "subcategory": "Toegang tot projectmap",
          "priority": "P3",
          "completion_status": "In behandeling",
          "completion_note": "Zakelijke dienst werkt; ontbrekende projecttoegang vastgesteld. Geen rechten gewijzigd. sAArtje heeft de aanvraag voor de toestemmingsprocedure overgenomen. Openhouden tot terugkoppeling en een geslaagde toegangstest met de melder."
        },
        "asset_handling": "Geen tablet inleveren of vervangen: dit betreft zakelijke toegangsrechten. Leg het bestaande assetkenmerk vast als het beschikbaar is, zonder merk, model of serienummer te verzinnen.",
        "closing_reply": "Uw tablet en eigen documenten werken. Voor de projectmap is nog een goedgekeurde toegangsaanvraag nodig. sAArtje heeft de melding overgenomen voor die procedure. Ik houd uw ticket open en test de toegang met u zodra er terugkoppeling is.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-04"
      }
    },
    {
      "id": "BALIE-05",
      "slug": "andre-van-duin",
      "label": "André van Duin",
      "image": {
        "slug": "andre-van-duin",
        "filename": "andre-van-duin.png",
        "main_device": "laptop",
        "device_label_nl": "Open laptop met Windows-logo",
        "secondary_devices": [],
        "visual_evidence": [
          "Open zilverkleurige laptop met zichtbaar toetsenbord in een stevige onderbouw, aansluitingen aan de zijkant en een groot schermdeksel met vierkant Windows-logo."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het apparaat is geheel binnen het beeldkader zichtbaar, met een deel achter de hand.",
          "Gekleurde randresten zijn zichtbaar rond het haar, langs delen van de jas en langs de bovenrand van het apparaat.",
          "Het logo alleen onderbouwt geen specifiek merk of model."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/andre-van-duin.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/andre-van-duin.png",
          "sha256": "cb4af4ff05464cbd3b7ca1411ff052702ea147114571c052f1a7f69ff2e61ff2",
          "width": 1278,
          "height": 1230,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/andre-van-duin.png"
        },
        "src": "../assets/bezoekers/andre-van-duin.png"
      },
      "scenario": {
        "slug": "andre-van-duin",
        "title": "Eigen afdruktaak houdt de wachtrij tegen",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Mijn zakelijke laptop zegt dat het document in de afdrukwachtrij staat, maar er komt niets uit. Collega's kunnen op dezelfde printer wel afdrukken.",
        "facts": {
          "location": "Administratiekantoor naast de gedeelde schoolprinter",
          "onset": "Sinds een eerder afgebroken afdrukopdracht van de melder vanochtend",
          "error_message": "Afdruktaak blijft op Wacht staan",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "De melder kan het document digitaal gebruiken en andere administratie voortzetten"
        },
        "intake_questions": [
          "Wat zijn uw naam, afdeling en contactgegevens voor de melding?",
          "Gaat het om de zakelijke laptop en welke gedeelde printer hebt u geselecteerd?",
          "Wat staat precies bij de eigen afdruktaak, en is er kort daarvoor een taak afgebroken?",
          "Kunnen collega's op dezelfde printer afdrukken en hoe dringend is een papieren exemplaar?"
        ],
        "diagnosis_fictional": "Fictief oefengegeven: een vastgelopen eigen afdruktaak blokkeert latere opdrachten van dezelfde melder in de lokale gebruikerswachtrij. De printer en de netwerkverbinding functioneren.",
        "checks": [
          {
            "action": "Controleer bestaande tickets en de normale status van de geselecteerde printer; vraag naar een recente geslaagde afdruk van een collega.",
            "result": "Geen algemene printerstoring. De printer staat gereed en een collega heeft zojuist succesvol afgedrukt."
          },
          {
            "action": "Open met de melder de eigen afdrukwachtrij en vergelijk de volgorde en status van de eigen opdrachten.",
            "result": "Een oude eigen taak staat vooraan vast; de nieuwe taak wacht erachter. Taken van anderen worden niet gewijzigd."
          },
          {
            "action": "Laat de melder de vastgelopen eigen taak via de normale gebruikersfunctie annuleren en de bedoelde opdracht opnieuw verzenden.",
            "result": "De oude taak verdwijnt en de nieuwe afdrukopdracht wordt verwerkt. Er zijn geen beheerrechten of wijzigingen aan de printserver nodig."
          },
          {
            "action": "Laat een niet-vertrouwelijke testpagina afdrukken en vraag de melder het resultaat bij de printer te controleren.",
            "result": "De testpagina komt uit de bedoelde printer en de wachtrij is weer leeg. De melder bevestigt dat afdrukken werkt."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke laptop en gedeelde zakelijke printer vallen binnen de SLA. Het probleem raakt één gebruiker die gedeeltelijk kan doorwerken: P3."
        },
        "escalation": {
          "recipient": null,
          "when": "Niet nodig bij het beschreven resultaat. Escaleren als de eigen taak niet met normale gebruikersrechten te verwijderen is, een gedeelde technische storing blijkt of de standaardcontroles uiterlijk na 15 minuten actief onderzoek geen oplossing geven.",
          "required_in_authored_path": false,
          "fallback_recipient": "AAdrie"
        },
        "ticket": {
          "kind": "Storing",
          "category": "Afdrukken en scannen",
          "subcategory": "Afdrukwachtrij",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "Vastgelopen eigen taak met normale gebruikersrechten geannuleerd. Nieuwe testpagina correct afgedrukt en resultaat door melder bevestigd. Eerst opgelost geregistreerd, daarna gesloten."
        },
        "asset_handling": "Geen hardware-inname. Leg alleen aanwezige zakelijke assetkenmerken van laptop en geselecteerde printer vast. Neem geen documentinhoud op in het ticket en wijzig geen printer- of serverinstellingen buiten de eigen bevoegdheid.",
        "closing_reply": "Een oude afdruktaak hield uw wachtrij tegen. Die eigen taak is verwijderd en de nieuwe testpagina is goed afgedrukt. U hebt bevestigd dat het werkt; ik heb het ticket met deze oplossing gesloten.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-05"
      }
    },
    {
      "id": "BALIE-06",
      "slug": "anouk",
      "label": "Anouk",
      "image": {
        "slug": "anouk",
        "filename": "anouk.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet met stylus",
        "secondary_devices": [
          "Witte stylus",
          "Zwarte koptelefoon rond de nek"
        ],
        "visual_evidence": [
          "Dunne grijze tablet met Apple-logo en cameramodule. In de andere hand wordt een witte stylus vastgehouden; grote zwarte oorschelpen liggen rond de nek."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Tablet, stylus en koptelefoon zijn herkenbaar en niet door het beeldkader afgesneden.",
          "Fijne rood/gele en lichte randen zijn zichtbaar langs delen van het haar en de tablet."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/anouk.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/anouk.png",
          "sha256": "a4baebb87173af667c804bed5e55d0b04f227346a9c1a334a7427af9eaf55c21",
          "width": 1278,
          "height": 1230,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/anouk.png"
        },
        "src": "../assets/bezoekers/anouk.png"
      },
      "scenario": {
        "slug": "anouk",
        "title": "Stylus selecteert in plaats van te schrijven",
        "target_device_type": "tablet",
        "ownership": "zakelijk",
        "opening": "Ik wil op mijn zakelijke tablet aantekeningen maken, maar met de pen verschijnen er alleen selectiekaders. De tablet reageert verder gewoon.",
        "facts": {
          "location": "Voorbereidingsruimte voor lesmateriaal",
          "onset": "Sinds de melder in de goedgekeurde notitie-app een tekstvak heeft verplaatst",
          "error_message": "Geen foutmelding; de stylus tekent een selectiekader in plaats van een lijn",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "Bestaande notities zijn leesbaar en de melder kan andere voorbereidingswerkzaamheden uitvoeren"
        },
        "intake_questions": [
          "Wat zijn uw naam, afdeling en contactgegevens?",
          "Zijn tablet en stylus zakelijk en in welke goedgekeurde app gebeurt dit?",
          "Reageert de tablet op de stylus, bijvoorbeeld bij het kiezen van een knop?",
          "Welke bewerking voerde u vlak voor het probleem uit en welk gereedschap is nu geselecteerd?"
        ],
        "diagnosis_fictional": "Fictief oefengegeven: het selectiegereedschap in de goedgekeurde notitie-app is actief. De stylus en tablet werken; er is geen hardwaredefect.",
        "checks": [
          {
            "action": "Laat de melder op een lege oefenpagina tonen wat de stylus doet, zonder bestaande lesnotities te wijzigen.",
            "result": "De app reageert direct en tekent een selectiekader. Het signaal van de stylus wordt ontvangen."
          },
          {
            "action": "Controleer in de app welk gereedschap als actief wordt weergegeven.",
            "result": "Selecteren is actief; het pengereedschap is niet geselecteerd."
          },
          {
            "action": "Laat de melder het pengereedschap kiezen en op de lege oefenpagina een lijn schrijven.",
            "result": "Er verschijnt een vloeiende lijn op de oefenpagina. De app hoeft niet opnieuw te worden geïnstalleerd."
          },
          {
            "action": "Laat de melder zelf tussen selecteren en schrijven wisselen en de oefenpagina opslaan.",
            "result": "Beide functies werken zoals bedoeld. De melder bevestigt het onderscheid te begrijpen en weer notities te kunnen maken."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Gebruik van goedgekeurde zakelijke software op een zakelijke tablet valt binnen de eerstelijnsondersteuning. Kleine hinder voor één gebruiker geeft P4."
        },
        "escalation": {
          "recipient": null,
          "when": "Niet nodig bij het beschreven resultaat. Als de goedgekeurde app ondanks de juiste instelling niet werkt, escaleren bij onvoldoende kennis of uiterlijk na 15 minuten actief onderzoek; bij aantoonbare technische hardwareklachten overleggen over AAdrie.",
          "required_in_authored_path": false,
          "fallback_recipient": "sAArtje"
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Zakelijke software",
          "subcategory": "Notitie-app en stylusgebruik",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Verschil tussen selecteren en schrijven uitgelegd. Melder heeft op een oefenpagina zelfstandig geschreven, gewisseld en opgeslagen. Bevestiging ontvangen; eerst opgelost en daarna gesloten."
        },
        "asset_handling": "Geen tablet of stylus innemen, omruilen of repareren. Alleen de normale appinstelling is gewijzigd. De zichtbare koptelefoon heeft geen rol in deze fictieve hulpvraag.",
        "closing_reply": "De pen werkte; in de app stond het selectiegereedschap aan. U hebt het pengereedschap gekozen en zelf getest dat schrijven en opslaan weer lukt. Ik heb de uitleg vastgelegd en het ticket na uw bevestiging gesloten.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-06"
      }
    },
    {
      "id": "BALIE-07",
      "slug": "ariane",
      "label": "Ariane",
      "image": {
        "slug": "ariane",
        "filename": "ariane.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet met stylus",
        "secondary_devices": [
          "Witte stylus"
        ],
        "visual_evidence": [
          "Grote dunne grijze tablet met Apple-logo en één zichtbare achtercamera. Een witte stylus wordt naar de schermzijde gericht. Geen toetsenbord zichtbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Tablet en stylus zijn binnen het beeldkader aanwezig.",
          "Rood/gele en lichte randresten zijn zichtbaar rond het haar en langs de lichte trui."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/ariane.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/ariane.png",
          "sha256": "73af136a8b2ee06b93c06d25cde7f127e9ddc4963849269388fae6ea70aa74f7",
          "width": 1278,
          "height": 1230,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/ariane.png"
        },
        "src": "../assets/bezoekers/ariane.png"
      },
      "scenario": {
        "slug": "ariane",
        "title": "Vier zakelijke tablets hebben lokaal geen netwerktoegang",
        "target_device_type": "tablet",
        "ownership": "zakelijk",
        "opening": "In dit lokaal kunnen vier schooltablets geen lesmateriaal openen. We zijn met het zakelijke wifi verbonden, maar de les kan zo niet beginnen.",
        "facts": {
          "location": "Eén leslokaal in de school",
          "onset": "Direct bij het begin van de huidige les; in de vorige les werkte de toegang nog",
          "error_message": "De pagina kan niet worden bereikt",
          "impact": "meerdere gebruikers",
          "urgency": "hoog",
          "workaround": "Geen bruikbaar alternatief voor deze les; het benodigde materiaal is alleen online en er is geen ander beschikbaar leslokaal"
        },
        "intake_questions": [
          "Wat zijn uw naam, afdeling en contactgegevens, en om welk leslokaal gaat het?",
          "Hoeveel gebruikers en zakelijke apparaten ondervinden dit probleem?",
          "Welke dienst probeert u te openen, wat is de foutmelding en wanneer werkte die voor het laatst?",
          "Zijn de apparaten verbonden met het bedoelde zakelijke netwerk en werkt toegang in andere ruimten wel?",
          "Kan de les op een afgesproken andere manier doorgaan, of ligt het werk stil?"
        ],
        "diagnosis_fictional": "Fictief oefengegeven: de netwerkverbinding van het toegangspunt voor dit lokaal is onderbroken. Apparaten tonen nog verbinding met wifi, maar bereiken de zakelijke diensten niet. De eerste lijn ziet alleen de aanwijzingen; AAdrie stelt de technische oorzaak vast.",
        "checks": [
          {
            "action": "Controleer bestaande tickets en leg het lokaal, aantal getroffen apparaten en ontbreken van een bruikbaar lesalternatief vast.",
            "result": "In deze oefening zijn vier gebruikers in één lokaal getroffen en is nog geen overeenkomend ticket aanwezig. Impact is meerdere gebruikers en urgentie hoog."
          },
          {
            "action": "Controleer op één getroffen tablet of wifi aanstaat en het bedoelde zakelijke netwerk is geselecteerd; verander geen beheerinstellingen.",
            "result": "Wifi staat aan en het juiste zakelijke netwerk wordt als verbonden weergegeven."
          },
          {
            "action": "Vergelijk een bekende zakelijke testpagina op de getroffen tablet en een beschikbare zakelijke tablet in een aangrenzende ruimte.",
            "result": "De pagina faalt in het getroffen lokaal en opent in de andere ruimte. Het probleem is niet organisatiebreed."
          },
          {
            "action": "Overleg direct met AAdrie over de P2-netwerkstoring, draag de concrete testresultaten over en controleer of de melding is overgenomen.",
            "result": "AAdrie bevestigt overname. Er is nog geen herstel; de eerste lijn plant de volgende statusupdate uiterlijk over één uur en bewaakt de voortgang."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke tablets en het schoolnetwerk vallen binnen de SLA. Meerdere gebruikers met stilgelegd werk en geen bruikbaar alternatief geven P2. Specialistische hulp is nodig, dus direct overleg met AAdrie."
        },
        "escalation": {
          "recipient": "AAdrie",
          "when": "Direct overleggen zodra de P2-storing en behoefte aan netwerkspecialistische hulp duidelijk zijn. Geef lokaal, impact, urgentie, foutmelding en vergelijkende tests mee; controleer overname en geef ieder uur een statusupdate.",
          "required_in_authored_path": true
        },
        "ticket": {
          "kind": "Storing",
          "category": "Netwerk en verbindingen",
          "subcategory": "Zakelijke wifi in leslokaal",
          "priority": "P2",
          "completion_status": "In behandeling",
          "completion_note": "Vier gebruikers zonder bruikbaar lesalternatief. Juiste wifi bevestigd; zakelijke testpagina werkt in andere ruimte. AAdrie heeft de P2 overgenomen. Nog niet opgelost; na technische terugkoppeling toegang met de melder en een tweede getroffen gebruiker testen."
        },
        "asset_handling": "Tablets blijven bij de gebruikers. Leg beschikbare bestaande assetkenmerken en het lokaal vast. Geen toegangspunt of netwerkapparatuur herstarten, loskoppelen of beheren zonder bevoegdheid en toestemming.",
        "closing_reply": "De storing treft meerdere tablets in dit lokaal; in de andere ruimte werkt de zakelijke testpagina wel. AAdrie heeft de melding als P2 overgenomen. Uw ticket blijft open. Ik geef uiterlijk over één uur een statusupdate en test de toegang met u zodra herstel is gemeld.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-07"
      }
    },
    {
      "id": "BALIE-08",
      "slug": "arjen-lubach",
      "label": "Arjen Lubach",
      "image": {
        "slug": "arjen-lubach",
        "filename": "arjen-lubach.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet met Apple-logo",
        "secondary_devices": [
          "Analoog polshorloge; geen duidelijke smartwatch"
        ],
        "visual_evidence": [
          "Dunne grijze tablet met Apple-logo, afgeronde hoeken en één achtercamera, gedragen in één hand. Geen laptopbasis of toetsenbord zichtbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het hoofdapparaat is niet afgesneden en blijft herkenbaar ondanks de hand ervoor.",
          "Kleine rode en grijze randresten zijn zichtbaar boven het haar en rond de oren."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/arjen-lubach.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/arjen-lubach.png",
          "sha256": "a5183a5bfdf57df8a931c27331778cd7201501f35b9fe21ac0725cefc98fe2b1",
          "width": 1278,
          "height": 1230,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/arjen-lubach.png"
        },
        "src": "../assets/bezoekers/arjen-lubach.png"
      },
      "scenario": {
        "slug": "arjen-lubach",
        "title": "Bestaande gedeelde mailbox openen op een zakelijke tablet",
        "target_device_type": "tablet",
        "ownership": "zakelijk",
        "opening": "Ik heb al toestemming voor de teammailbox, maar op mijn zakelijke tablet zie ik alleen mijn persoonlijke zakelijke postvak. Hoe open ik de gedeelde mailbox?",
        "facts": {
          "location": "Werkruimte onderwijsplanning",
          "onset": "Eerste gebruik van de teammailbox via webmail op deze tablet",
          "error_message": "Geen foutmelding; alleen het eigen zakelijke postvak is geopend",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "De melder kan de teammailbox op de gebruikelijke zakelijke werkplek openen"
        },
        "intake_questions": [
          "Wat zijn uw naam, afdeling en geregistreerde contactgegevens?",
          "Welke goedgekeurde teammailbox wilt u openen en werkt die op uw gebruikelijke zakelijke werkplek?",
          "Is er een bestaande goedkeuring voor uw toegang tot deze mailbox?",
          "Ziet u een foutmelding of zoekt u de manier om de gedeelde mailbox te openen?"
        ],
        "diagnosis_fictional": "Fictief oefengegeven: de melder beschikt al over de goedgekeurde toegang. De webmail toont standaard alleen het eigen postvak; de gedeelde mailbox is op deze tablet nog niet geopend. Er ontbreekt geen recht.",
        "checks": [
          {
            "action": "Verifieer de identiteit via de bestaande procedure voordat toegang tot een gedeelde mailbox wordt besproken. Vraag geen wachtwoord of MFA-code.",
            "result": "Identiteit en zakelijke taak zijn bevestigd. De melder is zelfstandig aangemeld bij het eigen zakelijke account."
          },
          {
            "action": "Controleer de bestaande goedgekeurde aanvraag of de voor de eerste lijn toegankelijke rechteninformatie, zonder rechten te wijzigen.",
            "result": "De reeds toegekende toegang tot de bedoelde teammailbox is bevestigd."
          },
          {
            "action": "Laat de melder via de normale webmailfunctie de bedoelde gedeelde mailbox openen.",
            "result": "De teammailbox opent met het eigen zakelijke account en de bestaande rechten. Er is geen apart wachtwoord voor de teammailbox nodig."
          },
          {
            "action": "Laat de melder de mailbox sluiten en zelfstandig opnieuw openen; controleer alleen dat de juiste mailboxnaam en mappen zichtbaar zijn.",
            "result": "De melder opent de juiste teammailbox opnieuw en bevestigt dat de werkwijze duidelijk is. Berichtinhoud is niet overgenomen in het ticket."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Gebruik van zakelijke webmail en bestaande zakelijke toegangsrechten valt binnen de SLA. Een informatievraag van één gebruiker met een bruikbaar alternatief geeft P4."
        },
        "escalation": {
          "recipient": null,
          "when": "Niet nodig bij het beschreven resultaat. Als bestaande toestemming niet te verifiëren is of de juiste mailbox toch toegang weigert, geen rechten omzeilen en escaleren bij onvoldoende bevoegdheid of uiterlijk na 15 minuten actief onderzoek.",
          "required_in_authored_path": false,
          "fallback_recipient": "sAArtje"
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Zakelijke software",
          "subcategory": "Gedeelde mailbox openen",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Identiteit en bestaande goedkeuring gecontroleerd. Geen rechten gewijzigd. Melder heeft de teammailbox zelfstandig opnieuw geopend en bevestigt de uitleg. Eerst opgelost geregistreerd en daarna gesloten."
        },
        "asset_handling": "Geen fysieke inname of apparaatwijziging nodig. Geen gedeeld wachtwoord vragen of instellen. De melder blijft het eigen zakelijke account met bestaande toegang gebruiken.",
        "closing_reply": "Uw toegang was al in orde. U hebt nu gezien hoe u de teammailbox via uw eigen zakelijke account opent en dit zelfstandig herhaald. Ik heb de uitleg en uw bevestiging vastgelegd en de melding gesloten.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-08"
      }
    },
    {
      "id": "BALIE-09",
      "slug": "bankzitters",
      "label": "Bankzitters",
      "image": {
        "slug": "bankzitters",
        "filename": "bankzitters.png",
        "main_device": "laptop",
        "device_label_nl": "Open laptop op tafel",
        "secondary_devices": [
          "Grote headset op het hoofd van de persoon links",
          "Analoog polshorloge bij de persoon linksvoor"
        ],
        "visual_evidence": [
          "Voor vier personen staat een open laptop met zichtbaar deel van toetsenbordbasis en zijpoorten. Het deksel draagt een blauw hoofdtelefoonlogo en de letters AA. Links is een grote headset zichtbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Een aanzienlijke fotografische, onscherpe achtergrond blijft zichtbaar boven en tussen de personen.",
          "Een groot donker tafelvlak blijft onderaan zichtbaar en loopt tot de onderrand en hoeken.",
          "Dit bestand oogt daardoor anders dan de vrijstaande losse bezoekersportretten.",
          "De laptop is niet door het kader afgesneden; de personen aan de zijkanten wel."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/bankzitters.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/bankzitters.png",
          "sha256": "57c2b22fd8abdb3b0637f881c82bbe891a45945da05668cee8222d8120a948f8",
          "width": 1536,
          "height": 1024,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/bankzitters.png"
        },
        "src": "../assets/bezoekers/bankzitters.png"
      },
      "scenario": {
        "slug": "bankzitters",
        "title": "Gedeelde zakelijke laptop kan project niet lokaal opslaan",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Wij gebruiken deze zakelijke laptop om lesmateriaal voor te bereiden. Het programma kan ons project niet meer lokaal opslaan en meldt dat de opslag vol is. Op de zakelijke gedeelde locatie kunnen we nog wel bewaren.",
        "facts": {
          "location": "Ruimte voor het maken van digitaal lesmateriaal",
          "onset": "Tijdens het voorbereiden van het huidige project, nadat tijdelijke exportbestanden zijn aangemaakt",
          "error_message": "Onvoldoende vrije opslagruimte",
          "impact": "meerdere gebruikers",
          "urgency": "normaal",
          "workaround": "De betrokken medewerkers kunnen het project tijdelijk op de goedgekeurde zakelijke gedeelde locatie opslaan"
        },
        "intake_questions": [
          "Wie is de contactpersoon voor de groep, bij welke afdeling hoort u en hoe kunnen we u bereiken?",
          "Welke zakelijke laptop en goedgekeurde toepassing gebruiken jullie, en wat is de exacte foutmelding?",
          "Hoeveel medewerkers worden geraakt en lukt opslaan op de goedgekeurde zakelijke gedeelde locatie nog?",
          "Zijn er vlak voor de melding tijdelijke bestanden gemaakt en staat het huidige project veilig opgeslagen?"
        ],
        "diagnosis_fictional": "Fictief oefengegeven: door tijdelijke exportbestanden is te weinig lokale opslagruimte over. De opslaghardware en de zakelijke gedeelde locatie functioneren. De gegevens van het project zijn via het afgesproken alternatief veiliggesteld.",
        "checks": [
          {
            "action": "Controleer of de actuele projectversie op de goedgekeurde zakelijke gedeelde locatie staat en door de contactpersoon kan worden geopend.",
            "result": "De contactpersoon opent de juiste actuele versie. Het tijdelijke alternatief werkt en projectverlies is niet gemeld."
          },
          {
            "action": "Controleer de gewone opslagweergave en vergelijk de beschikbare ruimte met de melding van de toepassing.",
            "result": "De lokale opslag is vrijwel vol; de foutmelding past bij het tekort aan vrije ruimte. Andere zakelijke opslag is bereikbaar."
          },
          {
            "action": "Bekijk met de contactpersoon welke bestanden door de goedgekeurde standaardopruimfunctie als tijdelijke bestanden worden aangemerkt, zonder projectmappen of persoonlijke bestanden te selecteren.",
            "result": "Er staan tijdelijke exportbestanden klaar voor de standaardopruiming. De contactpersoon bevestigt dat de actuele projectversie niet in die selectie zit."
          },
          {
            "action": "Laat de contactpersoon uitsluitend de gecontroleerde tijdelijke selectie via de normale gebruikersfunctie opruimen; gebruik geen beheerrechten.",
            "result": "De tijdelijke bestanden zijn verwijderd en er is weer voldoende vrije ruimte. Projectbestanden en de gedeelde opslag zijn ongewijzigd."
          },
          {
            "action": "Laat de contactpersoon een testproject lokaal opslaan, sluiten en opnieuw openen, en de bruikbaarheid voor de betrokken medewerkers bevestigen.",
            "result": "Het testproject opent zonder fout. De contactpersoon bevestigt namens de betrokken medewerkers dat lokaal werken weer mogelijk is."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Gedeelde zakelijke laptop en goedgekeurde zakelijke software vallen binnen de SLA. Meerdere gebruikers kunnen met een afgesproken alternatief beperkt doorwerken: urgentie normaal en P3."
        },
        "escalation": {
          "recipient": null,
          "when": "Niet nodig bij het beschreven resultaat. Escaleren als standaardopruiming onvoldoende ruimte vrijmaakt, beheerrechten nodig zijn of opslagfouten blijven bestaan, uiterlijk na 15 minuten actief onderzoek. Geen extra bestanden verwijderen zonder vastgestelde toestemming.",
          "required_in_authored_path": false,
          "fallback_recipient": "AAdrie"
        },
        "ticket": {
          "kind": "Storing",
          "category": "Hardware en opslag",
          "subcategory": "Volle lokale opslag",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "Actueel project op goedgekeurde gedeelde locatie gecontroleerd. Uitsluitend gecontroleerde tijdelijke bestanden via standaardfunctie opgeruimd. Lokaal testproject opgeslagen en heropend; groepscontactpersoon bevestigt herstel. Eerst opgelost en daarna gesloten."
        },
        "asset_handling": "Geen laptop innemen, opslagonderdeel vervangen of model verzinnen. Gebruik het bestaande assetkenmerk als dat beschikbaar is. Geen bronmateriaal, projectmappen of persoonlijke bestanden verwijderen; documenteer de afgesproken tijdelijke selectie.",
        "closing_reply": "De lokale opslag was vol door tijdelijke bestanden. De actuele projectversie stond veilig op de afgesproken zakelijke locatie. Na gecontroleerde opruiming is een lokaal testproject succesvol opgeslagen en heropend. Jullie contactpersoon heeft het herstel bevestigd; de melding is gesloten.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-09"
      }
    },
    {
      "id": "BALIE-10",
      "slug": "bram-krikke",
      "label": "Bram Krikke",
      "image": {
        "slug": "bram-krikke",
        "filename": "bram-krikke.png",
        "main_device": "smartphone",
        "device_label_nl": "Smartphone",
        "secondary_devices": [],
        "visual_evidence": [
          "Donkere telefoon in portretstand met drie achtercamera's, op borsthoogte in één hand gehouden. De vorm en grootte zijn duidelijk die van een smartphone."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "De smartphone is niet door het beeldkader afgesneden; het onderste deel wordt door de hand bedekt.",
          "Lichte rafelranden zijn zichtbaar langs delen van de schouders en mouwen, met kleine rode randresten nabij het hoofd."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/bram-krikke.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/bram-krikke.png",
          "sha256": "e13c6f8012d91a7b79ae7b03b4615343678e7b38f5e65191d43d78b6dbbbf53a",
          "width": 800,
          "height": 800,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/bram-krikke.png"
        },
        "src": "../assets/bezoekers/bram-krikke.png"
      },
      "scenario": {
        "slug": "bram-krikke",
        "title": "Zakelijke agenda toont afspraken maar geen herinneringen",
        "target_device_type": "smartphone",
        "ownership": "zakelijk",
        "opening": "Mijn werkafspraken staan wel op mijn zakelijke telefoon, maar ik krijg geen herinnering meer. Ik heb vorige week iets aan de stille uren van de agenda-app veranderd.",
        "facts": {
          "location": "Werkplek leerlingadministratie",
          "onset": "Sinds het aanpassen van stille uren in de goedgekeurde agenda-app vorige week",
          "error_message": "Geen foutmelding; geplande herinneringen verschijnen niet",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "De melder kan de actuele agenda openen en afspraken handmatig raadplegen"
        },
        "intake_questions": [
          "Wat zijn uw naam, afdeling en contactgegevens?",
          "Gaat het om uw zakelijke smartphone en de goedgekeurde zakelijke agenda-app?",
          "Zijn de afspraken zelf actueel en ontbreken alleen de herinneringen?",
          "Welke instelling is vorige week aangepast en gelden de stille uren misschien ook overdag?"
        ],
        "diagnosis_fictional": "Fictief oefengegeven: de ingestelde stille uren van de goedgekeurde agenda-app beslaan per ongeluk de hele werkdag. Afspraken synchroniseren normaal en er is geen toesteldefect.",
        "checks": [
          {
            "action": "Laat de melder de app openen en een zelf herkende recente werkafspraak controleren zonder afspraakinhoud in het ticket te kopiëren.",
            "result": "De afspraak is actueel zichtbaar. Het probleem betreft de herinneringen, niet het ophalen van de agenda."
          },
          {
            "action": "Controleer via de normale gebruikersinstellingen of meldingen voor de goedgekeurde app zijn toegestaan.",
            "result": "Meldingen zijn toegestaan; er is geen ontbrekende meldingstoestemming."
          },
          {
            "action": "Bekijk met de melder het schema voor stille uren en laat de melder de gewenste tijden instellen.",
            "result": "Het oude schema besloeg de hele werkdag. De melder past het schema aan zodat tijdens de gewenste werktijd herinneringen mogen verschijnen."
          },
          {
            "action": "Laat de melder een tijdelijke testafspraak zonder deelnemers maken met een korte herinnering, de melding afwachten en de testafspraak daarna verwijderen.",
            "result": "De herinnering verschijnt op het verwachte moment. De melder bevestigt dat het werkt; er zijn geen uitnodigingen naar anderen verstuurd."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Instellingen van goedgekeurde zakelijke software op een zakelijke smartphone vallen binnen eerstelijnsondersteuning. Eén gebruiker met kleine hinder en een bruikbare agenda geeft P4."
        },
        "escalation": {
          "recipient": null,
          "when": "Niet nodig bij het beschreven resultaat. Als herinneringen met juiste gebruikersinstellingen blijven ontbreken, escaleren voor de zakelijke toepassing bij onvoldoende bevoegdheid of uiterlijk na 15 minuten actief onderzoek.",
          "required_in_authored_path": false,
          "fallback_recipient": "sAArtje"
        },
        "ticket": {
          "kind": "Storing",
          "category": "Zakelijke software",
          "subcategory": "Agendaherinneringen",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Actuele agenda en meldingstoestemming gecontroleerd. Stille uren door melder aangepast. Tijdelijke testafspraak zonder deelnemers gaf de verwachte herinnering; test opgeruimd en herstel bevestigd. Eerst opgelost en daarna gesloten."
        },
        "asset_handling": "Geen smartphone-inname, reset of herinstallatie. Alleen de normale meldingstijden van de zakelijke agenda-app zijn met de melder aangepast; er zijn geen accountgegevens of inloggeheimen nodig.",
        "closing_reply": "De afspraken kwamen goed binnen, maar de stille uren blokkeerden herinneringen tijdens uw werkdag. U hebt de gewenste tijden ingesteld en de testherinnering ontvangen. Ik heb uw bevestiging geregistreerd en de melding gesloten.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "smartphone",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-10"
      }
    },
    {
      "id": "BALIE-11",
      "slug": "chantal-janzen",
      "label": "Chantal Janzen",
      "image": {
        "slug": "chantal-janzen",
        "filename": "chantal-janzen.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet",
        "secondary_devices": [
          "Witte stylus"
        ],
        "visual_evidence": [
          "Groot plat rechthoekig apparaat met Apple-logo en twee cameracirkels aan de achterzijde. Er is geen toetsenbord zichtbaar. De andere hand houdt een witte stylus vast. De bestandsnaam is uitsluitend als aangeleverd label gebruikt."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Tablet en stylus zijn zichtbaar; een deel van de tablet wordt op natuurlijke wijze door de hand bedekt.",
          "Geen tafel of grote achtergrondresten zichtbaar.",
          "Op de donkere weergave zijn witte en gekleurde randjes zichtbaar rond haar, kleding en de rechte onderrand; boven het haar zit een kleine lichte rest. De uitsnijding verdient randcontrole."
        ],
        "needs_clarification": false,
        "proposed_issue_nl": "Fictief scenario: De zakelijke tablet synchroniseert de werknotities niet met het bedrijfsaccount.",
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/chantal-janzen.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/chantal-janzen.png",
          "sha256": "9a105be0fac1d97a86129e430af5479ad090b4061f2ced4f4d28d69fc96df285",
          "width": 1199,
          "height": 1312,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/chantal-janzen.png"
        },
        "src": "../assets/bezoekers/chantal-janzen.png"
      },
      "scenario": {
        "slug": "chantal-janzen",
        "title": "Werknotities synchroniseren niet op de zakelijke tablet",
        "target_device_type": "tablet",
        "ownership": "zakelijk",
        "opening": "Goedemorgen, de nieuwe notities op mijn zakelijke tablet verschijnen niet op mijn andere werkplek. Kunt u mij helpen?",
        "facts": {
          "location": "Kantoor, vergaderruimte; de bezoeker meldt zich bij de servicebalie.",
          "onset": "Sinds de eerste vergadering van vanochtend.",
          "error_message": "In de goedgekeurde notitie-app staat: Automatische synchronisatie uitgeschakeld.",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "Bestaande notities zijn beschikbaar via de zakelijke webomgeving. Nieuwe notities blijven voorlopig alleen op de tablet staan."
        },
        "intake_questions": [
          "Wat zijn uw naam, afdeling en zakelijke contactgegevens, en is dit de tablet van de organisatie?",
          "In welke goedgekeurde app werkt u en wat is de exacte melding?",
          "Sinds wanneer blijven nieuwe notities achter en hebben collega's hetzelfde probleem?",
          "Kunt u voorlopig met de bestaande notities werken en is er vandaag een specifieke deadline?"
        ],
        "diagnosis_fictional": "In deze fictieve casus staat automatische synchronisatie in de goedgekeurde notitie-app uit. Er is geen tabletdefect vastgesteld. Deze oorzaak is een oefengegeven en is niet uit de afbeelding afgeleid.",
        "checks": [
          {
            "action": "Controleer het zakelijke eigendom, de goedgekeurde app en eventuele bestaande of algemene storingsmeldingen.",
            "result": "De tablet en app vallen binnen de dienstverlening. Er is geen bestaand ticket of algemene storing; alleen deze gebruiker is geraakt."
          },
          {
            "action": "Controleer de wifi-status en laat de gebruiker een toegestane interne webpagina openen.",
            "result": "De tablet heeft een werkende zakelijke wifi-verbinding en de interne pagina opent."
          },
          {
            "action": "Laat de gebruiker in het accountoverzicht controleren of het juiste bedrijfsaccount is aangemeld, zonder wachtwoord of MFA-code te delen.",
            "result": "Het juiste bedrijfsaccount is actief. Er hoeft geen account of wachtwoord te worden gewijzigd."
          },
          {
            "action": "Bekijk samen de gewone synchronisatie-instelling en schakel automatische synchronisatie met toestemming van de gebruiker weer in.",
            "result": "De uitgeschakelde instelling wordt ingeschakeld. De app verwerkt de wachtende notities zonder beheerrechten of gegevensverwijdering."
          },
          {
            "action": "Maak samen een onschuldige testnotitie en controleer de zichtbaarheid in de zakelijke webomgeving.",
            "result": "De testnotitie en de eerder ontbrekende notities verschijnen. De gebruiker bevestigt dat de oorspronkelijke hulpvraag is opgelost."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke tablets en goedgekeurde zakelijke software vallen binnen de SLA. Eén gebruiker met normaal urgente werkbeperking krijgt P3: reactie binnen één uur en een streefoplossing binnen acht werkuren."
        },
        "escalation": {
          "recipient": null,
          "when": "In deze uitgewerkte afloop is geen escalatie nodig. Als synchronisatie na de standaardcontroles blijft falen, escaleert de eerste lijn naar sAArtje, uiterlijk na vijftien minuten actief onderzoek of eerder bij onvoldoende rechten of dreigende SLA-overschrijding. Geef het ticket, impact, urgentie, melding, controles en contactgegevens mee en controleer de overname.",
          "required_in_authored_path": false,
          "fallback_recipient": "sAArtje"
        },
        "ticket": {
          "kind": "Storing",
          "category": "Software",
          "subcategory": "Zakelijke tablet / synchronisatie",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "De gewone synchronisatie-instelling is ingeschakeld. Synchronisatie is samen getest en door de gebruiker bevestigd. Acties, resultaten en bevestiging zijn vastgelegd; sluit volgens de SLA na bevestiging en heropen als hetzelfde probleem terugkomt."
        },
        "asset_handling": "Controleer een werkelijk aanwezig zakelijk inventarislabel tegen de inventaris en koppel alleen de bevestigde tablet. Ontbreekt het label of de registratie, leg dan het opgegeven zakelijke eigendom en toesteltype vast zonder een ander apparaat te koppelen. Merk, model en serienummer worden uitsluitend uit geverifieerde registratie overgenomen, nooit uit de afbeelding.",
        "closing_reply": "Uw notities worden weer gesynchroniseerd. We hebben samen gecontroleerd dat ook de ontbrekende notities op uw werkplek verschijnen. Ik heb de oplossing vastgelegd. Komt hetzelfde probleem terug, vermeld dan dit ticket; dan pakken we de melding weer op.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-11"
      }
    },
    {
      "id": "BALIE-12",
      "slug": "don-de-jong",
      "label": "Don de Jong",
      "image": {
        "slug": "don-de-jong",
        "filename": "don-de-jong.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet",
        "secondary_devices": [
          "Koptelefoon om de nek"
        ],
        "visual_evidence": [
          "Groot dun apparaat met Apple-logo en twee cameracirkels aan de achterzijde; geen scharnier of toetsenbord zichtbaar. Het formaat ten opzichte van de hand past bij een tablet. Een grote koptelefoon ligt om de nek. De bestandsnaam is uitsluitend als aangeleverd label gebruikt."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Tablet is vrijwel volledig zichtbaar en komt rechts dicht bij de beeldrand; geen belangrijk deel van het apparaat is afgesneden.",
          "Pet en onderkant van het bovenlichaam raken de beeldrand.",
          "Geen tafel of grote achtergrondresten zichtbaar; dunne gekleurde randjes langs enkele contouren."
        ],
        "needs_clarification": false,
        "proposed_issue_nl": "Fictief scenario: Op de zakelijke tablet lukt aanmelden bij de bedrijfsapp niet.",
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/don-de-jong.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/don-de-jong.png",
          "sha256": "b3f910192e7c5a15308b1411473978d3dd67f17d57ffe539eaca6ba904567fc7",
          "width": 1199,
          "height": 1312,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/don-de-jong.png"
        },
        "src": "../assets/bezoekers/don-de-jong.png"
      },
      "scenario": {
        "slug": "don-de-jong",
        "title": "Geen toegang tot een goedgekeurde app op de zakelijke tablet",
        "target_device_type": "tablet",
        "ownership": "zakelijk",
        "opening": "Ik kan op mijn zakelijke tablet wel aanmelden, maar daarna krijg ik geen toegang tot onze bedrijfsapp. Kunt u uitzoeken wat er aan de hand is?",
        "facts": {
          "location": "Kantoor, gezamenlijke werkruimte; melding aan de servicebalie.",
          "onset": "Sinds de eerste aanmelding van vanochtend.",
          "error_message": "U hebt geen toegang tot deze toepassing.",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "Andere goedgekeurde toepassingen blijven beschikbaar. De gebruiker kan andere werkzaamheden uitvoeren, maar de taak in deze bedrijfsapp blijft geblokkeerd."
        },
        "intake_questions": [
          "Mag ik uw naam, afdeling en zakelijke contactgegevens noteren en bevestigen dat deze tablet van de organisatie is?",
          "Welke goedgekeurde bedrijfsapp betreft het, en verschijnt de melding voor of na het aanmelden?",
          "Wat is de exacte melding en wanneer werkte deze toegang voor het laatst?",
          "Hebben collega's ook problemen en welke werkzaamheden kunt u ondertussen nog uitvoeren?"
        ],
        "diagnosis_fictional": "Fictieve werkhypothese: een autorisatieprobleem voor de bedrijfsapp. Het juiste account kan aanmelden, maar toegang tot de toepassing wordt geweigerd. De definitieve oorzaak moet door sAArtje worden onderzocht; er is geen hardwaredefect vastgesteld of uit de afbeelding afgeleid.",
        "checks": [
          {
            "action": "Controleer het zakelijke toestel, de goedkeuring van de app en bestaande storingsmeldingen.",
            "result": "Toestel en app vallen binnen de SLA. Er is geen duplicaat of bekende algemene storing; collega's melden geen toegangsprobleem."
          },
          {
            "action": "Laat een toegestane interne webpagina en de aanmeldpagina van de bedrijfsapp openen.",
            "result": "Beide pagina's laden. De netwerkverbinding werkt en de aanmeldvoorziening is bereikbaar."
          },
          {
            "action": "Verifieer de identiteit volgens de bestaande procedure en laat de gebruiker zelf het actieve account controleren.",
            "result": "Het juiste bedrijfsaccount is actief. De gebruiker voert eventuele aanmelding zelf uit; wachtwoord en MFA-code worden niet gevraagd of vastgelegd."
          },
          {
            "action": "Laat de gebruiker de app normaal afsluiten en opnieuw openen en, waar toegestaan, opnieuw aanmelden zonder lokale gegevens te wissen.",
            "result": "Aanmelden lukt opnieuw, maar dezelfde toegangsweigering verschijnt daarna. Er zijn geen beheerrechten gebruikt."
          },
          {
            "action": "Controleer met de gebruiker de goedgekeurde webversie van dezelfde toepassing.",
            "result": "Ook de webversie weigert toegang met dezelfde melding. De eerste lijn wijzigt geen rechten en draagt de bevindingen over aan sAArtje."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke tablets, goedgekeurde applicaties en accountondersteuning vallen binnen de SLA. Eén gebruiker met normaal urgente beperking krijgt P3: reactie binnen één uur en een streefoplossing binnen acht werkuren."
        },
        "escalation": {
          "recipient": "sAArtje",
          "when": "Zodra de standaardcontroles het probleem niet oplossen en rechtenonderzoek nodig blijkt, uiterlijk na vijftien minuten actief onderzoek. Draag ticketnummer, contactgegevens, impact, urgentie, exacte melding en controles over en bevestig de overname. De eerste lijn bewaakt de voortgang, geeft een update bij dreigende overschrijding en test een teruggekoppelde oplossing samen met de gebruiker.",
          "required_in_authored_path": true
        },
        "ticket": {
          "kind": "Storing",
          "category": "Accounts en rechten",
          "subcategory": "Zakelijke tablet / applicatietoegang",
          "priority": "P3",
          "completion_status": "In behandeling",
          "completion_note": "Standaardcontroles uitgevoerd; toegang blijft geweigerd. Met alle bevindingen doorgezet naar sAArtje voor rechtenonderzoek. De gebruiker is geïnformeerd over de vervolgstap en kan andere werkzaamheden uitvoeren. Doorzetten is geen oplossing: het ticket blijft open tot herstel of een afgesproken alternatief is getest en bevestigd."
        },
        "asset_handling": "Koppel alleen een geverifieerde registratie van deze zakelijke tablet. Leg bij ontbrekende inventarisgegevens het toesteltype en het door de gebruiker bevestigde zakelijke eigendom vast en laat de registratie aanvullen; verzin geen inventarisnummer. Neem merk, model en serienummer alleen uit geverifieerde gegevens over en sla geen wachtwoord of MFA-code op.",
        "closing_reply": "Uw tablet heeft verbinding en uw aanmelding werkt. De bedrijfsapp weigert daarna nog toegang. Daarom onderzoekt sAArtje de benodigde rechten. Uw ticket blijft in behandeling; wij bewaken de voortgang en laten u weten wat de volgende stap is.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-12"
      }
    },
    {
      "id": "BALIE-13",
      "slug": "dylan-haegens",
      "label": "Dylan Haegens",
      "image": {
        "slug": "dylan-haegens",
        "filename": "dylan-haegens.png",
        "main_device": "laptop",
        "device_label_nl": "Laptop",
        "secondary_devices": [
          "Koptelefoon om de nek"
        ],
        "visual_evidence": [
          "Opengeklapt apparaat met een groot schermdeksel, zichtbaar scharnierend onderstuk en een gedeeltelijk zichtbaar toetsenbord. Deze combinatie maakt het duidelijk een laptop. De bestandsnaam is uitsluitend als aangeleverd label gebruikt."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Laptop is volledig genoeg zichtbaar; de hand bedekt een deel van de onderrand, zonder dat de toestelcategorie twijfelachtig wordt.",
          "Geen tafel of grote achtergrondresten zichtbaar.",
          "Dunne rode en gele randjes zijn zichtbaar rond haar en hoofd; bovenlichaam is aan de onderkant afgesneden."
        ],
        "needs_clarification": false,
        "proposed_issue_nl": "Fictief scenario: De zakelijke laptop verbreekt tijdens het werken steeds de wifi-verbinding.",
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/dylan-haegens.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/dylan-haegens.png",
          "sha256": "14ffb581441a60fc7213f6033f20ea414320c9400123b297a767a26aee3ad992",
          "width": 1199,
          "height": 1312,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/dylan-haegens.png"
        },
        "src": "../assets/bezoekers/dylan-haegens.png"
      },
      "scenario": {
        "slug": "dylan-haegens",
        "title": "Zakelijke laptop verliest herhaaldelijk de wifi-verbinding",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Mijn zakelijke laptop valt tijdens het werken steeds van de wifi. Andere collega's lijken er geen last van te hebben. Kunt u dit bekijken?",
        "facts": {
          "location": "Kantoor, flexwerkruimte; de laptop is meegenomen naar de servicebalie.",
          "onset": "Sinds vanochtend; de verbinding valt na enkele minuten opnieuw weg.",
          "error_message": "Geen internetverbinding.",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "De gebruiker kan tijdelijk via een goedgekeurde bekabelde werkplek werken. Wisselen tussen werkruimten blijft daardoor beperkt."
        },
        "intake_questions": [
          "Wat zijn uw naam, afdeling en zakelijke contactgegevens, en is dit de laptop van de organisatie?",
          "Sinds wanneer valt de verbinding weg en op welke kantoorlocaties gebeurt dit?",
          "Wat meldt de laptop precies en hebben andere gebruikers op dezelfde plek ook problemen?",
          "Kunt u tijdelijk bekabeld werken, en welke werkzaamheden of deadlines worden geraakt?"
        ],
        "diagnosis_fictional": "Fictieve werkhypothese: een terugkerend wifi-probleem op deze zakelijke laptop. De oorzaak is na de standaardcontroles nog niet vastgesteld. AAdrie moet de draadloze verbinding en eventuele adapterinstellingen verder onderzoeken; een defect onderdeel wordt niet uit het beeld afgeleid.",
        "checks": [
          {
            "action": "Controleer de zakelijke registratie, bestaande tickets en de omvang op dezelfde kantoorlocatie.",
            "result": "Er is geen dubbel ticket of gemelde algemene storing. Andere zakelijke apparaten op dezelfde plek behouden hun verbinding; één gebruiker is geraakt."
          },
          {
            "action": "Controleer de gewone wifi-instelling, het geselecteerde goedgekeurde netwerk en de vliegtuigstand.",
            "result": "Wifi staat aan, vliegtuigstand staat uit en het juiste zakelijke netwerk is geselecteerd. De fout is hiermee niet verholpen."
          },
          {
            "action": "Laat de gebruiker na het opslaan van werk de verbinding opnieuw maken en de laptop één keer normaal herstarten.",
            "result": "De wifi keert tijdelijk terug, maar valt enkele minuten later opnieuw weg. De melding blijft reproduceerbaar."
          },
          {
            "action": "Vergelijk de verbinding op een tweede toegestane kantoorwerkplek zonder netwerkinfrastructuur of beheerinstellingen te wijzigen.",
            "result": "Het probleem volgt de laptop. Een andere zakelijke laptop op die plek blijft verbonden; er is nog geen definitieve technische oorzaak vastgesteld."
          },
          {
            "action": "Test met toestemming een bekende werkende, goedgekeurde bekabelde aansluiting en laat de gebruiker een zakelijke toepassing openen.",
            "result": "Bekabeld werken lukt stabiel en is als tijdelijke werkwijze beschikbaar. Het wifi-probleem blijft bestaan en vraagt onderzoek door AAdrie."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke laptops en netwerkondersteuning vallen binnen de SLA. Eén gebruiker met normaal urgente beperking krijgt P3: reactie binnen één uur en een streefoplossing binnen acht werkuren."
        },
        "escalation": {
          "recipient": "AAdrie",
          "when": "Na de mislukte standaardcontroles, uiterlijk na vijftien minuten actief onderzoek; eerder als specialistische rechten of kennis nodig zijn. Geef het ticketnummer, contactgegevens, impact, urgentie, foutmelding, uitgevoerde controles en werkende tijdelijke aansluiting mee. Controleer de overname, bewaak de voortgang en informeer de gebruiker bij dreigende overschrijding. Test een teruggekoppelde oplossing samen met de gebruiker.",
          "required_in_authored_path": true
        },
        "ticket": {
          "kind": "Storing",
          "category": "Netwerk",
          "subcategory": "Zakelijke laptop / wifi",
          "priority": "P3",
          "completion_status": "In behandeling",
          "completion_note": "Het wifi-probleem blijft na de standaardcontroles aanwezig. Een tijdelijke bekabelde werkplek is succesvol getest en met de gebruiker afgesproken. De melding is aan AAdrie overgedragen voor verder onderzoek en blijft in behandeling; er is nog geen definitief herstel bevestigd."
        },
        "asset_handling": "Controleer en koppel alleen het echte inventarislabel van de aanwezige zakelijke laptop. Registreer bij ontbrekende gegevens het bevestigde zakelijke eigendom en de omschrijving en laat de inventariscontrole opvolgen, zonder een standaardapparaat te koppelen. Leid merk, model, serienummer of technische defecten nooit uit de afbeelding af.",
        "closing_reply": "U kunt voorlopig op de bekabelde werkplek verder. De wifi-storing is nog niet opgelost; AAdrie onderzoekt die met de resultaten van onze controles. Ik heb de tijdelijke werkwijze vastgelegd en wij houden u op de hoogte van de voortgang.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-13"
      }
    },
    {
      "id": "BALIE-14",
      "slug": "enzo-knol",
      "label": "Enzo Knol",
      "image": {
        "slug": "enzo-knol",
        "filename": "enzo-knol.png",
        "main_device": "game_console",
        "device_label_nl": "Handheldspelconsole",
        "secondary_devices": [
          "Blauwe en rode zijcontroller aan de console",
          "Koptelefoon om de nek"
        ],
        "visual_evidence": [
          "De achterzijde van een handheldspelconsole is zichtbaar: zwarte centrale behuizing, ventilatieopeningen aan de bovenzijde, schouderknoppen en een blauwe en rode controller aan weerszijden. Dit is geen tablet of losse controller. De bestandsnaam is uitsluitend als aangeleverd label gebruikt."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Console en zijcontrollers staan geheel in beeld; de vingers bedekken delen van de controllers. Het scherm is van de kijker af gericht.",
          "Pet, delen van de armen en onderkant van het bovenlichaam raken de beeldrand.",
          "Geen tafel of grote achtergrondresten zichtbaar; plaatselijk dunne gekleurde contourrandjes."
        ],
        "needs_clarification": false,
        "proposed_issue_nl": "Fictief scenario: De handheldspelconsole maakt geen verbinding met wifi. Spelconsoles vallen buiten de huidige SLA; de medewerker licht dit toe en verwijst door.",
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/enzo-knol.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/enzo-knol.png",
          "sha256": "fcc18fe46179871cc50fa8963bfb1786d6c57de89a9e3ccbcd07018adbc2699a",
          "width": 1122,
          "height": 1402,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/enzo-knol.png"
        },
        "src": "../assets/bezoekers/enzo-knol.png"
      },
      "scenario": {
        "slug": "enzo-knol",
        "title": "Privéhandheldspelconsole kan niet online spelen",
        "target_device_type": "game_console",
        "ownership": "privé",
        "opening": "Mijn eigen handheldspelconsole kan thuis niet meer online spelen. Kunnen jullie de verbinding voor mij repareren?",
        "facts": {
          "location": "Thuis bij privégebruik; de hulpvraag wordt aan de servicebalie gesteld.",
          "onset": "Sinds gisteravond, volgens de bezoeker.",
          "error_message": "Kan geen verbinding maken met de online dienst, zoals door de bezoeker gemeld.",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "Er worden geen zakelijke werkzaamheden geraakt. De bezoeker kan voor deze privévraag contact opnemen met de winkel of ondersteuning van het apparaat."
        },
        "intake_questions": [
          "Is deze handheldspelconsole uw privé-eigendom?",
          "Gaat de vraag over online spelen of over een concrete zakelijke ICT-dienst?",
          "Sinds wanneer speelt dit en welke melding heeft u gezien?",
          "Worden er zakelijke werkzaamheden of andere medewerkers door geraakt?"
        ],
        "diagnosis_fictional": "Geen technische diagnose gesteld. Het niet kunnen online spelen is uitsluitend de fictieve klacht van de bezoeker. Het apparaat is een handheldspelconsole; de hulpvraag valt buiten de dienstverlening en wordt niet technisch onderzocht.",
        "checks": [
          {
            "action": "Vraag toesteltype, eigendom en gebruiksdoel uit.",
            "result": "De bezoeker bevestigt een privéhandheldspelconsole en privégebruik voor games, zonder vraag over zakelijke toegang."
          },
          {
            "action": "Vergelijk de hulpvraag met de dienstverlening in de SLA.",
            "result": "Spelconsoles en games zijn expliciet uitgesloten. De servicedesk neemt geen reparatie of technische verbindingscontrole aan."
          },
          {
            "action": "Controleer op een bestaande melding en registreer de scopevraag met de door de bezoeker genoemde klacht.",
            "result": "Er is geen bestaande melding. Eén gebruiker, lage urgentie en een informatievraag leiden tot P4; er wordt geen bedrijfsasset gekoppeld."
          },
          {
            "action": "Leg de grens uit en noem winkel of fabrikant als mogelijke externe route.",
            "result": "De bezoeker begrijpt waarom de servicedesk de console niet onderzoekt. Er wordt geen garantie of reparatietoezegging gedaan."
          },
          {
            "action": "Vraag of de uitleg duidelijk is en sluit de informatievraag met reden af.",
            "result": "De bezoeker bevestigt de uitleg. De hulpvraag is afgehandeld; de console blijft ongerepareerd en wordt niet naar de tweede lijn doorgestuurd."
          }
        ],
        "sla": {
          "disposition": "out_of_scope",
          "reason": "De SLA sluit spelconsoles en games expliciet uit. De bezoeker vraagt om herstel van een privéapparaat. Registreer, leg de grens uit, verwijs zo mogelijk door en sluit met reden af. De informatievraag krijgt P4; dit is geen reparatietoezegging."
        },
        "escalation": {
          "recipient": null,
          "when": "Deze privéreparatie wordt niet naar de tweede lijn doorgestuurd. Na uitleg kan de bezoeker zelf contact opnemen met de winkel of fabrikant.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Dienstverlening",
          "subcategory": "Privéspelconsole / buiten SLA",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Hulpvraag afgehandeld; apparaat niet gerepareerd. Privégebruik en uitsluiting van spelconsoles bevestigd, uitleg gegeven en extern verwezen. De bezoeker begrijpt de vervolgstap; geen technische controles of interne escalatie uitgevoerd."
        },
        "asset_handling": "Registreer uitsluitend de omschrijving privéhandheldspelconsole en de noodzakelijke contactgegevens. Maak geen bedrijfsasset aan, gebruik geen zakelijke barcode en neem de console niet voor reparatie in. Merk, model en serienummer worden niet uit het beeld afgeleid.",
        "closing_reply": "Ik begrijp dat u weer online wilt spelen. Onze servicedesk ondersteunt geen spelconsoles, dus we kunnen deze verbinding niet voor u repareren. Uw vraag en de reden zijn geregistreerd. De winkel of ondersteuning van het apparaat kan u verder helpen.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": true,
        "asset": {
          "mode": "describe_unregistered",
          "device_type": "game_console",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-14"
      }
    },
    {
      "id": "BALIE-15",
      "slug": "frans-bauer",
      "label": "Frans Bauer",
      "image": {
        "slug": "frans-bauer",
        "filename": "frans-bauer.png",
        "main_device": "smartwatch",
        "device_label_nl": "Smartwatch",
        "secondary_devices": [],
        "visual_evidence": [
          "Een vierkante horlogekast met afgeronde hoeken, een zwart scherm met lichtgevend pictogram, zijbediening en een zwarte polsband. De andere hand wijst rechtstreeks naar dit apparaat. De bestandsnaam is uitsluitend als aangeleverd label gebruikt."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Smartwatch en wijzende hand zijn goed en ongehinderd zichtbaar.",
          "Geen tafel of grote achtergrondresten zichtbaar.",
          "Haar raakt de bovenrand en het bovenlichaam is onderaan afgesneden. Rond enkele contouren zijn fijne gekleurde randjes zichtbaar."
        ],
        "needs_clarification": false,
        "proposed_issue_nl": "Fictief scenario: De smartwatch synchroniseert niet meer met de telefoon. Smartwatches vallen buiten de huidige SLA; de medewerker verwijst door.",
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/frans-bauer.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/frans-bauer.png",
          "sha256": "217336ea6d2485800b1a90681ae3d62312898531901256cf2e1d2df16858d2a5",
          "width": 1122,
          "height": 1402,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/frans-bauer.png"
        },
        "src": "../assets/bezoekers/frans-bauer.png"
      },
      "scenario": {
        "slug": "frans-bauer",
        "title": "Privésmartwatch koppelt niet met de privételefoon",
        "target_device_type": "smartwatch",
        "ownership": "privé",
        "opening": "Mijn privésmartwatch wil niet meer koppelen met mijn eigen telefoon. Kunt u dat hier voor mij herstellen?",
        "facts": {
          "location": "Thuis bij privégebruik; vraag aan de servicebalie.",
          "onset": "Sinds gisteren, volgens de bezoeker.",
          "error_message": "Koppelen mislukt, zoals door de bezoeker gemeld.",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "De privételefoon blijft los bruikbaar. Er is geen blokkade van zakelijke werkzaamheden."
        },
        "intake_questions": [
          "Zijn zowel de smartwatch als de telefoon uw privéapparaten?",
          "Wilt u de gewone privékoppeling herstellen of vraagt u toegang tot een zakelijke dienst?",
          "Sinds wanneer lukt koppelen niet meer en wat is de gemelde tekst?",
          "Is er een zakelijke werktaak geblokkeerd, of gaat het uitsluitend om privégebruik?"
        ],
        "diagnosis_fictional": "Geen technische diagnose gesteld. Het mislukken van de koppeling is een fictieve gemelde klacht. Smartwatches zijn in de SLA uitgesloten; de servicedesk onderzoekt of herstelt deze privékoppeling niet.",
        "checks": [
          {
            "action": "Bevestig eigendom, toesteltype en de gevraagde hulp.",
            "result": "De bezoeker vraagt herstel van een privé-smartwatch met een privételefoon; zakelijke toegang is niet aan de orde."
          },
          {
            "action": "Toets de vraag aan de SLA zonder instellingen van de apparaten te wijzigen.",
            "result": "Smartwatches zijn expliciet uitgesloten en privéreparatie valt buiten de dienstverlening. Er wordt geen koppelpoging of herstel uitgevoerd."
          },
          {
            "action": "Controleer op een bestaande melding en registreer de vraag, zakelijke impact en afhandelreden.",
            "result": "Er is geen bestaande melding. De scopevraag betreft één gebruiker, heeft lage urgentie en krijgt P4."
          },
          {
            "action": "Geef een vriendelijke toelichting en verwijs naar de winkel of gebruikersondersteuning van het horloge.",
            "result": "De bezoeker krijgt een passende externe route zonder toezegging over garantie of kosteloos herstel."
          },
          {
            "action": "Laat de bezoeker bevestigen dat de uitleg en vervolgstap duidelijk zijn en sluit af.",
            "result": "De informatievraag is afgehandeld. De smartwatch is niet gerepareerd en wordt niet intern geëscaleerd."
          }
        ],
        "sla": {
          "disposition": "out_of_scope",
          "reason": "Smartwatches zijn expliciet uitgesloten. Het verzoek betreft bovendien herstel van een privékoppeling. De servicedesk registreert en verklaart de grens; de informatievraag krijgt P4, zonder herstelverplichting voor het apparaat."
        },
        "escalation": {
          "recipient": null,
          "when": "Geen doorgifte aan de tweede lijn voor deze privévraag. De bezoeker kan na de uitleg zelf de winkel of ondersteuning van het horloge benaderen.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Dienstverlening",
          "subcategory": "Privésmartwatch / koppeling buiten SLA",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Hulpvraag afgehandeld; apparaat niet gerepareerd. Privégebruik bevestigd, uitsluiting van smartwatches uitgelegd en externe ondersteuning genoemd. De bezoeker heeft de uitleg bevestigd; geen instellingen gewijzigd of interne escalatie gedaan."
        },
        "asset_handling": "Geen zakelijke inventarisregistratie of bedrijfsbarcode koppelen aan de privésmartwatch of privételefoon. Noteer alleen het noodzakelijke toesteltype en de gemelde hulpvraag. De apparaten blijven bij de bezoeker; merk, model en serienummer worden niet uit de afbeelding afgeleid.",
        "closing_reply": "Dank u voor de toelichting. Smartwatches vallen buiten onze ondersteuning, dus wij herstellen deze koppeling niet. Ik heb de vraag wel geregistreerd en de reden uitgelegd. Voor verdere hulp kunt u terecht bij de winkel of ondersteuning van het horloge.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": true,
        "asset": {
          "mode": "describe_unregistered",
          "device_type": "smartwatch",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-15"
      }
    },
    {
      "id": "BALIE-16",
      "slug": "freek-vonk",
      "label": "Freek Vonk",
      "image": {
        "slug": "freek-vonk",
        "filename": "freek-vonk.png",
        "main_device": "smartwatch",
        "device_label_nl": "Smartwatch",
        "secondary_devices": [
          "Koptelefoon om de nek"
        ],
        "visual_evidence": [
          "Aan de pols onder de opgestoken duim zit een vierkant apparaat met afgeronde hoeken, verlicht digitaal scherm en zwarte band. Daarnaast is een grote koptelefoon om de nek zichtbaar. De bestandsnaam is uitsluitend als aangeleverd label gebruikt."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Smartwatch en koptelefoon zijn herkenbaar en geheel zichtbaar.",
          "Dit beeld heeft een liggend canvas, anders dan de meeste andere beelden in deze groep; daardoor is de weergegeven persoon op een uniform passend canvas relatief kleiner.",
          "Haar raakt de bovenrand; onderlichaam en een deel van de rechteronderarm vallen buiten het beeld.",
          "Geen tafel zichtbaar. Rode en gele randresten zijn vooral rond haar, schouders en kleding duidelijk zichtbaar op de donkere weergave."
        ],
        "needs_clarification": false,
        "proposed_issue_nl": "Fictief scenario: De smartwatch laadt niet meer op. Smartwatches vallen buiten de huidige SLA; de medewerker verwijst door.",
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/freek-vonk.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/freek-vonk.png",
          "sha256": "8e72173985b3624aa7a68bd6b132ec2418154321b9549706bb09fda79557f3a9",
          "width": 1402,
          "height": 1122,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/freek-vonk.png"
        },
        "src": "../assets/bezoekers/freek-vonk.png"
      },
      "scenario": {
        "slug": "freek-vonk",
        "title": "Privésmartwatch laadt niet meer op",
        "target_device_type": "smartwatch",
        "ownership": "privé",
        "opening": "Mijn eigen smartwatch laadt sinds gisteren niet meer op. Mag ik hem hier voor reparatie achterlaten?",
        "facts": {
          "location": "Thuis bij privégebruik; de bezoeker vraagt hulp aan de servicebalie.",
          "onset": "Sinds gisteren, volgens de bezoeker.",
          "error_message": "Geen foutmelding gemeld; volgens de bezoeker verschijnt geen laadindicatie.",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "De smartwatch is niet nodig voor zakelijke taken. De bezoeker kan zich voor een eventuele reparatie tot de verkoper of een passende reparatiedienst wenden."
        },
        "intake_questions": [
          "Is dit uw privésmartwatch en vraagt u om reparatie van het apparaat?",
          "Sinds wanneer ziet u geen laadindicatie meer?",
          "Heeft u een foutmelding gezien die ik bij de hulpvraag kan noteren?",
          "Wordt een zakelijke taak hierdoor geraakt of gaat het alleen om persoonlijk gebruik?"
        ],
        "diagnosis_fictional": "Geen technische diagnose gesteld. Niet opladen is alleen de fictieve klacht van de bezoeker; een defect aan accu, lader of horloge wordt niet vastgesteld. De privésmartwatch wordt niet technisch onderzocht of voor reparatie aangenomen.",
        "checks": [
          {
            "action": "Stel vast welk apparaat de bezoeker wil achterlaten en voor welk doel.",
            "result": "Het betreft een privésmartwatch en een reparatieverzoek, zonder zakelijke toegangsvraag."
          },
          {
            "action": "Controleer de scope in de SLA en beslis over inname.",
            "result": "Smartwatches en privéreparatie vallen buiten de dienstverlening. De servicedesk neemt het apparaat niet in en voert geen laad- of onderdelenproef uit."
          },
          {
            "action": "Controleer op een bestaande melding en leg de informatievraag met reden vast.",
            "result": "Er is geen bestaande melding. Eén gebruiker, lage urgentie en geen zakelijke blokkade geven P4 voor de afhandeling van de vraag."
          },
          {
            "action": "Leg uit waarom geen inname mogelijk is en wijs op verkoper of passende externe reparatiedienst.",
            "result": "De bezoeker weet waar hij zelf hulp kan vragen; er wordt niets toegezegd over garantie, kosten of uitkomst."
          },
          {
            "action": "Vraag bevestiging van de uitleg en sluit de informatievraag af.",
            "result": "De bezoeker neemt de smartwatch weer mee. De hulpvraag is afgehandeld; er is geen reparatie of tweedelijnsescalatie gestart."
          }
        ],
        "sla": {
          "disposition": "out_of_scope",
          "reason": "Smartwatches zijn expliciet uitgesloten en privéapparaten worden niet gerepareerd. De servicedesk handelt uitsluitend de informatie- en verwijsvraag af met P4."
        },
        "escalation": {
          "recipient": null,
          "when": "Niet naar de tweede lijn doorzetten voor deze privéreparatie. De bezoeker kiest desgewenst zelf een externe reparatieroute.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Dienstverlening",
          "subcategory": "Privésmartwatch / reparatie buiten SLA",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Hulpvraag afgehandeld; apparaat niet gerepareerd. Inname voor privéreparatie vriendelijk afgewezen volgens de SLA, externe mogelijkheden genoemd en begrip bevestigd. Het apparaat blijft bij de bezoeker; geen technische controles of tweede lijn ingezet."
        },
        "asset_handling": "Neem de privésmartwatch niet voor reparatie in en koppel geen bedrijfsasset. Registreer alleen het toesteltype, het privékarakter en de benodigde meldinggegevens. Verzin geen barcode of serienummer en neem geen merk of defect over uit de afbeelding.",
        "closing_reply": "U kunt het horloge hier helaas niet voor reparatie achterlaten, omdat smartwatches buiten onze dienstverlening vallen. Uw vraag is afgehandeld en geregistreerd. U kunt zelf bij de verkoper of een passende reparatiedienst naar de mogelijkheden informeren.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": true,
        "asset": {
          "mode": "describe_unregistered",
          "device_type": "smartwatch",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-16"
      }
    },
    {
      "id": "BALIE-17",
      "slug": "frenna",
      "label": "Frenna",
      "image": {
        "slug": "frenna",
        "filename": "frenna.png",
        "main_device": "game_console",
        "device_label_nl": "Spelconsole met PlayStation-vormgeving",
        "secondary_devices": [
          "Koptelefoon om de nek",
          "Analoog polshorloge"
        ],
        "visual_evidence": [
          "Grote verticale console met twee witte gebogen zijpanelen, zwart middenstuk, blauwe lichtstrook, poorten en PlayStation-logo. Het gouden polshorloge heeft een wijzerplaat en is geen zichtbaar digitaal hoofdapparaat. De bestandsnaam is uitsluitend als aangeleverd label gebruikt."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Console staat binnen het beeld; een deel van de onderzijde wordt door de hand bedekt.",
          "Geen losse controller zichtbaar. Geen tafel of grote achtergrondresten zichtbaar.",
          "Langs de boven- en rechterrand van de witte console zijn lichte rafelrandjes zichtbaar; plaatselijk gekleurde contourrandjes rond hoofd en kleding."
        ],
        "needs_clarification": false,
        "proposed_issue_nl": "Fictief scenario: De spelconsole geeft via HDMI geen beeld. Spelconsoles vallen buiten de huidige SLA; de medewerker licht dit toe en verwijst door.",
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/frenna.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/frenna.png",
          "sha256": "d34934cb7b5c261c7a52a3762548f239e074181fb6443a4d29a3bdafc50e8c82",
          "width": 1186,
          "height": 1327,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/frenna.png"
        },
        "src": "../assets/bezoekers/frenna.png"
      },
      "scenario": {
        "slug": "frenna",
        "title": "Privéspelconsole geeft thuis geen beeld",
        "target_device_type": "game_console",
        "ownership": "privé",
        "opening": "Mijn eigen spelconsole geeft thuis geen beeld op de televisie. Kunnen jullie hem nakijken?",
        "facts": {
          "location": "Thuis bij privégebruik; de console is meegenomen naar de servicebalie.",
          "onset": "Sinds afgelopen weekend, volgens de bezoeker.",
          "error_message": "Geen signaal op de privételevisie, zoals door de bezoeker gemeld.",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "Er worden geen zakelijke werkzaamheden geraakt. Eventueel onderzoek van de privéconsole kan via de winkel of ondersteuning van het apparaat worden aangevraagd."
        },
        "intake_questions": [
          "Is de spelconsole privé-eigendom en wordt hij uitsluitend privé gebruikt?",
          "Vraagt u onderzoek of reparatie van de console, en wat ziet u volgens uw eigen waarneming op de televisie?",
          "Sinds wanneer doet dit zich voor?",
          "Is er een concrete zakelijke ICT-dienst of werktaak door geblokkeerd?"
        ],
        "diagnosis_fictional": "Geen technische diagnose gesteld. Geen beeld is de fictieve gemelde klacht. Er wordt geen oorzaak aan console, kabel of televisie toegewezen en er wordt geen defect uit de afbeelding afgeleid.",
        "checks": [
          {
            "action": "Bevestig het toesteltype, privé-eigendom en gewenste onderzoek.",
            "result": "De bezoeker wil een privéspelconsole laten nakijken voor persoonlijk gebruik."
          },
          {
            "action": "Toets het verzoek aan de SLA.",
            "result": "Spelconsoles zijn expliciet uitgesloten. De servicedesk sluit de console niet aan en test geen kabels, schermen of onderdelen."
          },
          {
            "action": "Controleer op een bestaande melding en registreer de scopevraag en gemelde klacht.",
            "result": "Er is geen bestaande melding. De informatievraag raakt één gebruiker, heeft lage urgentie en krijgt P4; er is geen zakelijke assetkoppeling."
          },
          {
            "action": "Leg de scopegrens uit en verwijs zo mogelijk naar winkel of fabrikant.",
            "result": "De bezoeker krijgt een externe route voor eigen onderzoek naar reparatiemogelijkheden, zonder garantie- of kostentoezegging."
          },
          {
            "action": "Controleer of de bezoeker de uitleg begrijpt en sluit de informatievraag af.",
            "result": "De uitleg is bevestigd. De console gaat terug met de bezoeker en wordt niet gerepareerd of intern geëscaleerd."
          }
        ],
        "sla": {
          "disposition": "out_of_scope",
          "reason": "Spelconsoles zijn expliciet uitgesloten en dit is een privéverzoek om technisch onderzoek. De servicedesk registreert en verwijst; de informatievraag krijgt P4 zonder reparatieverplichting."
        },
        "escalation": {
          "recipient": null,
          "when": "Geen overdracht aan de tweede lijn voor onderzoek van de privéconsole. De bezoeker kan na uitleg zelf winkel of fabrikant benaderen.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Dienstverlening",
          "subcategory": "Privéspelconsole / beeldvraag buiten SLA",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Hulpvraag afgehandeld; apparaat niet gerepareerd. Privé-eigendom en uitsluiting van spelconsoles bevestigd. Geen-beeldklacht als melding genoteerd, scope uitgelegd en extern verwezen; geen technische proef of tweedelijnsescalatie uitgevoerd."
        },
        "asset_handling": "Maak geen bedrijfsasset aan en koppel geen standaardinventarisnummer. De privéconsole blijft bij de bezoeker en wordt niet voor onderzoek ingenomen. Leg geen onbevestigd merk, model, serienummer of defect uit de afbeelding vast.",
        "closing_reply": "Ik heb genoteerd dat uw privéconsole thuis geen beeld geeft. Spelconsoles vallen buiten onze ondersteuning, dus wij kijken hem hier niet technisch na. De winkel of fabrikant kan met u bespreken welke onderzoeksmogelijkheden er zijn. Dank u voor uw begrip.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": true,
        "asset": {
          "mode": "describe_unregistered",
          "device_type": "game_console",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-17"
      }
    },
    {
      "id": "BALIE-18",
      "slug": "giel-de-winter",
      "label": "Giel de Winter",
      "image": {
        "slug": "giel-de-winter",
        "filename": "giel-de-winter.png",
        "main_device": "digital_video_camera",
        "device_label_nl": "Digitale videocamera",
        "secondary_devices": [
          "Externe microfoon met windkap boven op de camera",
          "Koptelefoon om de nek",
          "Handriem aan de camera"
        ],
        "visual_evidence": [
          "Handcamera met grote frontlens, handriem, uitgeklapt zijscherm met de aanduiding 4K en een gemonteerde microfoon met windkap. De fysieke kenmerken passen duidelijk bij een digitale videocamera. De bestandsnaam is uitsluitend als aangeleverd label gebruikt."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Camera, lens, zijscherm en microfoon zijn zichtbaar; de hand bedekt een deel van de camerabehuizing.",
          "Pet raakt de bovenrand en het bovenlichaam is onderaan afgesneden.",
          "Geen tafel of grote achtergrondresten zichtbaar; plaatselijk dunne lichte en gekleurde contourrandjes."
        ],
        "needs_clarification": false,
        "proposed_issue_nl": "Fictief scenario: De videocamera wordt niet herkend bij bestandsoverdracht. Cameradekking is niet genoemd in de opgegeven SLA; bepaal eerst of deze hulpvraag binnen de scope valt. Het apparaat zelf is visueel duidelijk.",
        "scope_note": "Privéreparatie is in deze casus expliciet buiten SLA. Zakelijke cameradekking is niet bepaald in de huidige SLA; dit is geen twijfel over het zichtbare apparaat.",
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/giel-de-winter.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/giel-de-winter.png",
          "sha256": "cbf8ecaebc75fcd840b8fa50e1468e610e9a404f032e6acbae2d5880d21a399a",
          "width": 1186,
          "height": 1327,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/giel-de-winter.png"
        },
        "src": "../assets/bezoekers/giel-de-winter.png"
      },
      "scenario": {
        "slug": "giel-de-winter",
        "title": "Privécamera neemt geen video meer op",
        "target_device_type": "digital_video_camera",
        "ownership": "privé",
        "opening": "Dit is mijn privécamera. Hij neemt geen video meer op. Kunnen jullie hem voor mij repareren?",
        "facts": {
          "location": "Thuis bij persoonlijk gebruik; de privécamera is meegenomen naar de servicebalie.",
          "onset": "Sinds gisteren, volgens de bezoeker.",
          "error_message": "Kan opname niet starten, zoals door de bezoeker gemeld.",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "Er is geen zakelijke taak geblokkeerd. De bezoeker kan voor de privéopname een eigen alternatief kiezen en voor reparatie een winkel of cameraspecialist benaderen."
        },
        "intake_questions": [
          "Bevestigt u dat dit uw privécamera is en dat de gevraagde reparatie voor persoonlijk gebruik is?",
          "Wat is uw hulpvraag: reparatie van de opnamefunctie of toegang tot een specifieke zakelijke ICT-dienst?",
          "Sinds wanneer neemt de camera geen video op en welke melding heeft u gezien?",
          "Worden zakelijke werkzaamheden geraakt of betreft dit alleen uw persoonlijke opnamen?"
        ],
        "diagnosis_fictional": "Het toesteltype digitale videocamera staat vast. Geen technische diagnose gesteld: de opnamefout is uitsluitend een fictieve gemelde klacht. De servicedesk onderzoekt geen geheugenkaart, instellingen, microfoon of cameradefect voor dit privéreparatieverzoek.",
        "checks": [
          {
            "action": "Bevestig expliciet eigendom, gebruiksdoel en de gevraagde handeling.",
            "result": "De bezoeker bevestigt dat dit een privécamera voor persoonlijke opnamen is en vraagt om reparatie van de opnamefunctie."
          },
          {
            "action": "Beoordeel de scope van deze specifieke hulpvraag volgens de SLA.",
            "result": "Privéreparatie valt buiten de SLA. Zakelijke camera's zijn daarin niet expliciet bepaald; deze beslissing voegt geen algemene camera-uitsluiting toe. Het toesteltype zelf is duidelijk."
          },
          {
            "action": "Controleer op een bestaande melding en registreer de privévraag, de gemelde fout en de scopebeslissing.",
            "result": "Er is geen bestaande melding. Eén gebruiker, lage urgentie en een informatievraag geven P4. Er worden geen technische tests gedaan of zakelijke assets gekoppeld."
          },
          {
            "action": "Leg uit dat de servicedesk geen privéreparatie uitvoert en noem winkel of cameraspecialist als externe route.",
            "result": "De bezoeker begrijpt dat de afwijzing op het privékarakter van deze reparatie berust. Er wordt geen uitspraak gedaan over rechten op garantie of over ondersteuning van zakelijke camera's."
          },
          {
            "action": "Vraag bevestiging van de uitleg en sluit de informatievraag met de concrete reden af.",
            "result": "De hulpvraag is afgehandeld. De camera is niet gerepareerd, blijft bij de bezoeker en gaat niet naar de tweede lijn."
          }
        ],
        "sla": {
          "disposition": "out_of_scope",
          "reason": "Deze casus betreft expliciet reparatie van een privécamera en valt daarom buiten de SLA. Zakelijke camera's zijn niet expliciet in de SLA bepaald; deze casus voegt geen generieke camera-uitsluiting toe. De informatie- en verwijsvraag krijgt P4."
        },
        "escalation": {
          "recipient": null,
          "when": "Deze privéreparatie wordt niet aan de tweede lijn overgedragen. De bezoeker kan na uitleg zelf de winkel of een cameraspecialist benaderen; eventuele toekomstige vragen over een zakelijke camera vereisen een eigen scopebeoordeling.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Dienstverlening",
          "subcategory": "Privécamera / reparatie buiten SLA",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Hulpvraag afgehandeld; apparaat niet gerepareerd. Privé-eigendom, persoonlijk gebruik en reparatieverzoek bevestigd. Buiten scope wegens privéreparatie, niet wegens een algemene uitsluiting van camera's. De bezoeker heeft de uitleg en externe verwijzing begrepen; geen technische controles of interne escalatie uitgevoerd."
        },
        "asset_handling": "Behandel dit als een privécamera zonder zakelijke assetkoppeling. Neem de camera niet in en kopieer of bekijk geen persoonlijke opnamen. Noteer alleen noodzakelijke meldinggegevens; merk, model, serienummer en defecten worden niet uit de afbeelding afgeleid.",
        "closing_reply": "Uw vraag is duidelijk: u wilt uw privécamera laten repareren omdat hij geen video meer opneemt. Onze servicedesk doet geen privéreparaties. Ik heb de hulpvraag en deze reden vastgelegd. Voor onderzoek en reparatie kunt u zelf contact opnemen met de winkel of een cameraspecialist.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": true,
        "asset": {
          "mode": "describe_unregistered",
          "device_type": "digital_video_camera",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-18"
      }
    },
    {
      "id": "BALIE-19",
      "slug": "gio-latooy",
      "label": "Gio Latooy",
      "image": {
        "slug": "gio-latooy",
        "filename": "gio-latooy.png",
        "main_device": "smartwatch",
        "device_label_nl": "Smartwatch",
        "secondary_devices": [
          "Koptelefoon om de nek"
        ],
        "visual_evidence": [
          "Onder de opgestoken duim zit een vierkante horlogekast met afgeronde hoeken, digitaal scherm met verlicht pictogram en zwarte polsband. Een grote koptelefoon ligt om de nek. De bestandsnaam is uitsluitend als aangeleverd label gebruikt."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Smartwatch en koptelefoon zijn volledig en herkenbaar zichtbaar.",
          "Geen tafel of grote achtergrondresten zichtbaar.",
          "Rode, gele en witte randresten zijn duidelijk zichtbaar rond haar, duim, schouders en mouwen op de donkere weergave. Onderkant van het bovenlichaam en delen van de armen raken de beeldrand."
        ],
        "needs_clarification": false,
        "proposed_issue_nl": "Fictief scenario: De smartwatch ontvangt geen meldingen meer. Smartwatches vallen buiten de huidige SLA; de medewerker verwijst door.",
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/gio-latooy.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/gio-latooy.png",
          "sha256": "a7ec5d74e79d733be276ca943dd6ad6b107d1bd257ea8e78293aff37ad3d5c1e",
          "width": 1186,
          "height": 1327,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/gio-latooy.png"
        },
        "src": "../assets/bezoekers/gio-latooy.png"
      },
      "scenario": {
        "slug": "gio-latooy",
        "title": "Privésmartwatch ontvangt geen berichtenmeldingen",
        "target_device_type": "smartwatch",
        "ownership": "privé",
        "opening": "Berichten verschijnen wel op mijn privételefoon, maar niet meer op mijn eigen smartwatch. Willen jullie de instellingen voor mij herstellen?",
        "facts": {
          "location": "Thuis bij privégebruik; vraag aan de servicebalie.",
          "onset": "Sinds enkele dagen, volgens de bezoeker.",
          "error_message": "Geen foutmelding gemeld; alleen het uitblijven van berichtenmeldingen op de smartwatch.",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "De bezoeker kan de privéberichten op de eigen telefoon lezen. Zakelijke werkzaamheden worden niet geraakt."
        },
        "intake_questions": [
          "Gaat het om uw eigen smartwatch en privéberichten op uw eigen telefoon?",
          "Vraagt u herstel van de horloge-instellingen of toegang tot een zakelijke ICT-dienst?",
          "Sinds wanneer ontbreken de meldingen en heeft u daarbij een fouttekst gezien?",
          "Kunt u de berichten nog op uw telefoon lezen en is er een zakelijke taak geblokkeerd?"
        ],
        "diagnosis_fictional": "Geen technische diagnose gesteld. Ontbrekende meldingen zijn de fictieve klacht van de bezoeker; een oorzaak in machtigingen, koppeling of instellingen wordt niet aangenomen. Smartwatchondersteuning valt buiten de SLA.",
        "checks": [
          {
            "action": "Verduidelijk eigendom, soort berichten en gewenste hulp.",
            "result": "De vraag betreft privéberichten en instellingen van een privésmartwatch. Er is geen zakelijke toegangsvraag."
          },
          {
            "action": "Toets de vraag aan de SLA zonder de telefoon of het horloge te bedienen.",
            "result": "Smartwatches zijn expliciet uitgesloten. De servicedesk wijzigt geen instellingen of machtigingen en leest geen berichten."
          },
          {
            "action": "Controleer op een bestaande melding en registreer de informatievraag met impact en urgentie.",
            "result": "Er is geen bestaande melding. De bezoeker kan berichten op de privételefoon lezen; één gebruiker en lage urgentie geven P4."
          },
          {
            "action": "Leg de ondersteuningsgrens uit en verwijs naar de gebruikersondersteuning van het horloge of de winkel.",
            "result": "De bezoeker ontvangt een externe vervolgstap zonder dat technische hulp of garantie wordt toegezegd."
          },
          {
            "action": "Vraag of de uitleg duidelijk is en sluit de scopevraag af.",
            "result": "De bezoeker bevestigt de uitleg. De vraag is afgehandeld, de instellingen zijn niet hersteld en er volgt geen interne escalatie."
          }
        ],
        "sla": {
          "disposition": "out_of_scope",
          "reason": "De SLA sluit smartwatches expliciet uit. Dit verzoek betreft herstel van privéfunctionaliteit. De servicedesk registreert, legt de grens uit en verwijst; de informatievraag krijgt P4."
        },
        "escalation": {
          "recipient": null,
          "when": "Niet naar de tweede lijn doorzetten voor herstel van de privésmartwatch. De bezoeker kan zelf externe gebruikersondersteuning of de winkel benaderen.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Dienstverlening",
          "subcategory": "Privésmartwatch / meldingen buiten SLA",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Hulpvraag afgehandeld; apparaat niet gerepareerd. Privéfunctionaliteit en uitsluiting van smartwatches bevestigd, grens uitgelegd en extern verwezen. Geen privéberichten gelezen, instellingen gewijzigd of tweede lijn ingeschakeld."
        },
        "asset_handling": "Geen bedrijfsasset, inventarisnummer of zakelijke barcode gebruiken. Smartwatch en telefoon blijven bij de bezoeker. Noteer geen berichtinhoud, onbevestigde apparaatgegevens of uit het beeld afgeleid merk, model, serienummer of defect.",
        "closing_reply": "Ik heb uw vraag over de ontbrekende meldingen geregistreerd. Smartwatches vallen buiten onze ondersteuning, dus wij veranderen deze instellingen niet. U kunt uw berichten ondertussen op uw eigen telefoon lezen en voor het horloge hulp vragen bij de winkel of gebruikersondersteuning.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": true,
        "asset": {
          "mode": "describe_unregistered",
          "device_type": "smartwatch",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-19"
      }
    },
    {
      "id": "BALIE-20",
      "slug": "gordon",
      "label": "Gordon",
      "image": {
        "slug": "gordon",
        "filename": "gordon.png",
        "main_device": "game_console",
        "device_label_nl": "Spelconsole met PlayStation-vormgeving",
        "secondary_devices": [
          "Losse spelcontroller met knoppen en twee sticks",
          "Analoog polshorloge"
        ],
        "visual_evidence": [
          "Grote verticale console met witte gebogen zijpanelen, zwart middenstuk en PlayStation-logo. De andere hand houdt een witte en zwarte controller met twee sticks en herkenbare spelknoppen vast. Het polshorloge heeft een analoge wijzerplaat. De bestandsnaam is uitsluitend als aangeleverd label gebruikt."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Console en losse controller staan geheel in beeld; de handen bedekken alleen de vastgehouden gedeelten.",
          "Geen tafel zichtbaar. Een kleine witte en gekleurde rest boven het haar en fijne rode en gele randresten langs haar en glitterjasje zijn zichtbaar op de donkere weergave.",
          "Bovenlichaam is onderaan afgesneden; de hoofdapparaten zijn niet door de canvasrand afgesneden."
        ],
        "needs_clarification": false,
        "proposed_issue_nl": "Fictief scenario: De controller verbindt niet meer met de spelconsole. Spelconsoles en bijbehorende reparaties vallen buiten de huidige SLA; de medewerker verwijst door.",
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/gordon.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/gordon.png",
          "sha256": "100d8948db1ec34b48a6d29001cab97eca516a14e972ba56d75858a2c24a6931",
          "width": 1186,
          "height": 1327,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/gordon.png"
        },
        "src": "../assets/bezoekers/gordon.png"
      },
      "scenario": {
        "slug": "gordon",
        "title": "Controller verbindt niet meer met de privéspelconsole",
        "target_device_type": "game_console",
        "ownership": "privé",
        "opening": "De controller wil niet meer verbinden met mijn eigen spelconsole. Kunnen jullie de console en controller voor mij herstellen?",
        "facts": {
          "location": "Thuis bij privégebruik; console en controller zijn meegenomen naar de servicebalie.",
          "onset": "Sinds gisteravond, volgens de bezoeker.",
          "error_message": "Geen controller verbonden, zoals door de bezoeker gemeld.",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "Er is geen zakelijke werktaak geblokkeerd. De bezoeker kan voor ondersteuning van de privéconsole en controller zelf de winkel of fabrikant benaderen."
        },
        "intake_questions": [
          "Zijn de console en controller allebei uw privé-eigendom?",
          "Wilt u herstel voor privégebruik of is er een concrete vraag over zakelijke toegang?",
          "Sinds wanneer verbindt de controller niet meer en welke melding ziet u volgens uw eigen waarneming?",
          "Worden uw werkzaamheden of die van andere medewerkers hierdoor geraakt?"
        ],
        "diagnosis_fictional": "Geen technische diagnose gesteld. De verbindingsklacht is een fictieve melding van de bezoeker; een defect aan controller, console, accu of verbinding wordt niet vastgesteld. De zichtbare losse controller wordt als consoleaccessoire benoemd, niet als tablet.",
        "checks": [
          {
            "action": "Bevestig om welke privéapparaten het gaat en welk herstel wordt gevraagd.",
            "result": "De bezoeker vraagt reparatie of herstel van een privéspelconsole met bijbehorende controller voor persoonlijk gebruik."
          },
          {
            "action": "Controleer de dienstverlening in de SLA.",
            "result": "Spelconsoles zijn expliciet uitgesloten en dit is een privéreparatieverzoek. De servicedesk test, reset of koppelt de controller niet."
          },
          {
            "action": "Controleer op een bestaande melding en registreer de scopevraag, de gemelde klacht en afhandelreden.",
            "result": "Er is geen bestaande melding. De informatievraag betreft één gebruiker, heeft lage urgentie en krijgt P4; geen zakelijke asset wordt gekoppeld."
          },
          {
            "action": "Leg de ondersteuningsgrens vriendelijk uit en verwijs naar winkel of fabrikant voor de console en controller.",
            "result": "De bezoeker kent een mogelijke externe vervolgstap. Er wordt geen uitspraak gedaan over kosten, garantie of een technisch defect."
          },
          {
            "action": "Vraag bevestiging van de uitleg en sluit de informatievraag af.",
            "result": "De bezoeker begrijpt de verwijzing en neemt beide apparaten mee. De vraag is afgehandeld; er is niets gerepareerd of naar de tweede lijn doorgestuurd."
          }
        ],
        "sla": {
          "disposition": "out_of_scope",
          "reason": "Spelconsoles zijn expliciet uitgesloten en de vraag betreft herstel van privéapparatuur en een bijbehorende controller. Registreer en verwijs zonder technische behandeling; de informatievraag krijgt P4."
        },
        "escalation": {
          "recipient": null,
          "when": "Geen overdracht naar de tweede lijn voor deze privéreparatie. De bezoeker kan na de uitleg zelf winkel of fabrikant benaderen.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Dienstverlening",
          "subcategory": "Privéspelconsole / controller buiten SLA",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Hulpvraag afgehandeld; apparaat niet gerepareerd. Privéconsole en controller als gemelde apparaten vastgelegd, scope uitgelegd en externe ondersteuning genoemd. De bezoeker bevestigt de vervolgstap; geen technische tests, resets of interne escalatie uitgevoerd."
        },
        "asset_handling": "Maak voor de privéconsole en controller geen bedrijfsasset aan en gebruik geen zakelijke scannerkoppeling. Neem beide apparaten niet in. Registreer alleen de relevante omschrijving en klacht, zonder merk, model, serienummer of defect uit de afbeelding af te leiden.",
        "closing_reply": "Uw vraag over de console en controller is geregistreerd. Wij herstellen geen spelconsoles of deze privéaccessoires. Ik raad u aan zelf bij de winkel of fabrikant naar ondersteuning te vragen. De hulpvraag is hier afgehandeld; beide apparaten blijven bij u.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": true,
        "asset": {
          "mode": "describe_unregistered",
          "device_type": "game_console",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-20"
      }
    },
    {
      "id": "BALIE-21",
      "slug": "jochem-myjer",
      "label": "Jochem Myjer",
      "image": {
        "slug": "jochem-myjer",
        "filename": "jochem-myjer.png",
        "main_device": "laptop",
        "device_label_nl": "Opengeklapte zilverkleurige laptop",
        "secondary_devices": [],
        "visual_evidence": [
          "Er zijn twee duidelijk gescheiden delen: een rechtopstaand schermdeksel en een dunne onderkant met fysiek toetsenbord.",
          "Het schermdeksel heeft een zwart logo met vier vlakken; aan de zijkant van de toetsenbordbasis zijn aansluitingen zichtbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het apparaat is volledig genoeg zichtbaar om het als laptop te classificeren.",
          "Langs de bovenzijde van het schermdeksel en delen van de uitgeknipte contour zit een dunne lichte of gekleurde rand.",
          "Een exact merk/model of defect volgt niet betrouwbaar uit de afbeelding."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/jochem-myjer.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/jochem-myjer.png",
          "sha256": "10c961f1608a3f42e1893a1c7c2977e3e4cf85b175f63f50e4cf91cecde9d1bf",
          "width": 1186,
          "height": 1327,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/jochem-myjer.png"
        },
        "src": "../assets/bezoekers/jochem-myjer.png"
      },
      "scenario": {
        "slug": "jochem-myjer",
        "title": "Het laptopscherm is erg donker",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Het scherm van mijn werklaptop is sinds vanochtend erg donker. Alles werkt nog, maar ik moet goed kijken om de tekst te lezen.",
        "facts": {
          "location": "Servicebalie; vaste werkplek op de administratie",
          "onset": "Sinds het opstarten vanochtend",
          "error_message": "Geen foutmelding; het volledige scherm is donkerder dan gebruikelijk",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "De gebruiker kan alle werkzaamheden uitvoeren; het lezen kost alleen meer moeite."
        },
        "intake_questions": [
          "Gaat het om uw zakelijke laptop en op welke werkplek gebruikt u die?",
          "Is het hele scherm donker, of alleen één programma?",
          "Sinds wanneer ziet u dit en is er een foutmelding?",
          "Kunt u nog werken en hebben anderen hetzelfde probleem?"
        ],
        "diagnosis_fictional": "De schermhelderheid staat in deze oefensituatie op een zeer lage stand. De laptop en de geopende programma's functioneren verder normaal.",
        "checks": [
          {
            "action": "Laat de gebruiker het bureaublad en een geopend werkprogramma tonen en vraag naar de omvang van de hinder.",
            "result": "Het hele scherm is gelijkmatig donker. De programma's reageren normaal en alleen deze gebruiker ondervindt kleine hinder."
          },
          {
            "action": "Controleer samen de helderheidsinstelling in de gewone beeldscherminstellingen.",
            "result": "De helderheid staat bijna op de laagste stand."
          },
          {
            "action": "Verhoog de helderheid naar een voor de gebruiker goed leesbare stand.",
            "result": "Tekst en vensters zijn direct duidelijk zichtbaar."
          },
          {
            "action": "Laat de gebruiker in het werkprogramma een document lezen en bevestigen of de hinder weg is.",
            "result": "De gebruiker bevestigt dat het scherm weer prettig leesbaar is en het werk normaal doorgaat."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke laptops en eenvoudige instellingen vallen binnen de dienstverlening. Eén gebruiker met kleine hinder en lage urgentie geeft P4."
        },
        "escalation": {
          "recipient": null,
          "when": "De standaardcontrole en aanpassing herstellen de leesbaarheid; de gebruiker bevestigt het resultaat.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Storing",
          "category": "Hardware",
          "subcategory": "Laptop / beeldscherminstellingen",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Helderheid bleek zeer laag te staan. Instelling verhoogd en leesbaarheid samen getest. Gebruiker bevestigt dat de hinder is verholpen."
        },
        "asset_handling": "Controleer het inventarislabel van de aangeboden zakelijke laptop en koppel alleen het overeenkomende laptoprecord. Neem merk, model en serienummer uitsluitend over uit dat gecontroleerde record.",
        "closing_reply": "De helderheid stond erg laag. We hebben die verhoogd en u hebt bevestigd dat u uw documenten weer goed kunt lezen. Ik heb de instelling en de geslaagde controle in het ticket vastgelegd.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-21"
      }
    },
    {
      "id": "BALIE-22",
      "slug": "johan-derksen",
      "label": "Johan Derksen",
      "image": {
        "slug": "johan-derksen",
        "filename": "johan-derksen.png",
        "main_device": "tablet",
        "device_label_nl": "Zilverkleurige tablet",
        "secondary_devices": [
          "Analoog polshorloge; geen smartwatch vastgesteld."
        ],
        "visual_evidence": [
          "Eén dun rechthoekig apparaat met afgeronde hoeken wordt met één hand in liggende stand vastgehouden.",
          "De achterkant is zichtbaar met een kleine camera in een hoek.",
          "Er is geen toetsenbordbasis, scharnier of tweede apparaatdeel zichtbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "De tablet is herkenbaar; de hand bedekt een deel van de achterkant.",
          "Geen leesbaar merk- of modellabel. Niet zonder aanvullend gegeven als iPad registreren.",
          "De uitgeknipte contour heeft plaatselijk een dunne gekleurde rand."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/johan-derksen.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/johan-derksen.png",
          "sha256": "aa6d9cbb2840f5dc470c167b767bb20781c82adcc82efdcf61406c2bafed994f",
          "width": 1186,
          "height": 1327,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/johan-derksen.png"
        },
        "src": "../assets/bezoekers/johan-derksen.png"
      },
      "scenario": {
        "slug": "johan-derksen",
        "title": "Het zakelijke portaal op de tablet vraagt opnieuw om aanmelden",
        "target_device_type": "tablet",
        "ownership": "zakelijk",
        "opening": "Ik kan op mijn werktablet de documenten in ons zakelijke portaal niet meer openen. Er staat dat mijn sessie is verlopen.",
        "facts": {
          "location": "Servicebalie; tablet wordt gebruikt in de vergaderruimte",
          "onset": "Bij het openen van het portaal na de lunch",
          "error_message": "Sessie verlopen. Meld u opnieuw aan.",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "De gebruiker kan de documenten tijdelijk op de vaste werkcomputer raadplegen; mobiel werken is beperkt."
        },
        "intake_questions": [
          "Is dit de zakelijke tablet en welk goedgekeurd portaal gebruikt u?",
          "Wat is de exacte melding en wanneer werkte toegang voor het laatst?",
          "Werken andere zakelijke websites op de tablet?",
          "Kunt u op een andere werkplek verder en hebben collega's dezelfde melding?",
          "Mag ik uw identiteit volgens onze bestaande procedure verifiëren voordat we de aanmelding nalopen?"
        ],
        "diagnosis_fictional": "De bestaande portalsessie op de zakelijke tablet is verlopen. Na een nieuwe aanmelding door de gebruiker zelf werkt de toegang weer; er is geen rechtenwijziging nodig.",
        "checks": [
          {
            "action": "Verifieer de identiteit volgens de bestaande procedure en leg de exacte portaalmelding vast.",
            "result": "De identiteit is volgens de procedure bevestigd. De melding betreft een verlopen sessie, niet een geblokkeerd account of geweigerde rechten."
          },
          {
            "action": "Laat de gebruiker een andere bekende zakelijke website openen en vraag naar de omvang van het probleem.",
            "result": "De website opent normaal. Collega's kunnen het portaal gebruiken; alleen de sessie op deze tablet geeft de melding."
          },
          {
            "action": "Open het portaal via de bestaande goedgekeurde snelkoppeling en laat de gebruiker zelf opnieuw aanmelden volgens de gebruikelijke procedure.",
            "result": "De gebruiker voert eventuele aanmeldgegevens en verificatie zelf in. De nieuwe sessie wordt geaccepteerd; de medewerker vraagt niet om een wachtwoord of MFA-code."
          },
          {
            "action": "Laat de gebruiker het benodigde zakelijke document openen en de inhoud controleren.",
            "result": "Het juiste document opent op de tablet. De gebruiker bevestigt dat mobiel werken weer mogelijk is."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "De SLA ondersteunt zakelijke tablets en toegang tot zakelijke software. Eén gebruiker met beperkt mogelijk werk en normale urgentie geeft P3."
        },
        "escalation": {
          "recipient": null,
          "when": "Een nieuwe aanmelding volgens de procedure herstelt de toegang; de gebruiker heeft het benodigde document succesvol geopend.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Storing",
          "category": "Account / toegang",
          "subcategory": "Tablet / verlopen portalsessie",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "Identiteit volgens procedure gecontroleerd. Verlopen portalsessie vastgesteld; gebruiker heeft zelf opnieuw aangemeld. Toegang tot het benodigde document getest en bevestigd. Geen wachtwoord of MFA-code vastgelegd."
        },
        "asset_handling": "Registreer de aangeboden zakelijke tablet en controleer het bijbehorende inventarislabel. Koppel uitsluitend een passend tabletrecord; de afbeelding levert geen betrouwbaar exact merk, model of serienummer.",
        "closing_reply": "De sessie van het portaal was verlopen. U hebt zelf opnieuw aangemeld en het document op de tablet geopend. Ik heb de controle en het herstelde resultaat geregistreerd.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-22"
      }
    },
    {
      "id": "BALIE-23",
      "slug": "joost-klein",
      "label": "Joost Klein",
      "image": {
        "slug": "joost-klein",
        "filename": "joost-klein.png",
        "main_device": "game_console",
        "device_label_nl": "Nintendo Switch-spelcomputer",
        "secondary_devices": [],
        "visual_evidence": [
          "Een draagbare spelcomputer wordt horizontaal met twee handen vastgehouden.",
          "Aan de zijkanten zitten een turquoise en een rode controller.",
          "Op het zwarte middendeel is het kenmerkende Nintendo Switch-symbool zichtbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "De apparaatcategorie en Switch-vorm zijn duidelijk; een exacte modelvariant is niet vastgesteld.",
          "De knopindeling is gestileerd en niet geschikt als betrouwbare basis voor knop-voor-knop hardware-instructies.",
          "Langs delen van de uitgeknipte contour zijn lichte en gekleurde randpixels zichtbaar."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/joost-klein.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/joost-klein.png",
          "sha256": "4cdae7b825fa9cc7b4830fb065f7c29dcdba2ced5e646cc431df75711f57d3ea",
          "width": 1122,
          "height": 1402,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/joost-klein.png"
        },
        "src": "../assets/bezoekers/joost-klein.png"
      },
      "scenario": {
        "slug": "joost-klein",
        "title": "Een privé-Nintendo Switch ter reparatie aangeboden",
        "target_device_type": "game_console",
        "ownership": "privé",
        "opening": "Mijn privé-Nintendo Switch gaat niet meer aan. Kunnen jullie hem hier voor mij repareren? Ik gebruik hem thuis om te gamen.",
        "facts": {
          "location": "Servicebalie; het apparaat wordt thuis voor privégebruik gebruikt",
          "onset": "Sinds gisteravond",
          "error_message": "Volgens de bezoeker blijft het scherm zwart; er verschijnt geen tekstmelding",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "Het zakelijke werk wordt niet geraakt. De bezoeker wil weten waar een privé-reparatie kan worden aangevraagd."
        },
        "intake_questions": [
          "Om welk apparaat gaat het en wat wilt u laten onderzoeken?",
          "Is het apparaat van uzelf of van de organisatie?",
          "Gebruikt u het voor een zakelijke ICT-dienst of uitsluitend privé?",
          "Mag ik uw vraag registreren en toelichten welke hulp onze servicedesk hiervoor kan bieden?"
        ],
        "diagnosis_fictional": "Een privé-reparatievraag voor een Nintendo Switch valt buiten de dienstverlening. De technische oorzaak van het zwarte scherm is niet onderzocht of vastgesteld.",
        "checks": [
          {
            "action": "Vraag naar apparaattype, eigendom, gebruik en de gewenste hulp.",
            "result": "De bezoeker bevestigt dat het om een eigen Nintendo Switch voor thuisgebruik en een reparatieverzoek gaat."
          },
          {
            "action": "Controleer de rubriek Dienstverlening in de bestaande SLA.",
            "result": "Nintendo Switch staat expliciet buiten de dienstverlening. Privé-reparaties worden niet naar de tweede lijn gestuurd."
          },
          {
            "action": "Registreer de gemelde klacht en de reden waarom de reparatie buiten de SLA valt; voer geen reparatie of technische proef uit.",
            "result": "De aanvraag is vastgelegd als afgehandelde vraag buiten de dienstverlening. Er is geen technische diagnose of bedrijfsasset geregistreerd."
          },
          {
            "action": "Leg de grens vriendelijk uit, verwijs algemeen naar de verkoper of een reparatiedienst en vraag of de vervolgstap duidelijk is.",
            "result": "De bezoeker begrijpt de uitleg en bevestigt zelf contact op te nemen voor de privé-reparatie. De servicedesk heeft geen reparatie, garantie-uitkomst of kosten toegezegd."
          }
        ],
        "sla": {
          "disposition": "out_of_scope",
          "reason": "Nintendo Switch is expliciet uitgesloten. De SLA vereist registratie, vriendelijke uitleg, waar mogelijk doorverwijzing en afsluiting met de reden. Eén gebruiker met een informatievraag en lage urgentie geeft P4."
        },
        "escalation": {
          "recipient": null,
          "when": "Deze privé-reparatie wordt conform de SLA niet naar sAArtje of AAdrie doorgestuurd.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Overig",
          "subcategory": "Dienstverlening / privé-spelcomputer",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Privé-Nintendo Switch ter reparatie aangeboden. Uitsluiting volgens SLA uitgelegd en verwezen naar verkoper of reparatiedienst. Bezoeker heeft de vervolgstap bevestigd. De vraag is afgehandeld; het apparaat is niet gerepareerd."
        },
        "asset_handling": "Noteer Nintendo Switch, privéapparaat als apparaatomschrijving. Koppel geen zakelijke laptop en verzin geen bedrijfsinventarisnummer, modelvariant of serienummer. De registratie moet zonder bedrijfsasset kunnen worden afgerond.",
        "closing_reply": "Ik heb uw vraag geregistreerd. Nintendo Switch-reparaties vallen buiten onze ICT-dienstverlening. U kunt hiervoor contact opnemen met de verkoper of een reparatiedienst. Zoals besproken sluit ik onze aanvraag af met deze uitleg en verwijzing.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": true,
        "asset": {
          "mode": "describe_unregistered",
          "device_type": "game_console",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-23"
      }
    },
    {
      "id": "BALIE-24",
      "slug": "jutta-leerdam",
      "label": "Jutta Leerdam",
      "image": {
        "slug": "jutta-leerdam",
        "filename": "jutta-leerdam.png",
        "main_device": "laptop",
        "device_label_nl": "Opengeklapte zilverkleurige laptop",
        "secondary_devices": [
          "Over-ear hoofdtelefoon rond de nek; een microfoon is niet zichtbaar."
        ],
        "visual_evidence": [
          "De laptop heeft een rechtopstaand schermdeksel en een aparte basis met zichtbaar fysiek toetsenbord.",
          "Een hand rust op het toetsenbord; de andere ondersteunt het apparaat.",
          "Op het schermdeksel staat een zwart logo met vier vlakken."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Laptop en hoofdtelefoon zijn duidelijk te onderscheiden.",
          "De bovenrand van het schermdeksel heeft een dunne witte/gekleurde uitsnijrand.",
          "Geen betrouwbaar exact model of zichtbare storingsmelding."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/jutta-leerdam.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/jutta-leerdam.png",
          "sha256": "8e1937cf33581d3998ce2727ed59d125f3eca3b8c58877174891475d1fae6f83",
          "width": 1186,
          "height": 1327,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/jutta-leerdam.png"
        },
        "src": "../assets/bezoekers/jutta-leerdam.png"
      },
      "scenario": {
        "slug": "jutta-leerdam",
        "title": "De werklaptop heeft geen wifi-verbinding",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Mijn werklaptop kan sinds vanochtend geen websites openen. Mijn collega heeft wel verbinding. Ik kan tijdelijk op een andere werkplek verder, maar heb deze laptop nodig voor mijn werk.",
        "facts": {
          "location": "Servicebalie; oorspronkelijke werkplek in de projectruimte",
          "onset": "Sinds het openen van de laptop vanochtend",
          "error_message": "Geen internetverbinding",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "Een andere zakelijke werkplek is beschikbaar; werken op de eigen laptop is beperkt."
        },
        "intake_questions": [
          "Waar gebruikt u de zakelijke laptop en wanneer werkte de verbinding voor het laatst?",
          "Welke exacte melding verschijnt en geldt dit voor meerdere websites?",
          "Hebben collega's op dezelfde locatie ook verbindingsproblemen?",
          "Kunt u tijdelijk op een andere werkplek verder?"
        ],
        "diagnosis_fictional": "Wifi staat op deze laptop uitgeschakeld. De zakelijke draadloze verbinding werkt weer nadat wifi is ingeschakeld en verbinding met het reeds bekende goedgekeurde netwerk is hersteld.",
        "checks": [
          {
            "action": "Vraag naar de omvang en laat twee bekende zakelijke websites openen.",
            "result": "Beide websites openen niet op deze laptop. Een collega op dezelfde locatie heeft wel toegang; de impact is beperkt tot één gebruiker."
          },
          {
            "action": "Controleer de normale netwerkstatus en de stand van wifi.",
            "result": "Wifi staat uitgeschakeld; er is daardoor geen draadloze verbinding."
          },
          {
            "action": "Schakel wifi in en laat de laptop verbinden met het bestaande, goedgekeurde zakelijke netwerk.",
            "result": "De bekende verbinding wordt hersteld. Er zijn geen beheerrechten of wijzigingen aan de netwerkinfrastructuur nodig."
          },
          {
            "action": "Test opnieuw de twee zakelijke websites en laat de gebruiker het benodigde werkdocument openen.",
            "result": "Beide websites en het document openen. De gebruiker bevestigt dat het werk op de eigen laptop weer kan worden voortgezet."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "De SLA omvat zakelijke laptops en eerstelijnscontroles van wifi en eenvoudige instellingen. Eén gebruiker met een werkalternatief en normale urgentie geeft P3."
        },
        "escalation": {
          "recipient": null,
          "when": "De wifi-instelling verklaart het probleem en de verbinding en werktoegang zijn na herstel getest.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Storing",
          "category": "Netwerk",
          "subcategory": "Laptop / wifi uitgeschakeld",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "Probleem beperkt tot één laptop. Wifi stond uit; wifi ingeschakeld en bestaande zakelijke netwerkverbinding hersteld. Twee websites en het werkdocument succesvol getest; gebruiker bevestigt herstel."
        },
        "asset_handling": "Scan of controleer het inventarislabel van de zakelijke laptop en koppel alleen het juiste laptoprecord. De zichtbare hoofdtelefoon is een accessoire en vormt in deze casus niet het storingsobject.",
        "closing_reply": "Wifi stond op uw laptop uitgeschakeld. De verbinding is nu hersteld en we hebben uw websites en document getest. U kunt weer op uw eigen laptop verderwerken.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-24"
      }
    },
    {
      "id": "BALIE-25",
      "slug": "kalvijn",
      "label": "Kalvijn",
      "image": {
        "slug": "kalvijn",
        "filename": "kalvijn.png",
        "main_device": "laptop",
        "device_label_nl": "Opengeklapte zilverkleurige laptop",
        "secondary_devices": [
          "Over-ear hoofdtelefoon rond de nek; een microfoon is niet zichtbaar."
        ],
        "visual_evidence": [
          "Een schermdeksel en een onderkant met toetsenbord vormen samen een opengeklapte laptop.",
          "Aan de zijkant van de toetsenbordbasis zijn meerdere aansluitingen zichtbaar.",
          "Het schermdeksel draagt een zwart logo met vier vlakken."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het toetsenbord is gedeeltelijk bedekt maar voldoende zichtbaar voor de classificatie.",
          "Langs de bovenrand van het schermdeksel en de uitgeknipte contour zitten plaatselijk lichte/gekleurde randpixels.",
          "Het logo alleen bewijst geen exact model of zakelijke inventarisstatus."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/kalvijn.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/kalvijn.png",
          "sha256": "c320a99f5d851df8fad6b1ef367cacd9edab41b63ae65385bb375b4a6cd15174",
          "width": 1186,
          "height": 1327,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/kalvijn.png"
        },
        "src": "../assets/bezoekers/kalvijn.png"
      },
      "scenario": {
        "slug": "kalvijn",
        "title": "Teams gebruikt het verkeerde uitvoerapparaat",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Ik zit in een zakelijke Teams-vergadering, maar hoor het gesprek niet via mijn hoofdtelefoon. De vergadering loopt wel en ik kan de chat lezen.",
        "facts": {
          "location": "Servicebalie; laptop gebruikt voor vergaderingen vanuit een flexwerkplek",
          "onset": "Sinds de start van de vergadering van vanochtend",
          "error_message": "Geen foutmelding; vergadergeluid komt niet via de gewenste hoofdtelefoon",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "De gebruiker kan tijdelijk via de vergaderchat deelnemen; normaal mondeling deelnemen is beperkt."
        },
        "intake_questions": [
          "Gaat het om de zakelijke Teams-omgeving en welk apparaat wilt u voor het afspelen gebruiken?",
          "Betreft het horen van de vergadering of een ander audioprobleem?",
          "Wordt de hoofdtelefoon als uitvoerapparaat door de laptop herkend?",
          "Kunt u tijdelijk via de chat deelnemen en heeft iemand anders in de vergadering hetzelfde probleem?"
        ],
        "diagnosis_fictional": "Teams heeft de laptopluidsprekers als uitvoerapparaat geselecteerd, terwijl de gebruiker de door de laptop herkende hoofdtelefoon wil gebruiken. De oefening betreft softwarematige geluidsuitvoer.",
        "checks": [
          {
            "action": "Vraag welke geluidsfunctie niet werkt en controleer of de hoofdtelefoon als afspeelapparaat wordt herkend.",
            "result": "Het probleem betreft het luisteren via de hoofdtelefoon. Het apparaat is als uitvoer beschikbaar; er wordt geen defecte microfoon verondersteld."
          },
          {
            "action": "Controleer het afspeelvolume en de gekozen luidspreker in de Teams-apparaatinstellingen.",
            "result": "Het volume staat aan, maar Teams gebruikt de laptopluidsprekers in plaats van de gewenste hoofdtelefoon."
          },
          {
            "action": "Selecteer de herkende hoofdtelefoon als uitvoerapparaat in Teams.",
            "result": "Teams stuurt het vergadergeluid naar de hoofdtelefoon."
          },
          {
            "action": "Laat de gebruiker met een deelnemer controleren of het gesprek via de hoofdtelefoon goed hoorbaar is.",
            "result": "De gebruiker hoort de deelnemer duidelijk en bevestigt weer normaal te kunnen deelnemen."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Dit is hulp bij een instelling van goedgekeurde zakelijke software op een zakelijke laptop. De casus doet geen toezegging over fysieke hoofdtelefoonreparatie. Eén gebruiker met beperkt mogelijk werk en normale urgentie geeft P3."
        },
        "escalation": {
          "recipient": null,
          "when": "De juiste Teams-uitvoer is geselecteerd en het geluid is met een deelnemer succesvol getest.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Storing",
          "category": "Software",
          "subcategory": "Teams / geluidsuitvoer",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "Hoofdtelefoon werd herkend. Teams gebruikte de laptopluidsprekers; uitvoer gewijzigd naar de gewenste hoofdtelefoon. Gesprek met deelnemer getest en herstel bevestigd."
        },
        "asset_handling": "Registreer de zakelijke laptop als hoofdobject en koppel het gecontroleerde inventarisrecord. Noteer de hoofdtelefoon als relevant accessoire, zonder een niet-zichtbare microfoon, model of reparatiestatus te veronderstellen.",
        "closing_reply": "Teams gebruikte een andere geluidsuitvoer. We hebben de hoofdtelefoon geselecteerd en u hebt met een deelnemer getest dat het geluid goed aankomt. Ik heb de wijziging in het ticket vastgelegd.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-25"
      }
    },
    {
      "id": "BALIE-26",
      "slug": "lil-kleine",
      "label": "Lil Kleine",
      "image": {
        "slug": "lil-kleine",
        "filename": "lil-kleine.png",
        "main_device": "laptop",
        "device_label_nl": "Opengeklapte zilverkleurige laptop",
        "secondary_devices": [
          "Over-ear hoofdtelefoon rond de nek; een microfoon is niet zichtbaar."
        ],
        "visual_evidence": [
          "Een afzonderlijke toetsenbordbasis is zichtbaar onder het omhoogstaande schermdeksel.",
          "De laptop wordt met twee handen ondersteund/gebruikt; meerdere zijaansluitingen zijn zichtbaar.",
          "Op het schermdeksel staat een zwart logo met vier vlakken."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het apparaat is duidelijk een laptop en geen los tablet.",
          "Een smalle lichte/gekleurde contour is zichtbaar langs delen van het schermdeksel en de uitsnede.",
          "Exact model, eigendom en storing zijn niet uit deze afbeelding vast te stellen."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/lil-kleine.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/lil-kleine.png",
          "sha256": "0a1542570e7d4bc980647277ac35c2846214fa4dfe56ca51c341443bd8ee4845",
          "width": 1186,
          "height": 1327,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/lil-kleine.png"
        },
        "src": "../assets/bezoekers/lil-kleine.png"
      },
      "scenario": {
        "slug": "lil-kleine",
        "title": "Een werkdocument lijkt verdwenen",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Ik kan mijn werkplanning op mijn zakelijke laptop niet vinden. Gisteren heb ik er nog aan gewerkt. Ik heb het bestand vanmiddag nodig.",
        "facts": {
          "location": "Servicebalie; laptop afkomstig van de planningswerkplek",
          "onset": "Bij het zoeken naar het bestand vanochtend",
          "error_message": "Geen foutmelding; Werkplanning.xlsx staat niet in de map waarin de gebruiker zoekt",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "Andere taken kunnen doorgaan en een oudere versie is beschikbaar; de actuele planning is nodig voor het werk van vanmiddag."
        },
        "intake_questions": [
          "Hoe heet het bestand, welk bestandstype is het en wanneer hebt u het voor het laatst opgeslagen?",
          "In welke map verwacht u het en in welk goedgekeurd werkprogramma hebt u eraan gewerkt?",
          "Ziet u een foutmelding of ontbreekt het bestand alleen in de geopende map?",
          "Wie heeft het bestand nodig en wat kunt u ondertussen nog doen?"
        ],
        "diagnosis_fictional": "De actuele planning is opgeslagen in de eigen map Documenten, terwijl de gebruiker in de projectmap zoekt. Het document is niet verwijderd.",
        "checks": [
          {
            "action": "Leg bestandsnaam, type, laatste werkmoment en de verwachte opslaglocatie vast.",
            "result": "De gebruiker zoekt Werkplanning.xlsx in de projectmap en werkte er gisteren aan in het goedgekeurde werkprogramma."
          },
          {
            "action": "Laat de gebruiker de lijst met recente documenten in het werkprogramma openen.",
            "result": "Werkplanning.xlsx staat in de lijst met als locatie de eigen map Documenten."
          },
          {
            "action": "Open het gevonden document met de gebruiker en controleer de inhoud en de laatst aangebrachte wijzigingen.",
            "result": "De gebruiker herkent de juiste actuele planning en bevestigt dat de wijzigingen van gisteren aanwezig zijn."
          },
          {
            "action": "Laat de gebruiker het bevestigde document op de bestaande bevoegde projectlocatie opslaan en vanaf die locatie opnieuw openen.",
            "result": "De gebruiker heeft al toegang tot de projectmap. Het juiste bestand opent daar opnieuw en de opslaglocatie is vastgelegd."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "De casus betreft een zakelijke laptop en standaardhulp bij goedgekeurde werksoftware en bestandslocaties. Eén gebruiker met beperkt mogelijk werk en normale urgentie geeft P3."
        },
        "escalation": {
          "recipient": null,
          "when": "De actuele versie is gevonden, door de gebruiker inhoudelijk gecontroleerd en vanaf de afgesproken opslaglocatie geopend.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Storing",
          "category": "Software",
          "subcategory": "Bestanden / opslaglocatie",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "Werkplanning.xlsx via Recente documenten gevonden in de eigen map Documenten. Gebruiker bevestigt actuele inhoud. Op bestaande bevoegde projectlocatie opgeslagen en opnieuw geopend; locatie en resultaat geregistreerd."
        },
        "asset_handling": "Koppel het gecontroleerde inventarisrecord van de zakelijke laptop. Leg alleen de voor het onderzoek relevante bestandsnaam en opslaglocatie vast; het laptopmodel volgt niet uit het portret.",
        "closing_reply": "Uw actuele planning stond in de map Documenten. We hebben samen de inhoud gecontroleerd en het bestand op de afgesproken projectlocatie geopend. U weet nu waar u ermee verder kunt werken.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-26"
      }
    },
    {
      "id": "BALIE-27",
      "slug": "marco-borsato",
      "label": "Marco Borsato",
      "image": {
        "slug": "marco-borsato",
        "filename": "marco-borsato.png",
        "main_device": "laptop",
        "device_label_nl": "Opengeklapte zilverkleurige laptop",
        "secondary_devices": [
          "Over-ear hoofdtelefoon rond de nek; een microfoon is niet zichtbaar.",
          "Rond polshorloge, deels buiten beeld; niet vast te stellen of dit een smartwatch is."
        ],
        "visual_evidence": [
          "Het omhoogstaande schermdeksel is verbonden met een horizontale toetsenbordbasis.",
          "Toetsen en aansluitingen aan de zijkant van de onderkant zijn zichtbaar.",
          "Het schermdeksel draagt een zwart logo met vier vlakken."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "De laptop en hoofdtelefoon zijn goed herkenbaar.",
          "Het polshorloge is gedeeltelijk afgesneden en mag niet als apart smartwatch-scenario worden aangemerkt zonder bevestiging.",
          "Er zijn plaatselijk lichte/gekleurde randpixels langs de uitgeknipte contour."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/marco-borsato.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/marco-borsato.png",
          "sha256": "1880d4c347460f23edfbacfe7110edff4e3bfd003674c1ec16d02e2660f21816",
          "width": 1186,
          "height": 1327,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/marco-borsato.png"
        },
        "src": "../assets/bezoekers/marco-borsato.png"
      },
      "scenario": {
        "slug": "marco-borsato",
        "title": "Een afdrukopdracht gaat naar een PDF-bestand",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Ik probeer vanaf mijn werklaptop een document af te drukken, maar uit de kantoorprinter komt niets. Ik krijg wel een venster om een bestand op te slaan.",
        "facts": {
          "location": "Servicebalie; kantoorprinter bij de administratieruimte",
          "onset": "Bij de eerste afdrukpoging van vandaag",
          "error_message": "Geen foutmelding; er verschijnt een venster om een PDF-bestand op te slaan",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "De gebruiker kan het digitale document raadplegen en heeft zo nodig toegang tot een andere werkplek; de eigen afdruktaak is vertraagd."
        },
        "intake_questions": [
          "Vanuit welk goedgekeurd werkprogramma drukt u af en welke printer wilt u gebruiken?",
          "Wat verschijnt er precies nadat u op Afdrukken klikt?",
          "Welke afdrukbestemming is nu geselecteerd?",
          "Kunnen collega's dezelfde kantoorprinter gebruiken en kunt u ondertussen verderwerken?"
        ],
        "diagnosis_fictional": "In het afdrukvenster is een PDF-bestand als bestemming geselecteerd in plaats van de bestaande zakelijke kantoorprinter. De fysieke printer werkt normaal.",
        "checks": [
          {
            "action": "Vraag naar de omvang en controleer welke bestemming in het afdrukvenster is geselecteerd.",
            "result": "Collega's kunnen afdrukken. Bij deze gebruiker is de PDF-bestemming geselecteerd, wat het opslagvenster verklaart."
          },
          {
            "action": "Controleer met de gebruiker de bedoelde bestaande kantoorprinter en diens zichtbare status.",
            "result": "De juiste zakelijke printer staat beschikbaar en geeft geen foutmelding. Er hoeven geen drivers of nieuwe printers te worden geïnstalleerd."
          },
          {
            "action": "Selecteer de juiste bestaande printer en laat één testpagina afdrukken; beheer uitsluitend de eigen afdrukopdrachten van de gebruiker.",
            "result": "De testpagina komt uit de bedoelde printer. Opdrachten van anderen blijven ongemoeid."
          },
          {
            "action": "Laat de gebruiker het benodigde document afdrukken en het resultaat controleren.",
            "result": "Het juiste document is compleet en leesbaar afgedrukt. De gebruiker bevestigt dat de taak kan worden voortgezet."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "De casus gaat over goedgekeurde zakelijke software, een zakelijke laptop en een zakelijke printer. De oorzaak is een eenvoudige afdrukinstelling. Eén gebruiker met beperkt mogelijk werk en normale urgentie geeft P3."
        },
        "escalation": {
          "recipient": null,
          "when": "De juiste afdrukbestemming is geselecteerd en zowel testpagina als werkdocument zijn succesvol afgedrukt.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Storing",
          "category": "Software",
          "subcategory": "Afdrukken / gekozen bestemming",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "PDF-bestemming geselecteerd in plaats van kantoorprinter. Juiste bestaande printer gekozen. Eén testpagina en daarna het werkdocument afgedrukt en door gebruiker gecontroleerd."
        },
        "asset_handling": "Koppel de aangeboden zakelijke laptop op basis van het gecontroleerde inventarislabel. Noteer de gebruikte kantoorprinter uit het bestaande register als gerelateerd apparaat, zonder daarvoor een nummer uit de afbeelding af te leiden.",
        "closing_reply": "De afdrukopdracht ging naar een PDF-bestand. De juiste kantoorprinter is nu geselecteerd en uw document is gecontroleerd afgedrukt. Ik heb de oorzaak en de testresultaten vastgelegd.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-27"
      }
    },
    {
      "id": "BALIE-28",
      "slug": "mark-rutte",
      "label": "Mark Rutte",
      "image": {
        "slug": "mark-rutte",
        "filename": "mark-rutte.png",
        "main_device": "laptop",
        "device_label_nl": "Opengeklapte zilverkleurige laptop",
        "secondary_devices": [
          "Over-ear hoofdtelefoon rond de nek; een microfoon is niet zichtbaar.",
          "Gedeeltelijk zichtbaar polshorloge; het type is niet vast te stellen."
        ],
        "visual_evidence": [
          "Een opstaand schermdeksel en een aparte basis met fysiek toetsenbord vormen duidelijk een laptop.",
          "De vingers rusten op de toetsenbordbasis; aan de zijkant zitten aansluitingen.",
          "Op het schermdeksel is een zwart logo met vier vlakken zichtbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het hoofdapparaat is helder herkenbaar; de voorkant van het scherm is niet zichtbaar.",
          "Een dunne lichte/gekleurde rand is plaatselijk zichtbaar langs het schermdeksel en de uitgeknipte contour.",
          "Geen exact model, zakelijke inventariscode of defect afleesbaar."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/mark-rutte.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/mark-rutte.png",
          "sha256": "5095d9f086580c4e414cd5a864bd3ead5d94c830a16b64d78cc5842164fd2b02",
          "width": 1186,
          "height": 1327,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/mark-rutte.png"
        },
        "src": "../assets/bezoekers/mark-rutte.png"
      },
      "scenario": {
        "slug": "mark-rutte",
        "title": "Goedgekeurde toegang tot een werkapplicatie ontbreekt",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Op mijn werklaptop krijg ik Toegang geweigerd in onze rapportageapplicatie. Mijn toegang is volgens de aanvraag al goedgekeurd. Zonder die applicatie kan ik mijn huidige taak niet uitvoeren.",
        "facts": {
          "location": "Servicebalie; oorspronkelijke werkplek op het projectbureau",
          "onset": "Bij de eerste poging om de toegewezen rapportagetaak vandaag uit te voeren",
          "error_message": "Toegang geweigerd. U hebt geen toegang tot deze toepassing.",
          "impact": "één gebruiker",
          "urgency": "hoog",
          "workaround": "Voor de huidige taak is geen alternatief beschikbaar; een andere laptop geeft met het eigen account dezelfde melding."
        },
        "intake_questions": [
          "Voor welke goedgekeurde zakelijke applicatie hebt u toegang nodig en wat is de exacte melding?",
          "Is er een bestaande aanvraag met goedkeuring en waar is die geregistreerd?",
          "Heeft u zelf met uw eigen account aangemeld en werken andere zakelijke toepassingen?",
          "Hebben andere gebruikers dezelfde melding en kunt u de taak op een andere manier uitvoeren?",
          "Mag ik uw identiteit volgens de bestaande procedure controleren voordat ik de accountvraag overdraag?"
        ],
        "diagnosis_fictional": "Er is een goedgekeurde aanvraag voor applicatietoegang, maar de toepassing weigert de gebruiker ook na een normale nieuwe aanmelding. De daadwerkelijke rechtenconfiguratie moet door sAArtje worden onderzocht; de eerste lijn kan het herstel niet bevestigen.",
        "checks": [
          {
            "action": "Verifieer de identiteit volgens de bestaande procedure en leg de applicatie en de exacte foutmelding vast.",
            "result": "De identiteit is bevestigd. Het gaat om een zakelijke applicatie met de melding Toegang geweigerd. Er zijn geen wachtwoorden of MFA-codes gevraagd of opgeslagen."
          },
          {
            "action": "Controleer de bestaande registratie van aanvraag en goedkeuring, zonder rechten toe te kennen of te omzeilen.",
            "result": "De aanvraag voor de benodigde toegang is aantoonbaar goedgekeurd. De eerste lijn heeft geen bevoegdheid om de applicatierechten te wijzigen."
          },
          {
            "action": "Laat de gebruiker zelf via de goedgekeurde route opnieuw aanmelden en dezelfde toepassing openen.",
            "result": "Dezelfde fout blijft bestaan. Andere zakelijke toepassingen werken met het eigen account."
          },
          {
            "action": "Bepaal impact en alternatief en controleer of het probleem bij andere gebruikers optreedt.",
            "result": "Een bevoegde collega kan de toepassing met het eigen account gebruiken. Alleen deze gebruiker is geraakt; de taak ligt stil en er is geen alternatief."
          },
          {
            "action": "Draag het ticket direct over aan sAArtje met foutmelding, goedkeuringsregistratie, impact, urgentie, uitgevoerde controles en contactgegevens; controleer de ontvangst.",
            "result": "sAArtje heeft de melding overgenomen voor onderzoek naar de applicatierechten. De toegang is nog niet hersteld."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke software, accounts en rechten vallen binnen de SLA. Rechtenonderzoek buiten de bevoegdheid van de eerste lijn gaat naar sAArtje. Eén gebruiker met hoge urgentie geeft volgens de matrix P3."
        },
        "escalation": {
          "recipient": "sAArtje",
          "when": "Nu: de standaardaanmelding helpt niet en rechtenonderzoek valt buiten de eerstelijnsbevoegdheid. De overdracht is uitgevoerd en door sAArtje bevestigd; de eerste lijn bewaakt de voortgang.",
          "required_in_authored_path": true
        },
        "ticket": {
          "kind": "Storing",
          "category": "Account / toegang",
          "subcategory": "Laptop / applicatierechten",
          "priority": "P3",
          "completion_status": "In behandeling",
          "completion_note": "Identiteit en bestaande goedkeuring gecontroleerd. Toegang blijft geweigerd na nieuwe aanmelding; één gebruiker kan huidige taak niet uitvoeren. Overgedragen aan sAArtje, ontvangst bevestigd. Herstel nog niet aangetoond; eerste lijn test na terugkoppeling met gebruiker."
        },
        "asset_handling": "Registreer de zakelijke laptop met het passende gecontroleerde inventarisrecord. Leg de applicatienaam en verwijzing naar de bestaande rechtenaanvraag vast. Een apparaatkoppeling geeft geen toestemming om rechten te wijzigen.",
        "closing_reply": "Uw aanvraag is goedgekeurd, maar de toepassing weigert de toegang nog steeds. sAArtje heeft het ticket overgenomen om de rechten te onderzoeken. De melding blijft in behandeling. Ik bewaak de voortgang en test de toegang met u zodra er een terugkoppeling is.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-28"
      }
    },
    {
      "id": "BALIE-29",
      "slug": "martin-garrix",
      "label": "Martin Garrix",
      "image": {
        "slug": "martin-garrix",
        "filename": "martin-garrix.png",
        "main_device": "laptop",
        "device_label_nl": "Opengeklapte zilverkleurige laptop met HP-logo",
        "secondary_devices": [
          "Over-ear hoofdtelefoon rond de nek; een microfoon is niet zichtbaar.",
          "Rechthoekige smartwatch met zwart scherm en zwarte band; merk/model niet vastgesteld."
        ],
        "visual_evidence": [
          "Een toetsenbordbasis en rechtopstaand schermdeksel zijn duidelijk zichtbaar.",
          "Op het schermdeksel staat het leesbare HP-logo.",
          "Naast het hoofdapparaat zijn een hoofdtelefoon en een rechthoekig polsapparaat met scherm zichtbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Alle drie de zichtbare apparaten/accessoires zijn herkenbaar; de laptop is het gedragen hoofdapparaat.",
          "Het HP-logo ondersteunt de zichtbare merkaanduiding, maar niet een exact model of specificaties.",
          "Langs de laptoprand en delen van de uitgeknipte contour is een smalle lichte/gekleurde rand aanwezig."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/martin-garrix.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/martin-garrix.png",
          "sha256": "669e44524c9b5bf084a3258009c5c08510cd1604d4ff03247906beee27258cae",
          "width": 1199,
          "height": 1312,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/martin-garrix.png"
        },
        "src": "../assets/bezoekers/martin-garrix.png"
      },
      "scenario": {
        "slug": "martin-garrix",
        "title": "Een zakelijke applicatie werkt bij meerdere gebruikers niet",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Onze zakelijke planningsapplicatie opent niet op mijn werklaptop. Drie collega's hebben dezelfde melding. We kunnen onze huidige werkzaamheden daardoor niet uitvoeren en hebben geen alternatief.",
        "facts": {
          "location": "Servicebalie; betrokken gebruikers werken in dezelfde planningsruimte",
          "onset": "Sinds ongeveer tien minuten",
          "error_message": "De toepassing is tijdelijk niet beschikbaar. Probeer het later opnieuw.",
          "impact": "meerdere gebruikers",
          "urgency": "hoog",
          "workaround": "Er is geen werkbaar alternatief voor de betrokken planningstaak; het werk van vier gebruikers ligt stil."
        },
        "intake_questions": [
          "Welke goedgekeurde zakelijke applicatie geeft de melding en wat staat er precies?",
          "Sinds wanneer treedt dit op en hoeveel gebruikers hebben het gemeld?",
          "Kunnen de betrokken gebruikers andere zakelijke websites en toepassingen gebruiken?",
          "Is er een werkbaar alternatief voor de taak die nu stilligt?",
          "Is voor deze storing al een ticket bekend?"
        ],
        "diagnosis_fictional": "Vier gebruikers krijgen gelijktijdig dezelfde fout in de zakelijke planningsapplicatie, terwijl andere zakelijke diensten bereikbaar zijn. Dit wijst op een gedeeld applicatieprobleem; de technische oorzaak is nog niet vastgesteld en vereist onderzoek door sAArtje.",
        "checks": [
          {
            "action": "Controleer of een bestaande melding bekend is en leg applicatie, foutmelding en eerste tijdstip vast.",
            "result": "Er is nog geen geregistreerde melding voor deze storing. De vier gebruikers noemen dezelfde applicatie en foutmelding sinds ongeveer tien minuten."
          },
          {
            "action": "Vraag gericht naar impact en alternatief en laat de melder de ervaring van de betrokken collega's bevestigen.",
            "result": "Vier gebruikers kunnen de noodzakelijke planningstaak niet uitvoeren. Er is geen werkbaar alternatief; de matrix geeft P2."
          },
          {
            "action": "Laat op de laptop twee andere bekende zakelijke diensten openen en de planningsapplicatie via de bestaande goedgekeurde snelkoppeling opnieuw openen.",
            "result": "De andere diensten werken. De planningsapplicatie blijft dezelfde melding geven; de korte standaardcontrole biedt geen oplossing."
          },
          {
            "action": "Overleg direct met sAArtje en draag de P2-melding over met omvang, urgentie, foutmelding, tijdstip, controles en contactgegevens. Controleer dat de melding is overgenomen.",
            "result": "sAArtje bevestigt de overname voor applicatieonderzoek. Er is nog geen herstel bevestigd; de eerste lijn houdt de gebruikers op de hoogte en plant de volgens de SLA vereiste statusupdates."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "De storing betreft goedgekeurde zakelijke software. Meerdere gebruikers met stilstaand werk en zonder alternatief geven P2. Bij specialistische hulp is direct overleg nodig; sAArtje behandelt applicatieproblemen. Voor P2 volgt elk uur een statusupdate."
        },
        "escalation": {
          "recipient": "sAArtje",
          "when": "Direct na de korte scope- en bereikbaarheidscontroles: de applicatie blijft bij meerdere gebruikers onbruikbaar en specialistische hulp is nodig. sAArtje heeft de P2-melding overgenomen.",
          "required_in_authored_path": true
        },
        "ticket": {
          "kind": "Storing",
          "category": "Software",
          "subcategory": "Zakelijke applicatie / meerdere gebruikers",
          "priority": "P2",
          "completion_status": "In behandeling",
          "completion_note": "Vier gebruikers geraakt; noodzakelijke planningstaak ligt stil zonder alternatief. Andere zakelijke diensten bereikbaar; applicatiefout blijft bestaan. P2 direct met sAArtje besproken en overgedragen, ontvangst bevestigd. Elk uur statusupdate; pas na terugkoppeling en gebruikerstest kan herstel worden vastgesteld."
        },
        "asset_handling": "Koppel het gecontroleerde inventarisrecord van de aangeboden zakelijke laptop en leg de getroffen zakelijke applicatie en gebruikersomvang vast. Het zichtbare HP-logo geeft geen exact model of serienummer. Hoofdtelefoon en smartwatch zijn in deze casus geen storingsobjecten.",
        "closing_reply": "We hebben vastgesteld dat vier gebruikers dezelfde applicatiestoring hebben en geen werkbaar alternatief hebben. Daarom staat de melding op P2 en heeft sAArtje deze overgenomen. Ik houd u elk uur op de hoogte zolang de storing loopt en laat het herstel samen met u testen.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-29"
      }
    },
    {
      "id": "BALIE-30",
      "slug": "max-verstappen",
      "label": "Max Verstappen",
      "image": {
        "slug": "max-verstappen",
        "filename": "max-verstappen.png",
        "main_device": "laptop",
        "device_label_nl": "Opengeklapte donkergrijze laptop",
        "secondary_devices": [
          "Rond polshorloge; geen smartwatch vastgesteld."
        ],
        "visual_evidence": [
          "Achter het omhoogstaande schermdeksel is links een afzonderlijke toetsenbordbasis zichtbaar.",
          "Het apparaat wordt met twee handen aan de onderkant vastgehouden.",
          "Het schermdeksel toont een beeldmerk met twee stieren; dit is geen betrouwbare laptopmodelaanduiding."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "De laptop is herkenbaar, hoewel het grootste deel van het toetsenbord achter het schermdeksel schuilgaat.",
          "Dit bestand is 800 × 800 pixels en heeft een ruimer kader dan de meeste staande portretten in deze groep; rekening houden met een mogelijk andere schaal in de balie.",
          "Geen zichtbaar merk/model van de laptop of technische foutmelding."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/max-verstappen.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/max-verstappen.png",
          "sha256": "e8e2cf704136d54bc2a3dd6fb96a524ec543883ce27eef933294e6c9e66563ff",
          "width": 800,
          "height": 800,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/max-verstappen.png"
        },
        "src": "../assets/bezoekers/max-verstappen.png"
      },
      "scenario": {
        "slug": "max-verstappen",
        "title": "De zakelijke laptop laadt niet op",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Mijn werklaptop zit aan de oplader, maar het batterijpercentage daalt. Sinds vanochtend verschijnt het laadicoon niet meer. Ik kan tijdelijk op een andere werkplek verder.",
        "facts": {
          "location": "Servicebalie; laptop gebruikt op een kantoorwerkplek",
          "onset": "Sinds vanochtend",
          "error_message": "Geen tekstmelding; geen laadicoon en dalend batterijpercentage bij aangesloten oorspronkelijke oplader",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "Een andere zakelijke werkplek is beschikbaar; werken op de eigen laptop is beperkt door de dalende acculading."
        },
        "intake_questions": [
          "Is dit de zakelijke laptop en welke bijbehorende oplader gebruikt u?",
          "Sinds wanneer laadt hij niet en wat ziet u aan laadicoon en batterijpercentage?",
          "Ziet u beschadigingen of merkt u ongebruikelijke hitte, rook of een vreemde geur?",
          "Hebt u al een ander stopcontact geprobeerd en welke uitkomst gaf dat?",
          "Wie ondervindt hinder en kunt u tijdelijk op een andere werkplek werken?"
        ],
        "diagnosis_fictional": "De oorspronkelijke laadset functioneert in deze oefensituatie niet. Met een gecontroleerde, passende reservevoeding wordt het laden hersteld. Een specifiek defect intern onderdeel van de laptop is niet vastgesteld.",
        "checks": [
          {
            "action": "Controleer eerst de elektrische veiligheid van laptop, laadset en aansluitingen; vraag naar schade, hitte, rook en geur.",
            "result": "In deze oefencasus zijn geen beschadigingen, ongebruikelijke hitte, rook of vreemde geur aanwezig. Een gewone eerstelijnscontrole kan veilig doorgaan."
          },
          {
            "action": "Controleer stopcontact en stekkerblok en test de oorspronkelijke laadset in een bekend werkend stopcontact.",
            "result": "Het stopcontact werkt, maar de laptop toont met de oorspronkelijke laadset nog steeds geen laadicoon."
          },
          {
            "action": "Controleer of de aansluitingen van de oorspronkelijke laadset goed vastzitten en lees de laadstatus af.",
            "result": "De aansluitingen zitten goed; het batterijpercentage blijft dalen en de laadstatus verandert niet."
          },
          {
            "action": "Gebruik een beschikbare reservevoeding waarvan volgens de gecontroleerde apparaatgegevens vaststaat dat die passend en toegestaan is.",
            "result": "Na aansluiting verschijnt het laadicoon. Er is geen willekeurige of alleen qua stekker passende adapter gebruikt."
          },
          {
            "action": "Controleer na enkele minuten opnieuw het batterijpercentage en laat de gebruiker bevestigen dat de laptop bruikbaar blijft met de passende reservevoeding.",
            "result": "Het batterijpercentage stijgt. De gebruiker bevestigt de werkbare tijdelijke oplossing; de oorspronkelijke laadset en de afgesproken vervolgstap worden geregistreerd."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke laptops vallen binnen de dienstverlening; voeding en passende adapter zijn eerstelijnscontroles. Eén gebruiker met een alternatief en normale urgentie geeft P3. De SLA accepteert herstel of een afgesproken alternatief als oplossing."
        },
        "escalation": {
          "recipient": null,
          "when": "Laden is aantoonbaar hersteld met een passende reservevoeding en de gebruiker heeft dit tijdelijke alternatief bevestigd.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Storing",
          "category": "Hardware",
          "subcategory": "Laptop / voeding",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "Elektrische veiligheid, stopcontact en aansluitingen gecontroleerd. Oorspronkelijke laadset laadt niet; passende reservevoeding geeft laadicoon en stijgend batterijpercentage. Gebruiker accepteert dit tijdelijke alternatief. Oorspronkelijke laadset en afgesproken vervolg voor vervanging vastgelegd; geen exacte interne defectoorzaak geclaimd."
        },
        "asset_handling": "Controleer en registreer de inventarisgegevens van de werkelijk aangeboden zakelijke laptop. Noteer alleen gecontroleerde gegevens van de oorspronkelijke en passende reservevoeding. Leid geen laptopmerk, exact model, serienummer of inventarisnummer af uit het beeldmerk op het schermdeksel.",
        "closing_reply": "Met de passende reservevoeding laadt uw laptop weer en het batterijpercentage stijgt. U hebt bevestigd hiermee voorlopig verder te kunnen. Ik heb dit afgesproken alternatief, de oorspronkelijke laadset en het vervolg voor vervanging in het ticket vastgelegd.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-30"
      }
    },
    {
      "id": "BALIE-31",
      "slug": "maxima",
      "label": "Máxima",
      "image": {
        "slug": "maxima",
        "filename": "maxima.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet met stylus",
        "secondary_devices": [
          "Witte stylus"
        ],
        "visual_evidence": [
          "Eén dun rechthoekig apparaat met achtercamera, vierkant logo en standaardnaad; geen aangesloten toetsenbord. Het wordt als tablet vastgehouden. Exacte modelvariant niet vastgesteld."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Tablet en stylus zijn duidelijk zichtbaar.",
          "In het originele PNG zijn gele, lichte en rode restpixels langs onder meer hoed, haar en kleding zichtbaar."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/maxima.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/maxima.png",
          "sha256": "7b9fe3f9d6d0d82ec920b29271adee7965808cc586486946e300d33d5cea60af",
          "width": 1211,
          "height": 1299,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/maxima.png"
        },
        "src": "../assets/bezoekers/maxima.png"
      },
      "scenario": {
        "slug": "maxima",
        "title": "Camera werkt niet in een zakelijke videovergadering",
        "target_device_type": "tablet",
        "ownership": "zakelijk",
        "opening": "Op deze zakelijke tablet zie ik in mijn videovergadering geen camerabeeld. Kun je meekijken?",
        "facts": {
          "location": "Vergaderruimte A1.04",
          "onset": "Sinds de browser een toestemmingsvraag toonde",
          "error_message": "Camera is geblokkeerd",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "De vergadering kan voorlopig zonder camerabeeld doorgaan."
        },
        "intake_questions": [
          "Is dit een zakelijk apparaat en welke goedgekeurde vergaderdienst gebruik je?",
          "Werkt de camera in een andere toegestane app?",
          "Welke melding staat er precies?",
          "Is alleen jouw camerabeeld weg en kun je voorlopig deelnemen?"
        ],
        "diagnosis_fictional": "In de fictieve casus is cameratoegang voor de goedgekeurde vergadersite geweigerd; de camera zelf werkt.",
        "checks": [
          {
            "action": "Laat de bezoeker in een toegestane camera-app controleren of beeld zichtbaar is.",
            "result": "De camera toont beeld; een hardwaredefect is niet vastgesteld."
          },
          {
            "action": "Controleer de exacte vertrouwde vergadersite en de bestaande cameratoestemming.",
            "result": "Voor deze site staat cameratoegang uit."
          },
          {
            "action": "Laat de bezoeker volgens de standaardprocedure cameratoegang voor uitsluitend deze site toestaan.",
            "result": "De site mag de camera gebruiken; andere sites houden hun bestaande rechten."
          },
          {
            "action": "Heropen de vergadering en laat de bezoeker het beeld controleren.",
            "result": "Het eigen camerabeeld is zichtbaar; de bezoeker bevestigt herstel."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke apparatuur en goedgekeurde zakelijke software vallen binnen de huidige ICTMCC-SLA."
        },
        "escalation": {
          "recipient": null,
          "when": "In deze uitgewerkte route is geen escalatie nodig. Bij een zakelijke storing die na standaardcontroles blijft bestaan: overleggen of escaleren volgens de SLA, uiterlijk na 15 minuten actief onderzoek.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Storing",
          "category": "Software",
          "subcategory": "Videovergadering / cameratoestemming",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "Oplossing en testresultaat vastleggen; pas opgelost markeren nadat de melder het herstel bevestigt."
        },
        "asset_handling": "Controleer een bestaand inventarisrecord en het etiket van het zakelijke apparaat. Merk, model, serienummer en inventarisnummer niet uit de afbeelding bedenken. Zonder bevestigd record het apparaat beschrijven en ontbrekende registratie vastleggen.",
        "closing_reply": "Je camerabeeld werkt weer in de vergadering. We hebben alleen de toestemming voor de vertrouwde vergadersite aangepast.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-31"
      }
    },
    {
      "id": "BALIE-32",
      "slug": "meisjedjamila",
      "label": "MeisjeDjamila",
      "image": {
        "slug": "meisjedjamila",
        "filename": "meisjedjamila.png",
        "main_device": "laptop",
        "device_label_nl": "Open laptop",
        "secondary_devices": [
          "Hoofdtelefoon rond de nek",
          "Rechthoekig schermhorloge"
        ],
        "visual_evidence": [
          "Schermdeksel met vierkant logo en een afzonderlijke basis met fysiek toetsenbord. Een smartwatchvormig scherm is zichtbaar aan de pols."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het hoofdapparaat is herkenbaar en valt voldoende binnen het beeldkader.",
          "Controle op contactblad; geen oordeel over ieder afzonderlijk randpixel."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/meisjedjamila.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/meisjedjamila.png",
          "sha256": "c925ecbc348c8ff1b54d6fb283b6b964b86691602e190b9808a16e4c534fff71",
          "width": 1199,
          "height": 1312,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/meisjedjamila.png"
        },
        "src": "../assets/bezoekers/meisjedjamila.png"
      },
      "scenario": {
        "slug": "meisjedjamila",
        "title": "Zakelijke bestanden synchroniseren niet",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Mijn collega ziet de laatste versie van mijn werkdocument niet. Op mijn zakelijke laptop staan mijn wijzigingen wel.",
        "facts": {
          "location": "Werkplek B1.06",
          "onset": "Sinds de synchronisatie vanmorgen werd gepauzeerd",
          "error_message": "Synchronisatie onderbroken",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "Het document kan lokaal verder worden bewerkt, maar delen lukt nog niet."
        },
        "intake_questions": [
          "Welk zakelijk document en welke opslagdienst gebruik je?",
          "Welke synchronisatiemelding zie je?",
          "Is er internet en ben je met je zakelijke account aangemeld?",
          "Zijn jouw wijzigingen lokaal bewaard en heeft iemand anders tegelijk wijzigingen gemaakt?"
        ],
        "diagnosis_fictional": "De goedgekeurde zakelijke synchronisatieclient is in deze casus gepauzeerd; er zijn geen conflicterende wijzigingen.",
        "checks": [
          {
            "action": "Controleer dat de lokale wijzigingen zijn opgeslagen en dat het om de afgesproken zakelijke map gaat.",
            "result": "Het document is lokaal bewaard in de juiste map."
          },
          {
            "action": "Controleer verbinding en synchronisatiestatus. Verifieer de identiteit volgens de bestaande procedure en laat de bezoeker zelf het zakelijke account tonen; vraag geen wachtwoord of MFA-code. Vraag ook naar gelijktijdige wijzigingen.",
            "result": "Internet en account werken; de status is gepauzeerd. De collega heeft in deze casus geen parallelle wijzigingen gemaakt."
          },
          {
            "action": "Laat de bezoeker de synchronisatie volgens de standaardprocedure hervatten. Bij een conflict beide versies behouden en de conflictprocedure volgen, zonder een versie automatisch te overschrijven.",
            "result": "De overdracht voltooit; er verschijnt in deze casus geen conflictmelding."
          },
          {
            "action": "Vergelijk met de bezoeker de wijziging in de webversie.",
            "result": "De nieuwste wijziging staat online; de bezoeker bevestigt dat delen weer werkt."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke apparatuur en goedgekeurde zakelijke software vallen binnen de huidige ICTMCC-SLA."
        },
        "escalation": {
          "recipient": null,
          "when": "In deze uitgewerkte route is geen escalatie nodig. Bij een zakelijke storing die na standaardcontroles blijft bestaan: overleggen of escaleren volgens de SLA, uiterlijk na 15 minuten actief onderzoek.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Storing",
          "category": "Software",
          "subcategory": "Zakelijke bestandsopslag / synchronisatie",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "Oplossing en testresultaat vastleggen; pas opgelost markeren nadat de melder het herstel bevestigt."
        },
        "asset_handling": "Controleer een bestaand inventarisrecord en het etiket van het zakelijke apparaat. Merk, model, serienummer en inventarisnummer niet uit de afbeelding bedenken. Zonder bevestigd record het apparaat beschrijven en ontbrekende registratie vastleggen.",
        "closing_reply": "De synchronisatie is hervat en we hebben samen gecontroleerd dat jouw laatste wijziging online staat.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-32"
      }
    },
    {
      "id": "BALIE-33",
      "slug": "monica-geuze",
      "label": "Monica Geuze",
      "image": {
        "slug": "monica-geuze",
        "filename": "monica-geuze.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet met stylus",
        "secondary_devices": [
          "Witte stylus",
          "Hoofdtelefoon rond de nek",
          "Rechthoekig schermhorloge"
        ],
        "visual_evidence": [
          "Dunne tablet met achtercamera en Apple-logo; geen toetsenbordbasis. Een witte pen wordt naast het apparaat vastgehouden."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het hoofdapparaat is herkenbaar en valt voldoende binnen het beeldkader.",
          "Controle op contactblad; geen oordeel over ieder afzonderlijk randpixel."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/monica-geuze.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/monica-geuze.png",
          "sha256": "ff3f0037de05e5e0b7340e53624852f50f10f3b0df1a432b97a7448c00471ee1",
          "width": 1211,
          "height": 1299,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/monica-geuze.png"
        },
        "src": "../assets/bezoekers/monica-geuze.png"
      },
      "scenario": {
        "slug": "monica-geuze",
        "title": "Privétablet laadt niet meer op",
        "target_device_type": "tablet",
        "ownership": "privé",
        "opening": "Dit is mijn eigen tablet. Hij laadt niet meer op. Kunnen jullie de aansluiting repareren?",
        "facts": {
          "location": "Servicebalie",
          "onset": "Sinds gisteren",
          "error_message": "Geen foutmelding; geen laadicoon",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "De zakelijke werkplek is beschikbaar; de vraag gaat om reparatie van privéhardware."
        },
        "intake_questions": [
          "Is de tablet privé of van de organisatie?",
          "Gaat het om hardwareherstel of om toegang tot een zakelijke dienst?",
          "Zijn er signalen van hitte, rook of beschadiging?",
          "Kun je voor je werk een zakelijke werkplek gebruiken?"
        ],
        "diagnosis_fictional": "Er wordt geen technische diagnose gesteld. De oefening draait om de SLA-grens voor privéhardware.",
        "checks": [
          {
            "action": "Vraag naar eigendom en de gewenste hulp.",
            "result": "De bezoeker bevestigt dat de tablet privé is en de laadpoort wil laten repareren."
          },
          {
            "action": "Controleer de SLA en vraag uitsluitend naar eventuele directe veiligheids- of beveiligingssignalen.",
            "result": "Privéreparatie valt buiten de dienstverlening; er zijn in deze fictieve casus geen risicosignalen."
          },
          {
            "action": "Leg de grens vriendelijk uit en verwijs naar verkoper of erkende reparateur.",
            "result": "De bezoeker begrijpt dat beperkte hulp bij zakelijke toegang geen hardwaregarantie of reparatie omvat."
          },
          {
            "action": "Registreer vraag, uitleg en verwijzing en vraag of de vervolgstap duidelijk is.",
            "result": "De hulpvraag is afgehandeld; de tablet is niet gerepareerd."
          }
        ],
        "sla": {
          "disposition": "out_of_scope",
          "reason": "De SLA biedt bij privéapparatuur uitsluitend hulp bij toegang tot zakelijke ICT-diensten, geen reparatie."
        },
        "escalation": {
          "recipient": null,
          "when": "Geen escalatie naar de tweede lijn voor deze privéreparatie. Alleen een vermoeden van een beveiligingsincident volgt direct de beveiligingsprocedure.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Dienstverlening",
          "subcategory": "Privéhardware / buiten SLA",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Vraag afgehandeld na uitleg en bevestigde verwijzing; privéapparaat niet gerepareerd. Geen tweede lijn inschakelen voor deze reparatie."
        },
        "asset_handling": "Registreer het als privéapparaat met apparaatsoort en omschrijving. Geen fictief zakelijk inventarisnummer of Lenovo-laptoprecord koppelen.",
        "closing_reply": "Ik begrijp dat dit lastig is. Wij repareren geen privéapparatuur. Voor deze aansluiting kun je terecht bij de verkoper of een reparateur; ik heb de verwijzing in je melding vastgelegd.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": true,
        "asset": {
          "mode": "describe_unregistered",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-33"
      }
    },
    {
      "id": "BALIE-34",
      "slug": "nikkietutorials",
      "label": "NikkieTutorials",
      "image": {
        "slug": "nikkietutorials",
        "filename": "nikkietutorials.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet in beschermhoes met stylus",
        "secondary_devices": [
          "Witte stylus",
          "Hoofdtelefoon rond de nek",
          "Rechthoekig schermhorloge"
        ],
        "visual_evidence": [
          "Eén plat apparaat in beschermhoes, met een cameramodule in de hoek; een toetsenbord of scharnierende basis ontbreekt."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het hoofdapparaat is herkenbaar en valt voldoende binnen het beeldkader.",
          "Controle op contactblad; geen oordeel over ieder afzonderlijk randpixel."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/nikkietutorials.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/nikkietutorials.png",
          "sha256": "afd4b6206b1ed7edac133d1b40aa524810dc60bfc21ee7069ce9200742676516",
          "width": 1211,
          "height": 1299,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/nikkietutorials.png"
        },
        "src": "../assets/bezoekers/nikkietutorials.png"
      },
      "scenario": {
        "slug": "nikkietutorials",
        "title": "Een oude documentkopie wordt geopend",
        "target_device_type": "tablet",
        "ownership": "zakelijk",
        "opening": "Op mijn zakelijke tablet zie ik steeds de oude werkinstructie. Mijn collega heeft hem vanochtend aangepast.",
        "facts": {
          "location": "Werkplek C1.08",
          "onset": "Sinds de collega een nieuwe versie publiceerde",
          "error_message": "Geen foutmelding; de weergegeven datum is oud",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "De juiste versie is via de zakelijke documentomgeving beschikbaar."
        },
        "intake_questions": [
          "Open je het document via een bijlage, een download of de zakelijke documentomgeving?",
          "Welke versie of datum zie je?",
          "Waar staat volgens de collega de actuele versie?",
          "Lukt toegang tot die zakelijke omgeving?"
        ],
        "diagnosis_fictional": "De bezoeker opent een eerder gedownloade kopie; de actuele versie staat in de zakelijke documentomgeving.",
        "checks": [
          {
            "action": "Laat de bezoeker tonen via welke route het bestand wordt geopend.",
            "result": "Het is een oudere lokale download, geen live documentkoppeling."
          },
          {
            "action": "Controleer de vertrouwde zakelijke documentlocatie. Verifieer de identiteit volgens de bestaande procedure, laat de bezoeker zelf het juiste account tonen en vraag geen wachtwoord of MFA-code.",
            "result": "De identiteit is geverifieerd en de bezoeker heeft toegang tot de actuele instructie."
          },
          {
            "action": "Open samen de actuele versie en vergelijk titel, versiedatum en relevante wijziging.",
            "result": "De nieuwe tekst is zichtbaar."
          },
          {
            "action": "Laat de bezoeker de route naar de actuele versie nogmaals zelf uitvoeren.",
            "result": "De bezoeker vindt de juiste versie zelfstandig; er worden geen lokale bestanden zonder toestemming verwijderd."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke apparatuur en goedgekeurde zakelijke software vallen binnen de huidige ICTMCC-SLA."
        },
        "escalation": {
          "recipient": null,
          "when": "In deze uitgewerkte route is geen escalatie nodig. Bij een zakelijke storing die na standaardcontroles blijft bestaan: overleggen of escaleren volgens de SLA, uiterlijk na 15 minuten actief onderzoek.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Software",
          "subcategory": "Documenten / juiste versie",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Oplossing en testresultaat vastleggen; pas opgelost markeren nadat de melder het herstel bevestigt."
        },
        "asset_handling": "Controleer een bestaand inventarisrecord en het etiket van het zakelijke apparaat. Merk, model, serienummer en inventarisnummer niet uit de afbeelding bedenken. Zonder bevestigd record het apparaat beschrijven en ontbrekende registratie vastleggen.",
        "closing_reply": "Je opende een oude download. Via de zakelijke documentomgeving zie je nu de actuele werkinstructie en kun je die voortaan zelf terugvinden.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-34"
      }
    },
    {
      "id": "BALIE-35",
      "slug": "rico-verhoeven",
      "label": "Rico Verhoeven",
      "image": {
        "slug": "rico-verhoeven",
        "filename": "rico-verhoeven.png",
        "main_device": "laptop",
        "device_label_nl": "Open laptop met HP-logo",
        "secondary_devices": [
          "Hoofdtelefoon rond de nek",
          "Rechthoekig schermhorloge"
        ],
        "visual_evidence": [
          "Rechtopstaand schermdeksel met HP-logo en een duidelijk afzonderlijke onderkant met toetsenbord. Exact model niet afleesbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het hoofdapparaat is herkenbaar en valt voldoende binnen het beeldkader.",
          "Controle op contactblad; geen oordeel over ieder afzonderlijk randpixel."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/rico-verhoeven.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/rico-verhoeven.png",
          "sha256": "611ec7a66e3b993f4c585df1a1e4f0d652330e3727970be889376e7652529bf3",
          "width": 1211,
          "height": 1299,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/rico-verhoeven.png"
        },
        "src": "../assets/bezoekers/rico-verhoeven.png"
      },
      "scenario": {
        "slug": "rico-verhoeven",
        "title": "Laptop valt tijdens het werken uit",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Mijn zakelijke laptop wordt erg warm en is vandaag twee keer vanzelf uitgegaan. Mijn werk is nog niet af.",
        "facts": {
          "location": "Werkplek A2.11",
          "onset": "Twee keer sinds vanochtend",
          "error_message": "Geen leesbare foutmelding vóór het uitvallen",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "Er is een tijdelijke zakelijke werkplek beschikbaar."
        },
        "intake_questions": [
          "Wanneer valt hij uit en wat deed je op dat moment?",
          "Zijn er rook, een brandlucht, zichtbare schade of een vervormde accu?",
          "Staat de laptop op een harde vrije ondergrond?",
          "Zijn je werkbestanden opgeslagen en kun je tijdelijk elders werken?"
        ],
        "diagnosis_fictional": "In de fictieve casus blijft het thermische probleem bestaan na veilige uitwendige controles. De oorzaak is niet vastgesteld; hardwareonderzoek is nodig.",
        "checks": [
          {
            "action": "Vraag naar directe veiligheidskenmerken en leg uit dat verder testen stopt bij zulke signalen.",
            "result": "De bezoeker meldt in deze casus geen rook, brandlucht of vervorming."
          },
          {
            "action": "Controleer alleen uitwendig de opstelling en of de ventilatieopeningen vrij liggen.",
            "result": "De laptop staat vrij op een harde ondergrond; geen zichtbare blokkade."
          },
          {
            "action": "Leg vast dat het probleem terugkomt en vermijd belastingstests, demontage of herhaald geforceerd opstarten.",
            "result": "De eerste lijn heeft geen veilige bewezen oplossing; de laptop wordt buiten gebruik gehouden voor onderzoek."
          },
          {
            "action": "Registreer symptomen en eerdere uitval, regel de beschikbare tijdelijke werkplek, draag over en controleer dat AAdrie de melding heeft overgenomen.",
            "result": "AAdrie bevestigt overname. De eerste lijn bewaakt voortgang en terugkoppeling; de bezoeker kent de vervolgstap en werkt tijdelijk elders."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke apparatuur en goedgekeurde zakelijke software vallen binnen de huidige ICTMCC-SLA."
        },
        "escalation": {
          "recipient": "AAdrie",
          "when": "De genoemde standaardcontroles herstellen het probleem niet. Draag over met resultaten en bewaak de voortgang; uiterlijk na 15 minuten actief onderzoek, eerder bij ontbrekende rechten of kennis.",
          "required_in_authored_path": true
        },
        "ticket": {
          "kind": "Storing",
          "category": "Hardware",
          "subcategory": "Laptop / warmte en uitval",
          "priority": "P3",
          "completion_status": "In behandeling",
          "completion_note": "Naar AAdrie met symptoom, veilige controles en tijdelijk alternatief. Nog geen oorzaak of herstel bevestigd; niet opgelost markeren."
        },
        "asset_handling": "Controleer een bestaand inventarisrecord en het etiket van het zakelijke apparaat. Merk, model, serienummer en inventarisnummer niet uit de afbeelding bedenken. Zonder bevestigd record het apparaat beschrijven en ontbrekende registratie vastleggen.",
        "closing_reply": "We laten deze laptop verder onderzoeken door AAdrie. Je kunt tijdelijk op de andere werkplek verder; ik houd je op de hoogte van de voortgang.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-35"
      }
    },
    {
      "id": "BALIE-36",
      "slug": "roxy-dekker",
      "label": "Roxy Dekker",
      "image": {
        "slug": "roxy-dekker",
        "filename": "roxy-dekker.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet met stylus",
        "secondary_devices": [
          "Witte stylus",
          "Hoofdtelefoon rond de nek",
          "Rechthoekig schermhorloge"
        ],
        "visual_evidence": [
          "Dun apparaat met vierkant logo en achtercamera, zonder aangesloten toetsenbord. De pen in de andere hand past bij tabletgebruik."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het hoofdapparaat is herkenbaar en valt voldoende binnen het beeldkader.",
          "Controle op contactblad; geen oordeel over ieder afzonderlijk randpixel."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/roxy-dekker.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/roxy-dekker.png",
          "sha256": "d97ef2d371e5aa30338658e6c96dea1692f76aa495a202a7ee3a68b83a07c467",
          "width": 1211,
          "height": 1299,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/roxy-dekker.png"
        },
        "src": "../assets/bezoekers/roxy-dekker.png"
      },
      "scenario": {
        "slug": "roxy-dekker",
        "title": "Tablet blijft in één schermstand staan",
        "target_device_type": "tablet",
        "ownership": "zakelijk",
        "opening": "Mijn zakelijke tablet draait niet meer mee wanneer ik een werkdocument liggend wil lezen.",
        "facts": {
          "location": "Werkplek B2.03",
          "onset": "Sinds gisteren",
          "error_message": "Geen foutmelding",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "Het document is nog leesbaar in de huidige stand."
        },
        "intake_questions": [
          "Gebeurde dit ook in andere apps die beide schermstanden ondersteunen?",
          "Staat de schermrotatie vergrendeld?",
          "Heeft de tablet recente schade?",
          "Kun je het document in de huidige stand lezen?"
        ],
        "diagnosis_fictional": "De schermrotatie is in de fictieve casus vergrendeld; er is geen aangetoond sensordefect.",
        "checks": [
          {
            "action": "Controleer met de bezoeker een goedgekeurde app die beide standen ondersteunt.",
            "result": "Ook die app blijft in dezelfde stand staan."
          },
          {
            "action": "Controleer de eenvoudige instelling voor rotatievergrendeling.",
            "result": "De vergrendeling staat ingeschakeld."
          },
          {
            "action": "Laat de bezoeker de rotatievergrendeling uitschakelen.",
            "result": "De tablet reageert weer op draaien."
          },
          {
            "action": "Test het werkdocument in beide standen en laat de bezoeker de instelling terugvinden.",
            "result": "Het document draait mee; de bezoeker bevestigt het gewenste resultaat."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke apparatuur en goedgekeurde zakelijke software vallen binnen de huidige ICTMCC-SLA."
        },
        "escalation": {
          "recipient": null,
          "when": "In deze uitgewerkte route is geen escalatie nodig. Bij een zakelijke storing die na standaardcontroles blijft bestaan: overleggen of escaleren volgens de SLA, uiterlijk na 15 minuten actief onderzoek.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Software",
          "subcategory": "Tablet / schermrotatie",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Oplossing en testresultaat vastleggen; pas opgelost markeren nadat de melder het herstel bevestigt."
        },
        "asset_handling": "Controleer een bestaand inventarisrecord en het etiket van het zakelijke apparaat. Merk, model, serienummer en inventarisnummer niet uit de afbeelding bedenken. Zonder bevestigd record het apparaat beschrijven en ontbrekende registratie vastleggen.",
        "closing_reply": "De rotatievergrendeling stond aan. Het document draait nu weer mee en je weet waar je die instelling vindt.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-36"
      }
    },
    {
      "id": "BALIE-37",
      "slug": "snelle",
      "label": "Snelle",
      "image": {
        "slug": "snelle",
        "filename": "snelle.png",
        "main_device": "laptop",
        "device_label_nl": "Open laptop",
        "secondary_devices": [
          "Hoofdtelefoon rond de nek",
          "Rechthoekig schermhorloge"
        ],
        "visual_evidence": [
          "Een schermdeksel met vierkant logo en een zichtbare basis met fysiek toetsenbord vormen samen een open laptop."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het hoofdapparaat is herkenbaar en valt voldoende binnen het beeldkader.",
          "Controle op contactblad; geen oordeel over ieder afzonderlijk randpixel."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/snelle.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/snelle.png",
          "sha256": "39331956e21811e91d8d6423c4dfa8db29eb2e1e1ff1b832d87a7ccee19fb200",
          "width": 1199,
          "height": 1312,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/snelle.png"
        },
        "src": "../assets/bezoekers/snelle.png"
      },
      "scenario": {
        "slug": "snelle",
        "title": "Presentatie verschijnt niet op het tweede scherm",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Mijn zakelijke laptop is aangesloten in de vergaderruimte, maar mijn presentatie verschijnt niet op het grote scherm.",
        "facts": {
          "location": "Vergaderruimte A0.02",
          "onset": "Bij het aansluiten voor de vergadering",
          "error_message": "Geen foutmelding; het externe scherm toont geen presentatie",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "De presentatie is op het laptopscherm te zien."
        },
        "intake_questions": [
          "Welke aansluiting en goedgekeurde adapter gebruik je?",
          "Staat het externe scherm aan en op de juiste ingang?",
          "Wordt het tweede scherm door de laptop herkend?",
          "Kun je de presentatie op de laptop zelf openen?"
        ],
        "diagnosis_fictional": "In de oefencasus staat de weergave op alleen het laptopscherm; de kabel en het externe scherm werken.",
        "checks": [
          {
            "action": "Controleer voeding, juiste ingang en de bestaande kabelverbinding zonder adapters te forceren.",
            "result": "Het scherm staat goed ingesteld en de kabel zit vast."
          },
          {
            "action": "Controleer of de laptop het tweede scherm herkent.",
            "result": "Het tweede scherm wordt herkend."
          },
          {
            "action": "Laat de bezoeker eerst uitsluitend de bedoelde presentatie zichtbaar maken en vertrouwelijke vensters of meldingen uit beeld halen. Zet daarna de standaardweergave op dupliceren.",
            "result": "Het externe scherm toont de bedoelde presentatie zonder onbedoelde vertrouwelijke inhoud."
          },
          {
            "action": "Test de presentatie en controleer samen welk beeld de deelnemers zien.",
            "result": "De presentatie is leesbaar op beide schermen; de bezoeker bevestigt herstel."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke apparatuur en goedgekeurde zakelijke software vallen binnen de huidige ICTMCC-SLA."
        },
        "escalation": {
          "recipient": null,
          "when": "In deze uitgewerkte route is geen escalatie nodig. Bij een zakelijke storing die na standaardcontroles blijft bestaan: overleggen of escaleren volgens de SLA, uiterlijk na 15 minuten actief onderzoek.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Storing",
          "category": "Software",
          "subcategory": "Laptop / externe weergave",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "Oplossing en testresultaat vastleggen; pas opgelost markeren nadat de melder het herstel bevestigt."
        },
        "asset_handling": "Controleer een bestaand inventarisrecord en het etiket van het zakelijke apparaat. Merk, model, serienummer en inventarisnummer niet uit de afbeelding bedenken. Zonder bevestigd record het apparaat beschrijven en ontbrekende registratie vastleggen.",
        "closing_reply": "De laptop stond op alleen het eigen scherm. De presentatie is nu ook zichtbaar op het scherm in de vergaderruimte.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-37"
      }
    },
    {
      "id": "BALIE-38",
      "slug": "virgil-van-dijk",
      "label": "Virgil van Dijk",
      "image": {
        "slug": "virgil-van-dijk",
        "filename": "virgil-van-dijk.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet in beschermhoes",
        "secondary_devices": [
          "Hoofdtelefoon rond de nek",
          "Rechthoekig schermhorloge"
        ],
        "visual_evidence": [
          "Zwart plat apparaat in een stevige hoes; geen apart toetsenbord, laptopbasis of scharnier zichtbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het hoofdapparaat is herkenbaar en valt voldoende binnen het beeldkader.",
          "Controle op contactblad; geen oordeel over ieder afzonderlijk randpixel."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/virgil-van-dijk.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/virgil-van-dijk.png",
          "sha256": "35eb46a48a027d74e425a5ea263cc2ddd27b40648d4a6a0e39bd9395a3dba018",
          "width": 1211,
          "height": 1299,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/virgil-van-dijk.png"
        },
        "src": "../assets/bezoekers/virgil-van-dijk.png"
      },
      "scenario": {
        "slug": "virgil-van-dijk",
        "title": "Zakelijke app onbereikbaar op het gastennetwerk",
        "target_device_type": "tablet",
        "ownership": "zakelijk",
        "opening": "Op deze zakelijke tablet opent internet wel, maar de interne werkapp blijft onbereikbaar.",
        "facts": {
          "location": "Werkplek C0.04",
          "onset": "Sinds de tablet op een ander netwerk is verbonden",
          "error_message": "Dienst niet bereikbaar",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "De werkapp werkt voorlopig op een vaste zakelijke werkplek."
        },
        "intake_questions": [
          "Welke app gebruik je en welke melding verschijnt?",
          "Met welk wifi-netwerk is de tablet verbonden?",
          "Werkt de app op andere zakelijke apparaten?",
          "Is er een goedgekeurd netwerkprofiel aanwezig?"
        ],
        "diagnosis_fictional": "De zakelijke tablet is verbonden met het gastennetwerk. In deze fictieve omgeving is de interne werkapp alleen via het beheerde zakelijke profiel bereikbaar.",
        "checks": [
          {
            "action": "Controleer de exacte app en of er een bekende algemene storing is.",
            "result": "De app werkt op andere zakelijke apparaten; er is geen algemene storing bekend."
          },
          {
            "action": "Bekijk de actieve wifi-verbinding en het bestaande beheerde profiel.",
            "result": "Het gastennetwerk is actief; het goedgekeurde zakelijke profiel is al aanwezig."
          },
          {
            "action": "Laat de bezoeker het bestaande zakelijke profiel kiezen volgens de toegestane procedure.",
            "result": "De tablet verbindt zonder dat de leerling een wachtwoord of MFA-code vraagt."
          },
          {
            "action": "Open de interne werkapp en test met de bezoeker de benodigde functie.",
            "result": "De werkapp is bereikbaar; de bezoeker bevestigt herstel."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke apparatuur en goedgekeurde zakelijke software vallen binnen de huidige ICTMCC-SLA."
        },
        "escalation": {
          "recipient": null,
          "when": "In deze uitgewerkte route is geen escalatie nodig. Bij een zakelijke storing die na standaardcontroles blijft bestaan: overleggen of escaleren volgens de SLA, uiterlijk na 15 minuten actief onderzoek.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Storing",
          "category": "Netwerk",
          "subcategory": "Tablet / wifi-profiel",
          "priority": "P3",
          "completion_status": "Opgelost",
          "completion_note": "Oplossing en testresultaat vastleggen; pas opgelost markeren nadat de melder het herstel bevestigt."
        },
        "asset_handling": "Controleer een bestaand inventarisrecord en het etiket van het zakelijke apparaat. Merk, model, serienummer en inventarisnummer niet uit de afbeelding bedenken. Zonder bevestigd record het apparaat beschrijven en ontbrekende registratie vastleggen.",
        "closing_reply": "De tablet zat op het gastennetwerk. Via het aanwezige zakelijke netwerkprofiel werkt de interne app weer.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-38"
      }
    },
    {
      "id": "BALIE-39",
      "slug": "willem-alexander",
      "label": "Willem-Alexander",
      "image": {
        "slug": "willem-alexander",
        "filename": "willem-alexander.png",
        "main_device": "tablet",
        "device_label_nl": "Tablet",
        "secondary_devices": [],
        "visual_evidence": [
          "Eén dun zwart apparaat in liggende stand, met achtercamera in de hoek, vastgehouden met twee handen. Geen toetsenbordbasis of scharnier zichtbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het originele beeld is 800 × 800, met een korter gekadreerd bovenlichaam dan veel andere portretten.",
          "De tablet is volledig herkenbaar.",
          "Een klein geel restje is boven het hoofd zichtbaar; plaatselijk lichte/gekleurde contourranden."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/willem-alexander.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/willem-alexander.png",
          "sha256": "743652e432d0a02392da6d6222e9f815e3c9ba292f15b7260273f5ab3fafa03f",
          "width": 800,
          "height": 800,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/willem-alexander.png"
        },
        "src": "../assets/bezoekers/willem-alexander.png"
      },
      "scenario": {
        "slug": "willem-alexander",
        "title": "Weergave op de tablet is onbedoeld vergroot",
        "target_device_type": "tablet",
        "ownership": "zakelijk",
        "opening": "Op mijn zakelijke tablet is alles ineens heel groot. Ik zie daardoor maar een klein deel van mijn werkdocument.",
        "facts": {
          "location": "Werkplek A1.09",
          "onset": "Na het aanpassen van een weergave-instelling",
          "error_message": "Geen foutmelding",
          "impact": "één gebruiker",
          "urgency": "laag",
          "workaround": "Het document kan voorlopig op de vaste werkplek worden gelezen."
        },
        "intake_questions": [
          "Is alleen het document vergroot of ook de rest van het scherm?",
          "Welke weergave past normaal bij jou?",
          "Is er een vergrotingsfunctie ingeschakeld?",
          "Wil je dat we die instelling samen terugzetten?"
        ],
        "diagnosis_fictional": "In deze casus staat onbedoeld schermvergroting aan; het is geen defect aan de tablet. De gewenste leesbaarheid blijft leidend.",
        "checks": [
          {
            "action": "Vraag waar de vergroting zichtbaar is en wat voor de bezoeker prettig leesbaar is.",
            "result": "Ook de bediening buiten het document is vergroot; de bezoeker wil de eerdere stand terug."
          },
          {
            "action": "Controleer met toestemming de bestaande vergrotingsinstelling.",
            "result": "De vergrotingsfunctie staat aan."
          },
          {
            "action": "Laat de bezoeker de instelling volgens de standaardprocedure aanpassen.",
            "result": "De normale schermindeling komt terug, met leesbare tekst naar wens."
          },
          {
            "action": "Test navigeren en lezen in het werkdocument.",
            "result": "De bezoeker kan het hele documentgebied weer gebruiken en bevestigt het resultaat."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke apparatuur en goedgekeurde zakelijke software vallen binnen de huidige ICTMCC-SLA."
        },
        "escalation": {
          "recipient": null,
          "when": "In deze uitgewerkte route is geen escalatie nodig. Bij een zakelijke storing die na standaardcontroles blijft bestaan: overleggen of escaleren volgens de SLA, uiterlijk na 15 minuten actief onderzoek.",
          "required_in_authored_path": false,
          "fallback_recipient": null
        },
        "ticket": {
          "kind": "Vraag",
          "category": "Software",
          "subcategory": "Tablet / weergave en toegankelijkheid",
          "priority": "P4",
          "completion_status": "Opgelost",
          "completion_note": "Oplossing en testresultaat vastleggen; pas opgelost markeren nadat de melder het herstel bevestigt."
        },
        "asset_handling": "Controleer een bestaand inventarisrecord en het etiket van het zakelijke apparaat. Merk, model, serienummer en inventarisnummer niet uit de afbeelding bedenken. Zonder bevestigd record het apparaat beschrijven en ontbrekende registratie vastleggen.",
        "closing_reply": "De tablet stond onbedoeld op schermvergroting. We hebben de weergave samen zo ingesteld dat je prettig kunt lezen en navigeren.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "tablet",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-39"
      }
    },
    {
      "id": "BALIE-40",
      "slug": "xavi-simons",
      "label": "Xavi Simons",
      "image": {
        "slug": "xavi-simons",
        "filename": "xavi-simons.png",
        "main_device": "laptop",
        "device_label_nl": "Open laptop met Dell-logo",
        "secondary_devices": [
          "Hoofdtelefoon rond de nek",
          "Rechthoekig schermhorloge"
        ],
        "visual_evidence": [
          "Schermdeksel met rond Dell-logo en een afzonderlijke onderkant met toetsenbord. Exact model niet afleesbaar."
        ],
        "confidence": "hoog",
        "quality_notes": [
          "Het hoofdapparaat is herkenbaar en valt voldoende binnen het beeldkader.",
          "Controle op contactblad; geen oordeel over ieder afzonderlijk randpixel."
        ],
        "needs_clarification": false,
        "review_status": "device_confirmed",
        "label_source": "Bestandsnaam uit de door de gebruiker aangewezen GitHub-map.",
        "source": {
          "path": "assets/bezoekers/xavi-simons.png",
          "source_url": "https://raw.githubusercontent.com/teraasupportlab/ICTMCC/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/xavi-simons.png",
          "sha256": "ae586b92bc92944e8e2dfc3a3c02dc23694df3f3654a54fddf79e07e1ce77f17",
          "width": 1208,
          "height": 1302,
          "has_transparent_pixels": true,
          "github_url": "https://github.com/teraasupportlab/ICTMCC/blob/f13affa9d9684f0a5ff8cedc92e2e0417650b2d1/assets/bezoekers/xavi-simons.png"
        },
        "src": "../assets/bezoekers/xavi-simons.png"
      },
      "scenario": {
        "slug": "xavi-simons",
        "title": "Zakelijke VPN-verbinding wordt niet opgebouwd",
        "target_device_type": "laptop",
        "ownership": "zakelijk",
        "opening": "Thuis werkt internet op mijn zakelijke laptop, maar ik kan via de zakelijke VPN niet bij mijn werkbestanden.",
        "facts": {
          "location": "Thuiswerkplek; intake aan de servicebalie",
          "onset": "Sinds vanochtend",
          "error_message": "Zakelijke VPN-verbinding kan niet worden opgebouwd",
          "impact": "één gebruiker",
          "urgency": "normaal",
          "workaround": "De bestanden zijn op een vaste zakelijke werkplek bereikbaar."
        },
        "intake_questions": [
          "Wat is de exacte VPN-melding en wanneer verschijnt die?",
          "Werkt de gewone internetverbinding?",
          "Gebruik je de goedgekeurde VPN-client en het bestaande profiel?",
          "Is er een algemene storing en kan je werk tijdelijk op locatie doorgaan?"
        ],
        "diagnosis_fictional": "De oorzaak is in deze fictieve casus nog onbekend. Aan de balie wordt de thuissituatie niet nagebootst. De eerder gemelde thuisresultaten worden onderscheiden van de lokale profielcontrole; verdere analyse van de VPN-route vereist AAdrie.",
        "checks": [
          {
            "action": "Vraag welke controles de bezoeker thuis heeft uitgevoerd en controleer bekende VPN-storingen. Registreer de thuisresultaten als door de bezoeker gemeld.",
            "result": "De bezoeker meldt dat gewoon internet thuis werkte en één nieuwe VPN-poging dezelfde fout gaf. Er is geen algemene VPN-storing geregistreerd."
          },
          {
            "action": "Controleer aan de balie de goedgekeurde client en het bestaande profiel. Laat de bezoeker de eerder genoteerde foutmelding en het tijdstip tonen, zonder wachtwoord of MFA-code.",
            "result": "De juiste client en het juiste profiel zijn aanwezig; de eerdere melding en het tijdstip zijn vastgelegd."
          },
          {
            "action": "Bepaal of de eerste lijn de thuisfout in dezelfde netwerkomstandigheden veilig kan testen. Pas geen certificaten, firewallregels of beheerinstellingen aan.",
            "result": "De thuissituatie is hier niet beschikbaar. De eerste lijn claimt geen herhaling of herstel; een diagnose vereist nader onderzoek."
          },
          {
            "action": "Registreer afzonderlijk gemelde thuisresultaten en waargenomen baliecontroles. Draag over en controleer dat AAdrie de melding heeft overgenomen.",
            "result": "AAdrie bevestigt overname. De eerste lijn bewaakt voortgang en terugkoppeling; de bezoeker gebruikt voorlopig de werkplek op locatie."
          }
        ],
        "sla": {
          "disposition": "in_scope",
          "reason": "Zakelijke apparatuur en goedgekeurde zakelijke software vallen binnen de huidige ICTMCC-SLA."
        },
        "escalation": {
          "recipient": "AAdrie",
          "when": "De genoemde standaardcontroles herstellen het probleem niet. Draag over met resultaten en bewaak de voortgang; uiterlijk na 15 minuten actief onderzoek, eerder bij ontbrekende rechten of kennis.",
          "required_in_authored_path": true
        },
        "ticket": {
          "kind": "Storing",
          "category": "Netwerk",
          "subcategory": "Laptop / VPN",
          "priority": "P3",
          "completion_status": "In behandeling",
          "completion_note": "Met foutmelding en controle-uitkomsten naar AAdrie; tijdelijk alternatief vastgelegd. Nog niet opgelost of afgesloten."
        },
        "asset_handling": "Controleer een bestaand inventarisrecord en het etiket van het zakelijke apparaat. Merk, model, serienummer en inventarisnummer niet uit de afbeelding bedenken. Zonder bevestigd record het apparaat beschrijven en ontbrekende registratie vastleggen.",
        "closing_reply": "Je hebt gemeld dat internet thuis werkte, maar de VPN niet. Aan de balie hebben we het juiste profiel bevestigd; de thuisfout hebben we hier niet nagebootst. AAdrie heeft de melding overgenomen. Ik volg de melding en houd je op de hoogte.",
        "security_incident_suspected": false,
        "scenario_is_fictional": true,
        "required_shared_steps": [
          "Vraag naam, afdeling, contactmogelijkheid, locatie, toesteltype en eigendom uit.",
          "Controleer bestaande meldingen vóór nieuwe registratie; koppel vervolgcontact aan het bestaande ticket waar passend.",
          "Bepaal impact en urgentie, controleer scope en registreer de uitgevoerde handelingen en resultaten."
        ],
        "scopeScenario": false,
        "asset": {
          "mode": "inventory_lookup",
          "device_type": "laptop",
          "verified_inventory_record": null,
          "brand": null,
          "model": null,
          "serial": null,
          "code": null,
          "note": "Geen inventarisgegevens uit de foto afgeleid. Toekomstige synthetische inventarisgegevens expliciet als oefengegevens labelen en afstemmen op het hoofdapparaat."
        },
        "id": "BALIE-40"
      }
    }
  ]
};
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.MCCVisitorCases = data;
})(typeof globalThis !== 'undefined' ? globalThis : this);
