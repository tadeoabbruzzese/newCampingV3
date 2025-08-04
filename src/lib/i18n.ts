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
      checkIn: "Check-in: 15:00 - 20:00",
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
      checkIn: "Check-in: 3PM - 8PM",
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
      checkIn: "Check-in: 15:00 - 20:00",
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