import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  it: {
    translation: {
      // Navigation
      pricing: "Prezzi",
      gallery: "Galleria",
      reviews: "Recensioni",
      activities: "Attività",
      contact: "Contatti",
      showMore: "Mostra Di Più",
      
      // Hero Section
      heroTitle: "Vivi la Bellezza della Natura a Camping Fossa Lupara",
      heroDescription: "Fuggi dalla routine quotidiana e immergiti nella tranquillità del nostro campeggio forestale incontaminato. Dalle accoglienti cabine ai siti panoramici per tende, offriamo l'esperienza outdoor perfetta.",
      bookYourStay: "Prenota il Tuo Soggiorno",
      exploreGallery: "Esplora la Galleria",
      
      // Pricing Section
      accommodationOptions: "Opzioni di Alloggio",
      accommodationDescription: "Scegli tra la nostra gamma di opzioni di campeggio e cabine per soddisfare le tue esigenze e il tuo budget. Tutte le opzioni includono l'accesso ai nostri servizi e ai bellissimi dintorni.",
      perNight: "/ notte",
      bookNow: "Prenota Ora",
      
      // Gallery Section
      experienceOurCampsite: "Vivi il Nostro Campeggio",
      galleryDescription: "Esplora la bellezza naturale e le strutture di Camping Fossa Lupara attraverso la nostra galleria. Clicca sulle immagini per visualizzarle a dimensione intera.",
      
      // Reviews Section
      guestReviews: "Recensioni degli Ospiti",
      reviewsDescription: "Scopri cosa dicono i nostri ospiti del loro soggiorno a Camping Fossa Lupara Campsite. Apprezziamo il tuo feedback e ci sforziamo continuamente di migliorare i nostri servizi.",
      writeAReview: "Scrivi una Recensione",
      shareYourExperience: "Condividi la Tua Esperienza",
      yourName: "Il Tuo Nome",
      rating: "Valutazione",
      yourComment: "Il Tuo Commento",
      submitReview: "Invia Recensione",
      
      // Contact Section
      contactUs: "Contattaci",
      contactDescription: "Hai domande o sei pronto a prenotare il tuo soggiorno? Contatta il nostro team e ti risponderemo il prima possibile.",
      sendUsAMessage: "Inviaci un Messaggio",
      yourNameRequired: "Il Tuo Nome *",
      emailAddress: "Indirizzo Email *",
      phoneNumber: "Numero di Telefono (opzionale)",
      requestType: "Tipo di Richiesta *",
      requestQuote: "Richiedi un Preventivo",
      generalInformation: "Informazioni Generali",
      accommodationOption: "Opzione di Alloggio",
      selectOption: "Seleziona un'opzione",
      arrivalDate: "Data di Arrivo",
      departureDate: "Data di Partenza",
      adults: "Adulti (12+)",
      childrenUnder3: "Sotto i 3 anni",
      childrenUnder12: "Età 3-12",
      pets: "Animali Domestici",
      estimatedPrice: "Prezzo Stimato",
      total: "Totale per",
      nights: "notti",
      yourMessage: "Il Tuo Messaggio *",
      messagePlaceholder: "Includi eventuali requisiti speciali o domande che potresti avere...",
      sendMessage: "Invia Messaggio",
      
      // Contact Information
      contactInformation: "Informazioni di Contatto",
      emailUs: "Inviaci un'Email",
      callUs: "Chiamaci",
      officeHours: "Orari di Ufficio",
      mondayFriday: "Lunedì - Venerdì: 9:00 - 17:00",
      saturday: "Sabato: 10:00 - 16:00",
      sunday: "Domenica: Chiuso",
      checkInOut: "Check-in/Check-out",
      checkIn: "Check-in: 14:30PM - 22:00PM",
      checkOut: "Check-out: 11:00",
      checkInNote: "Check-in anticipato e check-out tardivo disponibili su richiesta",
      
      // Footer
      quickLinks: "Link Rapidi",
      activitiesAttractions: "Attività e Attrazioni",
      hikingTrails: "Sentieri Escursionistici",
      localAttractions: "Attrazioni Locali",
      touristEvents: "Eventi Turistici",
      seasonalActivities: "Attività Stagionali",
      followUs: "Seguici",
      newsletter: "Newsletter",
      yourEmail: "La tua email",
      subscribe: "Iscriviti",
      allRightsReserved: "Tutti i diritti riservati",
      adminLogin: "Login Admin",
      termsConditions: "Termini e Condizioni",
      
      // Success Messages
      messageSentSuccess: "Messaggio Inviato con Successo!",
      thankYouMessage: "Grazie per averci contattato. Ti risponderemo il prima possibile.",
      reviewSubmittedSuccess: "Recensione Inviata!",
      reviewModerationMessage: "Grazie per la tua recensione! Sarà pubblicata dopo la moderazione.",
      
      // Error Messages
      errorSendingMessage: "Si è verificato un errore nell'invio del messaggio. Riprova.",
      errorSubmittingReview: "Si è verificato un errore nell'invio della recensione. Riprova.",
      
      // Detailed Pricing
      detailedPricingInfo: "Informazioni Dettagliate sui Prezzi",
      perPersonRates: "Tariffe per Persona",
      ageGroup: "Fascia d'Età",
      price: "Prezzo",
      childrenUnder3Free: "Bambini sotto i 3 anni",
      free: "Gratuito",
      children3to12: "Bambini (3-12)",
      adults12Plus: "Adulti (12+)",
      petsPrice: "Animali Domestici",
      additionalServices: "Servizi Aggiuntivi",
      valetParking: "Parcheggio con Servizio",
      enjoyValet: "Goditi un parcheggio senza problemi con il nostro servizio di parcheggio premium a soli $ 15 al giorno",
      learnMore: "Saperne di più",
      firewoodBundle: "Fascina di Legna",
      equipmentRental: "Noleggio Attrezzature da Campeggio",
      guidedTours: "Tour Guidati",
      gotIt: "Capito",
      guestReview: "Recensione degli ospiti",
      guestInfo: "Scopri cosa dicono i nostri ospiti del loro soggiorno al Campeggio Fossa Lupara. Apprezziamo il tuo feedback e ci impegniamo costantemente per migliorare i nostri servizi.",

      // Local Attraction
      attractionsDescription: "Scopri le incredibili attrazioni e attività vicino al Fossa Lupara Campsite. Da meraviglie naturali a siti culturali, c'è qualcosa per tutti da esplorare.",
      featuresLabel: "Caratteristiche:",
      hoursLabel: "Orari:",
      admissionLabel: "Ingresso:",
      getDirections: "Indicazioni",
      attractionsMap: "Mappa delle Attrazioni",
      attractionsMapDescription: "Scarica la nostra mappa completa delle attrazioni o visita la reception per consigli personalizzati.",
      downloadMap: "Scarica Mappa (PDF)",
      requestItinerary: "Richiedi Itinerario Personalizzato",
      // Categorías (para colores y etiquetas)
      categories: {
        naturalWonder: "Meraviglia Naturale",
        culturalSite: "Sito Culturale",
        scenicViewpoint: "Punto Panoramico",
        recreation: "Ricreazione",
        naturalArea: "Area Naturale",
        waterRecreation: "Ricreazione Acquatica"
      },
       // Atracciones (puedes agregar más o usar claves dinámicas)
      attractions: {
        1: {
          name: "Cascate di Cristallo",
          category: "Meraviglia Naturale",
          distance: "3,2 miglia",
          duration: "30 min in auto",
          rating: 4.8,
          description: "Una cascata mozzafiato di 80 piedi che si getta in una piscina cristallina. Perfetta per fotografia e apprezzamento della natura.",
          features: ["Nuoto consentito", "Area picnic", "Spot fotografici", "Sentiero ad accesso facile"],
          hours: "Dall'alba al tramonto",
          admission: "Gratuito"
        },
        2: {
          name: "Villaggio Storico Pine Ridge",
          category: "Sito Culturale",
          distance: "8,5 miglia",
          duration: "15 min in auto",
          rating: 4.6,
          description: "Fai un salto indietro nel tempo in questo villaggio di boscaioli degli anni 1800 conservato con edifici autentici, dimostrazioni e visite guidate.",
          features: ["Visite guidate", "Negozio di souvenir", "Mostre storiche", "Dimostrazioni di fabbro"],
          hours: "9:00 - 17:00",
          admission: "$12 adulti, $8 bambini"
        },
        3: {
          name: "Osservatorio Sunset Point",
          category: "Punto Panoramico",
          distance: "5,7 miglia",
          duration: "12 min in auto",
          rating: 4.9,
          description: "Il punto più alto accessibile della regione con viste panoramiche e ottime opportunità di osservazione delle stelle.",
          features: ["Vista a 360°", "Accesso al telescopio", "Osservazione del tramonto", "Eventi di astronomia"],
          hours: "24/7 (Telescopio: 20:00 - 23:00)",
          admission: "Gratuito (Telescopio: $5)"
        },
        4: {
          name: "Centro Sport Avventura",
          category: "Ricreazione",
          distance: "12,3 miglia",
          duration: "20 min in auto",
          rating: 4.7,
          description: "Centro avventura completo che offre zip-line, arrampicata su roccia, noleggio kayak e attività guidate all'aperto.",
          features: ["Tour zip-line", "Arrampicata su roccia", "Noleggio kayak", "Avventure guidate"],
          hours: "8:00 - 18:00",
          admission: "Variabile in base all'attività"
        },
        5: {
          name: "Prati di Fiori Selvatici",
          category: "Area Naturale",
          distance: "4,1 miglia",
          duration: "8 min in auto",
          rating: 4.5,
          description: "Prati ampi pieni di fiori selvatici stagionali, perfetti per passeggiate nella natura e fotografia botanica.",
          features: ["Fioriture stagionali", "Sentieri naturalistici", "Bird watching", "Workshop fotografici"],
          hours: "Dall'alba al tramonto",
          admission: "Gratuito"
        },
        6: {
          name: "Marina Lago Montano",
          category: "Ricreazione Acquatica",
          distance: "6,8 miglia",
          duration: "15 min in auto",
          rating: 4.4,
          description: "Marina completa che offre noleggio barche, guide di pesca e ristorazione sul lago con viste mozzafiato sulle montagne.",
          features: ["Noleggio barche", "Guide di pesca", "Ristorante sul lago", "Area nuoto"],
          hours: "6:00 - 20:00",
          admission: "Gratuito (noleggi extra)"
        }
      },

      // About Us Section
    aboutUs: {
      title: "Chi Siamo",
      ourStory: "La Nostra Storia",
      description: "Fossa Lupara Campsite è nato dal sogno di creare un rifugio naturale dove le famiglie e gli avventurieri possano riconnettersi con la natura. Fondato nel 1985, il nostro campeggio è stato gestito con passione per oltre 35 anni, offrendo un'esperienza autentica nel cuore della foresta. Crediamo che ogni ospite meriti momenti indimenticabili circondato dalla bellezza naturale e dalla tranquillità che solo la natura può offrire.",
      location: {
        title: "La Nostra Posizione",
        address: "Situato nel cuore delle montagne, a soli 45 minuti dalla città",
        directions: "Facilmente raggiungibile tramite l'autostrada A1, uscita Forest Valley"
      },
      philosophy: {
        title: "La Nostra Filosofia",
        description: "Rispettiamo e proteggiamo l'ambiente naturale che ci circonda, promuovendo un turismo sostenibile e responsabile. La nostra missione è offrire un'esperienza autentica che nutra l'anima e crei ricordi duraturi."
      },
      services: {
        title: "I Nostri Servizi",
        wifi: "Wi-Fi Gratuito",
        parking: "Parcheggio",
        restaurant: "Ristorante",
        activities: "Attività"
      },
      callToAction: {
        title: "Vieni e Scopri la Magia della Natura!",
        subtitle: "Ti aspettiamo per vivere insieme un'esperienza indimenticabile",
        button: "Prenota Ora"
      },
      highlights: {
        nature: {
          title: "Natura Incontaminata",
          description: "Circondati da boschi secolari e paesaggi mozzafiato"
        },
        family: {
          title: "Per Tutta la Famiglia",
          description: "Attività e servizi pensati per grandi e piccini"
        },
        experience: {
          title: "Esperienza Autentica",
          description: "Vivi la vera essenza del campeggio immerso nella natura"
        }
      }
    },
      // eventos de turista

      touristEventsTitle: "Eventi e Festival Turistici",
      touristEventsDescription: "Unisciti a noi per eventi e festival emozionanti durante tutto l'anno. Da celebrazioni della natura a festival culturali, c'è sempre qualcosa vicino al Campeggio Fossa Lupara.",
      eventHighlightsLabel: "Punti Salienti dell'Evento:",
      registerNow: "Registrati Ora",
      moreDetails: "Maggiori Dettagli",
      eventCalendarTitle: "Calendario Eventi",
      interactiveCalendarComingSoon: "Calendario interattivo in arrivo",
      stayUpdatedEvents: "Rimani aggiornato su tutti gli eventi e festival in arrivo. Iscriviti alla nostra newsletter per le notifiche sugli eventi.",
      subscribeNewsletter: "Iscriviti alla Newsletter",
      downloadEventCalendar: "Scarica il Calendario Eventi",
      categoriess: {
        natureFestival: "Festival della Natura",
        musicFestival: "Festival Musicale",
        astronomyEvent: "Evento di Astronomia",
        culturalEvent: "Evento Culturale",
        sportsEvent: "Evento Sportivo",
        seasonalFestival: "Festival Stagionale"
      },

      events: {
        1: {
          name: "Festival Annuale dei Fiori Selvatici",
          date: "15-17 Maggio 2025",
          time: "9:00 - 18:00",
          location: "Prati di Fiori Selvatici",
          category: "Festival della Natura",
          description: "Celebra la stagione della fioritura con passeggiate guidate, workshop botanici, concorsi fotografici e mercati di artigiani locali.",
          price: "Ingresso gratuito",
          capacity: "Illimitato",
          highlights: ["Passeggiate naturalistiche guidate", "Workshop fotografici", "Mercato di artigiani locali", "Attività per bambini"]
        },
        2: {
          name: "Festival di Musica e Arti di Montagna",
          date: "20-22 Giugno 2025",
          time: "14:00 - 23:00",
          location: "Anfiteatro Pine Ridge",
          category: "Festival Musicale",
          description: "Tre giorni di musica dal vivo con artisti locali e regionali, venditori di artigianato, food truck e intrattenimento per famiglie.",
          price: "$25/giorno, $60/pass weekend",
          capacity: "2.000 partecipanti",
          highlights: ["Performance musicali dal vivo", "Venditori di artigianato", "Food truck", "Zona bambini"]
        },
        3: {
          name: "Notte di Osservazione delle Stelle",
          date: "Ogni Sabato",
          time: "20:00 - 24:00",
          location: "Osservatorio Sunset Point",
          category: "Evento di Astronomia",
          description: "Sessioni settimanali di osservazione delle stelle con telescopi professionali, conferenze di astronomia e guide all'identificazione delle costellazioni.",
          price: "$10/persona, $25/famiglia",
          capacity: "50 persone per sessione",
          highlights: ["Telescopi professionali", "Conferenze di astronomia", "Guide alle costellazioni", "Servizio cioccolata calda"]
        },
        4: {
          name: "Giorni del Patrimonio",
          date: "4-6 Luglio 2025",
          time: "10:00 - 20:00",
          location: "Villaggio Storico Pine Ridge",
          category: "Evento Culturale",
          description: "Vivi la storia locale con dimostrazioni d'epoca, artigianato tradizionale, rievocazioni storiche e cucina autentica.",
          price: "$15/adulto, $8/bambino",
          capacity: "500 partecipanti al giorno",
          highlights: ["Rievocazioni storiche", "Artigianato tradizionale", "Dimostrazioni d'epoca", "Cucina autentica"]
        },
        5: {
          name: "Sfida Gara d'Avventura",
          date: "10 Agosto 2025",
          time: "7:00 - 16:00",
          location: "Vari sentieri",
          category: "Evento Sportivo",
          description: "Gara multi-sport con escursioni, kayak e orienteering per squadre e individui.",
          price: "$45/individuale, $120/squadra",
          capacity: "200 partecipanti",
          highlights: ["Sfide multi-sport", "Competizioni a squadre", "Categorie individuali", "Cerimonia di premiazione"]
        },
         6: {
          name: "Festival della Luna del Raccolto",
          date: "21-22 Settembre 2025",
          time: "17:00 - 23:00",
          location: "Area Principale Fossa Lupara",
          category: "Festival Stagionale",
          description: "Celebra la stagione autunnale con attività a tema raccolto, intaglio di zucche, giri in carrozza e cibi tradizionali.",
          price: "$12/persona",
          capacity: "800 partecipanti",
          highlights: ["Intaglio di zucche", "Giri in carrozza", "Cibi autunnali", "Intrattenimento dal vivo"]
        }
      },

      // ParkingInfoPage
      backToHome: "Torna alla Home",
      valetParkingServices: "Servizi di Valet Parking",
      valetDescription: "Goditi un parcheggio senza stress con il nostro servizio valet premium. Lascia che ci prendiamo cura del tuo veicolo mentre ti godi il soggiorno al Fossa Lupara Campsite.",
      standardValetService: "Servizio Valet Standard",
      overnightValet: "Valet Notturno (24+ ore)",
      weeklyRate: "Tariffa Settimanale (7+ giorni)",
      carWashAddon: "Servizio Lavaggio Auto Aggiuntivo",
      serviceHours: "Orari di Servizio",
      saturdaySunday: "Sabato - Domenica",
      emergencyRetrieval: "Recupero d'Emergenza",
      emergencyNote: "Nota: Il recupero d'emergenza dopo l'orario comporta una tariffa di $20",
      whatsIncluded: "Cosa è Incluso",
      secureStorage: "Deposito Sicuro",
      secureStorageDesc: "Il tuo veicolo è custodito nella nostra area parcheggio monitorata e sicura",
      primeLocation: "Posizione Strategica",
      primeLocationDesc: "Ritiro e consegna comodi all'ingresso principale",
      professionalService: "Servizio Professionale",
      professionalServiceDesc: "Addetti valet formati e assicurati si occupano del tuo veicolo",
      howItWorks: "Come Funziona",
      arrival: "Arrivo",
      arrivalDesc: "Arriva alla nostra stazione valet all'ingresso principale e consegna le chiavi",
      enjoyYourStay: "Goditi il Tuo Soggiorno",
      enjoyYourStayDesc: "Rilassati e goditi la tua esperienza di campeggio mentre ci occupiamo del tuo veicolo",
      departure: "Partenza",
      departureDesc: "Richiedi il tuo veicolo e lo avremo pronto per te nell'area di ritiro",
      termsAndConditions: "Termini e Condizioni",
      term1: "Il servizio valet deve essere richiesto almeno 2 ore prima per garantire la disponibilità",
      term2: "Fossa Lupara Campsite non è responsabile per oggetti lasciati nei veicoli",
      term3: "I veicoli devono essere in condizioni di funzionamento e legalmente registrati",
      term4: "Dimensione massima del veicolo: veicoli passeggeri standard e piccoli camper (sotto i 25 piedi)",
      term5: "Il pagamento è dovuto al momento del servizio",
      term6: "La cancellazione deve essere effettuata almeno 4 ore prima per evitare addebiti",
      bookValetService: "Prenota il Servizio Valet",

      // hiking trail
      hikingDescription: "Esplora la bellezza naturale intorno al Fossa Lupara Campsite attraverso la nostra rete di sentieri ben mantenuti. Da passeggiate facili per famiglie a impegnative scalate in vetta, c'è qualcosa per ogni avventuriero.",
      trailSafetyGuidelines: "Sicurezza e Linee Guida per i Sentieri",
      trailSafetyList1: [
        "Informa sempre qualcuno dei tuoi piani di escursione",
        "Porta con te molta acqua e snack",
        "Indossa calzature da trekking appropriate",
        "Controlla le condizioni meteo prima di partire"
      ],
      trailSafetyList2: [
        "Rimani sui sentieri segnalati",
        "Rispetta la fauna selvatica - osserva da lontano",
        "Porta via tutta la spazzatura",
        "Contatto d'emergenza: (555) 123-4567"
      ],
      difficultyEasy: "Facile",
      difficultyModerate: "Moderato",
      difficultyDifficult: "Difficile",
      photoOpportunities: "Opportunità fotografiche",
      trailHighlights: "Punti Salienti del Sentiero:",
      trailMapInfo: "Mappa e Informazioni sul Sentiero",
      trailMapDescription: "Scarica la nostra mappa dettagliata del sentiero o ritira una copia cartacea al centro visitatori.",
      downloadTrailMap: "Scarica Mappa Sentieri (PDF)",
      trails: {
        1: {
          name: "Sentiero Sunset Ridge",
          difficulty: "Facile",
          distance: "2,3 miglia",
          duration: "1-2 ore",
          elevation: "200 ft",
          description: "Un sentiero dolce perfetto per famiglie, con viste mozzafiato del tramonto dalla cresta.",
          highlights: ["Punti panoramici", "Avvistamento fauna", "Spot fotografici"]
        },
        2: {
          name: "Sentiero Forest Loop",
          difficulty: "Moderato",
          distance: "4,7 miglia",
          duration: "2-3 ore",
          elevation: "450 ft",
          description: "Attraversa una fitta foresta con opportunità di vedere fauna locale e piante native.",
          highlights: ["Foresta vetusta", "Attraversamenti di ruscelli", "Bird watching"]
        },
        3: {
          name: "Sfida alla Vetta",
          difficulty: "Difficile",
          distance: "6,8 miglia",
          duration: "4-5 ore",
          elevation: "1.200 ft",
          description: "Una scalata impegnativa alla vetta più alta della zona con viste panoramiche.",
          highlights: ["Vetta montana", "Vista a 360°", "Formazioni rocciose"]
        },
        4: {
          name: "Sentiero Lago",
          difficulty: "Facile",
          distance: "1,8 miglia",
          duration: "45 min - 1 ora",
          elevation: "50 ft",
          description: "Una passeggiata tranquilla lungo la riva del lago, perfetta per passeggiate mattutine o serali.",
          highlights: ["Vista lago", "Punti pesca", "Aree picnic"]
        }
      }

    }
  },
  en: {
    translation: {
      // Navigation
      pricing: "Pricing",
      gallery: "Gallery",
      reviews: "Reviews",
      activities: "Activities",
      contact: "Contact",
      showMore: "Show More",
      
      // Hero Section
      heroTitle: "Experience Nature's Beauty at Camping Fossa Lupara",
      heroDescription: "Escape the everyday and immerse yourself in the tranquility of our pristine forest campground. From cozy cabins to scenic tent sites, we offer the perfect outdoor experience.",
      bookYourStay: "Book Your Stay",
      exploreGallery: "Explore Gallery",
      
      // Pricing Section
      accommodationOptions: "Accommodation Options",
      accommodationDescription: "Choose from our range of camping and cabin options to suit your needs and budget. All options include access to our amenities and beautiful surroundings.",
      perNight: "/ night",
      bookNow: "Book Now",
      
      // Gallery Section
      experienceOurCampsite: "Experience Our Campsite",
      galleryDescription: "Explore the natural beauty and facilities of Camping Fossa Lupara through our gallery. Click on images to view them in full size.",
      
      // Reviews Section
      guestReviews: "Guest Reviews",
      reviewsDescription: "See what our guests have to say about their stay at Camping Fossa Lupara Campsite. We value your feedback and continuously strive to improve our services.",
      writeAReview: "Write a Review",
      shareYourExperience: "Share Your Experience",
      yourName: "Your Name",
      rating: "Rating",
      yourComment: "Your Comment",
      submitReview: "Submit Review",
      
      // Contact Section
      contactUs: "Contact Us",
      contactDescription: "Have questions or ready to book your stay? Reach out to our team and we'll get back to you as soon as possible.",
      sendUsAMessage: "Send Us a Message",
      yourNameRequired: "Your Name *",
      emailAddress: "Email Address *",
      phoneNumber: "Phone Number (optional)",
      requestType: "Request Type *",
      requestQuote: "Request a Quote",
      generalInformation: "General Information",
      accommodationOption: "Accommodation Option",
      selectOption: "Select an option",
      arrivalDate: "Arrival Date",
      departureDate: "Departure Date",
      adults: "Adults (12+)",
      childrenUnder3: "Under 3",
      childrenUnder12: "Ages 3-12",
      pets: "Pets",
      estimatedPrice: "Estimated Price",
      total: "Total for",
      nights: "nights",
      yourMessage: "Your Message *",
      messagePlaceholder: "Please include any special requirements or questions you may have...",
      sendMessage: "Send Message",
      
      // Contact Information
      contactInformation: "Contact Information",
      emailUs: "Email Us",
      callUs: "Call Us",
      officeHours: "Office Hours",
      mondayFriday: "Monday - Friday: 9AM - 5PM",
      saturday: "Saturday: 10AM - 4PM",
      sunday: "Sunday: Closed",
      checkInOut: "Check-in/Check-out",
      checkIn: "Check-in: 14:30PM - 22:00PM",
      checkOut: "Check-out: 11AM",
      checkInNote: "Early check-in and late check-out available upon request",
      
      // Footer
      quickLinks: "Quick Links",
      activitiesAttractions: "Activities & Attractions",
      hikingTrails: "Hiking Trails",
      localAttractions: "Local Attractions",
      touristEvents: "Tourist Events",
      seasonalActivities: "Seasonal Activities",
      followUs: "Follow Us",
      newsletter: "Newsletter",
      yourEmail: "Your email",
      subscribe: "Subscribe",
      allRightsReserved: "All rights reserved",
      adminLogin: "Admin Login",
      termsConditions: "Terms & Conditions",
      
      // Success Messages
      messageSentSuccess: "Message Sent Successfully!",
      thankYouMessage: "Thank you for contacting us. We'll get back to you as soon as possible.",
      reviewSubmittedSuccess: "Review Submitted!",
      reviewModerationMessage: "Thank you for your review! It will be published after moderation.",
      
      // Error Messages
      errorSendingMessage: "There was an error sending your message. Please try again.",
      errorSubmittingReview: "There was an error submitting your review. Please try again.",
      
      // Detailed Pricing
      detailedPricingInfo: "Detailed Pricing Information",
      perPersonRates: "Per Person Rates",
      ageGroup: "Age Group",
      price: "Price",
      childrenUnder3Free: "Children under 3",
      free: "Free",
      children3to12: "Children (3-12)",
      adults12Plus: "Adults (12+)",
      petsPrice: "Pets",
      additionalServices: "Additional Services",
      valetParking: "Valet Parking",
      enjoyValet: "Enjoy hassle-free parking with our premium valet service for just $15/day",
      firewoodBundle: "Firewood Bundle",
      equipmentRental: "Camping Equipment Rental",
      guidedTours: "Guided Tours",
      gotIt: "Got it",
      guestReview: "Guest review",
      guestInfo: "See what our guests have to say about their stay at Fossa Lupara Campsite. We value your feedback and continuously strive to improve our services."

    }
  },
  fr: {
    translation: {
      // Navigation
      pricing: "Tarifs",
      gallery: "Galerie",
      reviews: "Avis",
      activities: "Activités",
      contact: "Contact",
      showMore: "Afficher Plus",
      
      // Hero Section
      heroTitle: "Découvrez la Beauté de la Nature à Camping Fossa Lupara",
      heroDescription: "Échappez au quotidien et plongez-vous dans la tranquillité de notre camping forestier immaculé. Des cabanes confortables aux emplacements de tente pittoresques, nous offrons l'expérience de plein air parfaite.",
      bookYourStay: "Réservez Votre Séjour",
      exploreGallery: "Explorer la Galerie",
      
      // Pricing Section
      accommodationOptions: "Options d'Hébergement",
      accommodationDescription: "Choisissez parmi notre gamme d'options de camping et de cabanes pour répondre à vos besoins et à votre budget. Toutes les options incluent l'accès à nos commodités et à nos magnifiques environs.",
      perNight: "/ nuit",
      bookNow: "Réserver Maintenant",
      
      // Gallery Section
      experienceOurCampsite: "Découvrez Notre Camping",
      galleryDescription: "Explorez la beauté naturelle et les installations de Camping Fossa Lupara à travers notre galerie. Cliquez sur les images pour les voir en taille réelle.",
      
      // Reviews Section
      guestReviews: "Avis des Clients",
      reviewsDescription: "Découvrez ce que nos clients disent de leur séjour au Camping Fossa Lupara Campsite. Nous apprécions vos commentaires et nous nous efforçons continuellement d'améliorer nos services.",
      writeAReview: "Écrire un Avis",
      shareYourExperience: "Partagez Votre Expérience",
      yourName: "Votre Nom",
      rating: "Évaluation",
      yourComment: "Votre Commentaire",
      submitReview: "Soumettre l'Avis",
      
      // Contact Section
      contactUs: "Contactez-Nous",
      contactDescription: "Vous avez des questions ou êtes prêt à réserver votre séjour ? Contactez notre équipe et nous vous répondrons dès que possible.",
      sendUsAMessage: "Envoyez-Nous un Message",
      yourNameRequired: "Votre Nom *",
      emailAddress: "Adresse Email *",
      phoneNumber: "Numéro de Téléphone (optionnel)",
      requestType: "Type de Demande *",
      requestQuote: "Demander un Devis",
      generalInformation: "Informations Générales",
      accommodationOption: "Option d'Hébergement",
      selectOption: "Sélectionnez une option",
      arrivalDate: "Date d'Arrivée",
      departureDate: "Date de Départ",
      adults: "Adultes (12+)",
      childrenUnder3: "Moins de 3 ans",
      childrenUnder12: "Âges 3-12",
      pets: "Animaux de Compagnie",
      estimatedPrice: "Prix Estimé",
      total: "Total pour",
      nights: "nuits",
      yourMessage: "Votre Message *",
      messagePlaceholder: "Veuillez inclure toute exigence spéciale ou question que vous pourriez avoir...",
      sendMessage: "Envoyer le Message",
      
      // Contact Information
      contactInformation: "Informations de Contact",
      emailUs: "Envoyez-nous un Email",
      callUs: "Appelez-Nous",
      officeHours: "Heures de Bureau",
      mondayFriday: "Lundi - Vendredi: 9h - 17h",
      saturday: "Samedi: 10h - 16h",
      sunday: "Dimanche: Fermé",
      checkInOut: "Arrivée/Départ",
      checkIn: "Arrivée: 15h - 20h",
      checkOut: "Départ: 11h",
      checkInNote: "Arrivée anticipée et départ tardif disponibles sur demande",
      
      // Footer
      quickLinks: "Liens Rapides",
      activitiesAttractions: "Activités et Attractions",
      hikingTrails: "Sentiers de Randonnée",
      localAttractions: "Attractions Locales",
      touristEvents: "Événements Touristiques",
      seasonalActivities: "Activités Saisonnières",
      followUs: "Suivez-Nous",
      newsletter: "Newsletter",
      yourEmail: "Votre email",
      subscribe: "S'abonner",
      allRightsReserved: "Tous droits réservés",
      adminLogin: "Connexion Admin",
      termsConditions: "Termes et Conditions",
      
      // Success Messages
      messageSentSuccess: "Message Envoyé avec Succès!",
      thankYouMessage: "Merci de nous avoir contactés. Nous vous répondrons dès que possible.",
      reviewSubmittedSuccess: "Avis Soumis!",
      reviewModerationMessage: "Merci pour votre avis! Il sera publié après modération.",
      
      // Error Messages
      errorSendingMessage: "Une erreur s'est produite lors de l'envoi de votre message. Veuillez réessayer.",
      errorSubmittingReview: "Une erreur s'est produite lors de la soumission de votre avis. Veuillez réessayer.",
      
      // Detailed Pricing
      detailedPricingInfo: "Informations Détaillées sur les Tarifs",
      perPersonRates: "Tarifs par Personne",
      ageGroup: "Groupe d'Âge",
      price: "Prix",
      childrenUnder3Free: "Enfants de moins de 3 ans",
      free: "Gratuit",
      children3to12: "Enfants (3-12)",
      adults12Plus: "Adultes (12+)",
      petsPrice: "Animaux de Compagnie",
      additionalServices: "Services Supplémentaires",
      valetParking: "Service de Voiturier",
      enjoyValet: "Profitez d'un stationnement sans tracas avec notre service de voiturier premium pour seulement 15 $/jour",
      learnMore: "Apprendre encore plus",
      firewoodBundle: "Fagot de Bois",
      equipmentRental: "Location d'Équipement de Camping",
      guidedTours: "Visites Guidées",
      gotIt: "Compris",
      guestReview: "Avis d'un invité",
      guestInfo: "Découvrez les témoignages de nos clients sur leur séjour au camping Fossa Lupara. Vos commentaires sont importants pour nous et nous nous efforçons constamment d'améliorer nos services.",
    }
  },
  de: {
    translation: {
      // Navigation
      pricing: "Preise",
      gallery: "Galerie",
      reviews: "Bewertungen",
      activities: "Aktivitäten",
      contact: "Kontakt",
      showMore: "Mehr Anzeigen",
      
      // Hero Section
      heroTitle: "Erleben Sie die Schönheit der Natur im Camping Fossa Lupara",
      heroDescription: "Entfliehen Sie dem Alltag und tauchen Sie ein in die Ruhe unseres unberührten Waldcampingplatzes. Von gemütlichen Hütten bis hin zu malerischen Zeltplätzen bieten wir das perfekte Outdoor-Erlebnis.",
      bookYourStay: "Buchen Sie Ihren Aufenthalt",
      exploreGallery: "Galerie Erkunden",
      
      // Pricing Section
      accommodationOptions: "Unterkunftsmöglichkeiten",
      accommodationDescription: "Wählen Sie aus unserem Angebot an Camping- und Hüttenoptionen, die Ihren Bedürfnissen und Ihrem Budget entsprechen. Alle Optionen beinhalten den Zugang zu unseren Annehmlichkeiten und der schönen Umgebung.",
      perNight: "/ Nacht",
      bookNow: "Jetzt Buchen",
      
      // Gallery Section
      experienceOurCampsite: "Erleben Sie Unseren Campingplatz",
      galleryDescription: "Erkunden Sie die natürliche Schönheit und die Einrichtungen von Camping Fossa Lupara durch unsere Galerie. Klicken Sie auf die Bilder, um sie in voller Größe zu betrachten.",
      
      // Reviews Section
      guestReviews: "Gästebewertungen",
      reviewsDescription: "Sehen Sie, was unsere Gäste über ihren Aufenthalt im Camping Fossa Lupara Campsite sagen. Wir schätzen Ihr Feedback und bemühen uns kontinuierlich, unsere Dienstleistungen zu verbessern.",
      writeAReview: "Eine Bewertung Schreiben",
      shareYourExperience: "Teilen Sie Ihre Erfahrung",
      yourName: "Ihr Name",
      rating: "Bewertung",
      yourComment: "Ihr Kommentar",
      submitReview: "Bewertung Abschicken",
      
      // Contact Section
      contactUs: "Kontaktieren Sie Uns",
      contactDescription: "Haben Sie Fragen oder sind bereit, Ihren Aufenthalt zu buchen? Wenden Sie sich an unser Team und wir melden uns so schnell wie möglich bei Ihnen.",
      sendUsAMessage: "Senden Sie Uns eine Nachricht",
      yourNameRequired: "Ihr Name *",
      emailAddress: "E-Mail-Adresse *",
      phoneNumber: "Telefonnummer (optional)",
      requestType: "Anfrageart *",
      requestQuote: "Angebot Anfordern",
      generalInformation: "Allgemeine Informationen",
      accommodationOption: "Unterkunftsoption",
      selectOption: "Wählen Sie eine Option",
      arrivalDate: "Ankunftsdatum",
      departureDate: "Abreisedatum",
      adults: "Erwachsene (12+)",
      childrenUnder3: "Unter 3 Jahren",
      childrenUnder12: "Alter 3-12",
      pets: "Haustiere",
      estimatedPrice: "Geschätzter Preis",
      total: "Gesamt für",
      nights: "Nächte",
      yourMessage: "Ihre Nachricht *",
      messagePlaceholder: "Bitte geben Sie besondere Anforderungen oder Fragen an, die Sie haben könnten...",
      sendMessage: "Nachricht Senden",
      
      // Contact Information
      contactInformation: "Kontaktinformationen",
      emailUs: "Senden Sie uns eine E-Mail",
      callUs: "Rufen Sie Uns An",
      officeHours: "Bürozeiten",
      mondayFriday: "Montag - Freitag: 9:00 - 17:00",
      saturday: "Samstag: 10:00 - 16:00",
      sunday: "Sonntag: Geschlossen",
      checkInOut: "Check-in/Check-out",
      checkIn: "Check-in: 14:30PM - 22:00PM",
      checkOut: "Check-out: 11:00",
      checkInNote: "Früher Check-in und später Check-out auf Anfrage verfügbar",
      
      // Footer
      quickLinks: "Schnelle Links",
      activitiesAttractions: "Aktivitäten & Attraktionen",
      hikingTrails: "Wanderwege",
      localAttractions: "Lokale Attraktionen",
      touristEvents: "Touristische Veranstaltungen",
      seasonalActivities: "Saisonale Aktivitäten",
      followUs: "Folgen Sie Uns",
      newsletter: "Newsletter",
      yourEmail: "Ihre E-Mail",
      subscribe: "Abonnieren",
      allRightsReserved: "Alle Rechte vorbehalten",
      adminLogin: "Admin-Anmeldung",
      termsConditions: "Geschäftsbedingungen",
      
      // Success Messages
      messageSentSuccess: "Nachricht Erfolgreich Gesendet!",
      thankYouMessage: "Vielen Dank, dass Sie uns kontaktiert haben. Wir melden uns so schnell wie möglich bei Ihnen.",
      reviewSubmittedSuccess: "Bewertung Abgeschickt!",
      reviewModerationMessage: "Vielen Dank für Ihre Bewertung! Sie wird nach der Moderation veröffentlicht.",
      
      // Error Messages
      errorSendingMessage: "Beim Senden Ihrer Nachricht ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.",
      errorSubmittingReview: "Beim Abschicken Ihrer Bewertung ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.",
      
      // Detailed Pricing
      detailedPricingInfo: "Detaillierte Preisinformationen",
      perPersonRates: "Preise pro Person",
      ageGroup: "Altersgruppe",
      price: "Preis",
      childrenUnder3Free: "Kinder unter 3 Jahren",
      free: "Kostenlos",
      children3to12: "Kinder (3-12)",
      adults12Plus: "Erwachsene (12+)",
      petsPrice: "Haustiere",
      additionalServices: "Zusätzliche Dienstleistungen",
      valetParking: "Parkservice",
      enjoyValet: "Genießen Sie stressfreies Parken mit unserem Premium-Parkservice für nur 15 $/Tag",
      learnMore: "Erfahren Sie mehr",
      firewoodBundle: "Brennholzbündel",
      equipmentRental: "Camping-Ausrüstungsverleih",
      guidedTours: "Geführte Touren",
      gotIt: "Verstanden",
      guestReview: "Gästebewertung",
      guestInfo: "Lesen Sie, was unsere Gäste über ihren Aufenthalt auf dem Campingplatz Fossa Lupara sagen. Wir schätzen Ihr Feedback und arbeiten kontinuierlich an der Verbesserung unserer Dienstleistungen.",
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'it',
    lng: 'it', // Default to Italian
    debug: false,
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage']
    }
  });

export default i18n;