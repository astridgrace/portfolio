// All the texts of the site, in English (default) and French.
// To change a text, edit it here in both languages.

const translations = {
  en: {
    nav: {
      about: "About",
      resume: "Resume",
      projects: "Projects",
      contact: "Contact",
    },
    switch: { label: "Change language" },
    hero: {
      roles: ["Flutter mobile developer", "UX designer", "Tech for social impact"],
      intro:
        "Computer science graduate building secure, accessible mobile apps with Flutter and Supabase, with a focus on privacy and social impact.",
      downloadCv: "Download CV",
      contact: "Contact",
      sendMail: "Send an email",
      photoAlt: "Portrait of Astrid Gansonre",
    },
    titles: {
      about: ["About", "Me"],
      services: ["My", "Services"],
      funFact: ["Fun", "Facts"],
      resume: ["My", "Resume"],
      skills: ["My", "Skills"],
      projects: ["Recent", "Projects"],
      contact: ["Get", "in Touch"],
      send: ["Send", "a Message"],
    },
    about: {
      hello: "Hello! I'm Astrid Gansonre",
      p1: "I hold a Bachelor's degree in Computer Science (Programming & Entrepreneurship, with honours) from the Burkina Institute of Technology, where all teaching is in English. I build mobile apps with Flutter and Supabase, and I have worked in Burkina Faso, Ghana and Germany — from a national tax-fraud reporting app to UX design at SAP.",
      p2: "I'm especially interested in mobile development for social impact, data protection and privacy, digital governance and ICT4D. My final-year project, “Speak Now”, is a secure, anonymous app for reporting abuse in schools in Burkina Faso.",
      age: "Age:",
      residence: "Residence:",
      freelance: "Freelance:",
      available: "Available",
    },
    services: [
      {
        title: "Mobile Applications",
        text: "Reliable cross-platform Flutter apps, from UML design to release.",
      },
      {
        title: "UX / UI Design",
        text: "User-centred interfaces, prototyping in Figma, usability testing, SAP Fiori guidelines.",
      },
      {
        title: "Web Development",
        text: "Web apps and admin dashboards with Laravel, PHP, HTML and CSS.",
      },
      {
        title: "Secure Data & Backends",
        text: "Supabase/PostgreSQL and MySQL, role-based access control, privacy by design.",
      },
    ],
    funFacts: ["Hackathon 226 winner", "11 AI certifications", "Worked in 3 countries"],
    resume: {
      experience: "Experience",
      education: "Education",
      present: "Present",
      jobs: [
        {
          title: "UX Designer",
          company: "SAP — Walldorf, Germany",
          des: "Applied SAP Fiori design guidelines and took part in usability testing of enterprise software.",
        },
        {
          title: "Mobile Developer",
          company: "Direction Générale des Impôts — Ouagadougou",
          des: "Helped build a national Flutter app for reporting tax fraud: features, testing and debugging.",
        },
        {
          title: "Web Developer",
          company: "Oxygen Health — Accra, Ghana",
          des: "Built features for a hospital medical-records web app, including diagnoses and patient report export.",
        },
      ],
      schools: [
        {
          title: "Bachelor in Computer Science — with honours",
          place: "Burkina Institute of Technology (BIT), Koudougou",
          des: "Programming & Entrepreneurship, taught entirely in English. Thesis: mobile app for anonymous reporting of abuse in schools.",
        },
        {
          title: "From Zero to Hero – Digital Product Development",
          place: "UnternehmerTUM x AWS — Online",
          des: "User-centred product development, prototyping and AWS cloud fundamentals.",
        },
        {
          title: "Baccalauréat, Series D (Science) — with honours",
          place: "Collège Notre-Dame de l'Espérance",
          des: "Experimental sciences.",
        },
      ],
    },
    skills: {
      design: "UX / UI",
      coding: "Development",
      languages: "Languages",
      knowledge: "Methods & research",
      certifications: "Certifications",
      designList: ["Figma", "Prototyping", "Usability testing", "SAP Fiori", "Interface design"],
      languageList: [
        { name: "French", level: "Native" },
        { name: "Mooré", level: "Native" },
        { name: "English", level: "Fluent" },
      ],
      knowledgeList: [
        "UML & 2TUP modelling",
        "Agile / Scrum (basics)",
        "Technology benchmarking",
        "Cost estimation (COCOMO)",
        "Literature review & scientific writing",
      ],
      certificationList: [
        "Introducing SAP Business Data Cloud — SAP",
        "Discovering the SAP Supply Chain Management Portfolio — SAP",
        "Usability Testing: Moderation and Note Taking",
        "Avoiding Intellectual Property Risks",
        "AI for everyday life — 11 Coursera certifications (ODC Clubs)",
      ],
    },
    projects: {
      mobileApp: "Mobile app",
      mobileAppTeam: "Mobile app (team)",
      thesis: "Mobile app + web portal — Bachelor's thesis",
      hackathon: "Mobile app — Hackathon 226 winner",
      webApp: "Web app",
      logo: "Logo",
      uiFrontend: "UI/UX + Frontend",
      imageAlt: "Screenshot of the project",
      viewDetails: "View details",
      close: "Close",
      visit: "Visit project",
    },
    contact: {
      address: "Address:",
      phone: "Phone:",
      email: "Email:",
      freelance: "Freelance:",
      available: "Available",
      name: "Full name",
      namePlaceholder: "Your name",
      emailPlaceholder: "name@email.com",
      message: "Message",
      messagePlaceholder: "Your message",
      send: "Send Message",
      errName: "Please enter your name.",
      errEmail: "Please enter a valid email address.",
      errMessage: "Please write a message.",
      success: (name) =>
        `Thank you ${name}, your message has been sent! I'll get back to you soon.`,
      failure: "Sorry, there was a problem sending your message. Please email me directly.",
    },
  },

  fr: {
    nav: {
      about: "À propos",
      resume: "Parcours",
      projects: "Projets",
      contact: "Contact",
    },
    switch: { label: "Changer de langue" },
    hero: {
      roles: ["Développeuse mobile Flutter", "UX designer", "Tech à impact social"],
      intro:
        "Diplômée en informatique, je conçois des applications mobiles sécurisées et accessibles avec Flutter et Supabase, avec une attention particulière à la vie privée et à l'impact social.",
      downloadCv: "Télécharger le CV",
      contact: "Contact",
      sendMail: "Envoyer un mail",
      photoAlt: "Portrait d'Astrid Gansonre",
    },
    titles: {
      about: ["À propos", "de moi"],
      services: ["Mes", "services"],
      funFact: ["En", "chiffres"],
      resume: ["Mon", "parcours"],
      skills: ["Mes", "compétences"],
      projects: ["Projets", "récents"],
      contact: ["Me", "contacter"],
      send: ["Envoyer", "un message"],
    },
    about: {
      hello: "Bonjour ! Je suis Astrid Gansonre",
      p1: "Titulaire d’une Licence en informatique (Programmation et Entrepreneuriat, mention Bien) du Burkina Institute of Technology, où tous les cours sont en anglais, je développe des applications mobiles avec Flutter et Supabase. J’ai travaillé au Burkina Faso, au Ghana et en Allemagne : d’une application nationale de signalement des fraudes fiscales jusqu’au design UX chez SAP.",
      p2: "Je m’intéresse particulièrement au développement mobile à impact social, à la protection des données et de la vie privée, à la gouvernance numérique et aux TIC pour le développement (ICT4D). Mon projet de fin d’études, « Speak Now », est une application sécurisée et anonyme de signalement des abus en milieu scolaire au Burkina Faso.",
      age: "Âge :",
      residence: "Résidence :",
      freelance: "Freelance :",
      available: "Disponible",
    },
    services: [
      {
        title: "Applications mobiles",
        text: "Apps Flutter multiplateformes fiables, de la modélisation UML à la mise en ligne.",
      },
      {
        title: "Design UX / UI",
        text: "Interfaces centrées utilisateur, prototypage sur Figma, tests d’utilisabilité, directives SAP Fiori.",
      },
      {
        title: "Développement web",
        text: "Applications web et tableaux de bord d’administration avec Laravel, PHP, HTML et CSS.",
      },
      {
        title: "Données & backends sécurisés",
        text: "Supabase/PostgreSQL et MySQL, contrôle d’accès par rôles, protection des données dès la conception.",
      },
    ],
    funFacts: ["Lauréate du Hackathon 226", "11 certifications en IA", "Expérience dans 3 pays"],
    resume: {
      experience: "Expérience",
      education: "Formation",
      present: "Aujourd'hui",
      jobs: [
        {
          title: "UX Designer",
          company: "SAP — Walldorf, Allemagne",
          des: "Application des directives de design SAP Fiori et participation aux tests d’utilisabilité de logiciels d’entreprise.",
        },
        {
          title: "Développeuse mobile",
          company: "Direction Générale des Impôts — Ouagadougou",
          des: "Contribution à une application Flutter nationale de signalement des fraudes fiscales : fonctionnalités, tests et débogage.",
        },
        {
          title: "Développeuse web",
          company: "Oxygen Health — Accra, Ghana",
          des: "Fonctionnalités pour une application web de dossier médical hospitalier, dont les diagnostics et l’export des rapports patients.",
        },
      ],
      schools: [
        {
          title: "Licence en informatique — mention Bien",
          place: "Burkina Institute of Technology (BIT), Koudougou",
          des: "Programmation et Entrepreneuriat, enseignement intégralement en anglais. Mémoire : application mobile de signalement anonyme des abus en milieu scolaire.",
        },
        {
          title: "From Zero to Hero – Digital Product Development",
          place: "UnternehmerTUM x AWS — En ligne",
          des: "Développement de produits centré utilisateur, prototypage et fondamentaux du cloud AWS.",
        },
        {
          title: "Baccalauréat série D — mention Bien",
          place: "Collège Notre-Dame de l'Espérance",
          des: "Sciences expérimentales.",
        },
      ],
    },
    skills: {
      design: "UX / UI",
      coding: "Développement",
      languages: "Langues",
      knowledge: "Méthodes & recherche",
      certifications: "Certifications",
      designList: ["Figma", "Prototypage", "Tests d'utilisabilité", "SAP Fiori", "Conception d'interfaces"],
      languageList: [
        { name: "Français", level: "Langue maternelle" },
        { name: "Mooré", level: "Langue maternelle" },
        { name: "Anglais", level: "Courant" },
      ],
      knowledgeList: [
        "Modélisation UML & 2TUP",
        "Agile / Scrum (notions)",
        "Analyse comparative de technologies",
        "Estimation de coûts (COCOMO)",
        "Revue de littérature & rédaction scientifique",
      ],
      certificationList: [
        "Introducing SAP Business Data Cloud — SAP",
        "Discovering the SAP Supply Chain Management Portfolio — SAP",
        "Usability Testing: Moderation and Note Taking",
        "Avoiding Intellectual Property Risks",
        "IA au quotidien — 11 certifications Coursera (ODC Clubs)",
      ],
    },
    projects: {
      mobileApp: "App mobile",
      mobileAppTeam: "App mobile (équipe)",
      thesis: "App mobile + portail web — mémoire de licence",
      hackathon: "App mobile — lauréate du Hackathon 226",
      webApp: "App web",
      logo: "Logo",
      uiFrontend: "UI/UX + Frontend",
      imageAlt: "Capture d'écran du projet",
      viewDetails: "Voir les détails",
      close: "Fermer",
      visit: "Voir le projet",
    },
    contact: {
      address: "Adresse :",
      phone: "Téléphone :",
      email: "Email :",
      freelance: "Freelance :",
      available: "Disponible",
      name: "Nom complet",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "nom@email.com",
      message: "Message",
      messagePlaceholder: "Votre message",
      send: "Envoyer",
      errName: "Merci d'indiquer votre nom.",
      errEmail: "Merci d'indiquer une adresse email valide.",
      errMessage: "Merci d'écrire un message.",
      success: (name) =>
        `Merci ${name}, votre message a bien été envoyé ! Je vous réponds très vite.`,
      failure:
        "Désolée, l'envoi du message a échoué. Vous pouvez m'écrire directement par email.",
    },
  },
};

export default translations;
