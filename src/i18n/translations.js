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
      roles: ["Fullstack developer", "Flutter mobile specialist", "UI/UX designer"],
      intro:
        "Web & mobile developer, I build clean and efficient experiences with Flutter, Laravel and React.",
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
      p1: "Web and mobile developer, I help teams build clean, high-performing products with Flutter, Laravel and React, from prototype to deployment. I focus on clear interfaces, smooth user journeys and maintainable architecture.",
      p2: "I work from the discovery of needs to post-delivery follow-up: scoping, lightweight design system, frontend/backend development, API integration, testing, production release and fast iterations.",
      age: "Age:",
      residence: "Residence:",
      freelance: "Freelance:",
      available: "Available",
    },
    services: [
      {
        title: "Web Development",
        text: "Fast showcase websites and dashboards with React and Tailwind.",
      },
      {
        title: "Web & Mobile Design",
        text: "Clear UI/UX, lightweight design system, rapid prototyping.",
      },
      {
        title: "Mobile Applications",
        text: "Reliable Flutter apps, clean architecture and subtle animations.",
      },
      {
        title: "Database Management",
        text: "Data modelling, secure Laravel APIs, performance and monitoring.",
      },
    ],
    funFacts: ["2 competitions won", "10+ projects delivered", "4 team projects"],
    resume: {
      experience: "Experience",
      education: "Education",
      present: "Present",
      jobs: [
        {
          title: "Mobile Developer (internship)",
          company: "Direction Générale des Impôts",
          des: "Ouagadougou, Burkina Faso",
        },
        {
          title: "Web Developer",
          company: "Oxygen Health",
          des: "Accra, Ghana",
        },
        {
          title: "Freelance Fullstack Developer",
          company: "Client projects — Web & mobile",
          des: "UI design, Laravel APIs, Flutter apps, payment and analytics integrations.",
        },
      ],
      schools: [
        {
          title: "Burkina Institute of Technology",
          place: "Koudougou",
          des: "Computer science, programming and entrepreneurship",
        },
        {
          title: "Our Lady of Hope Secondary School",
          place: "Ouagadougou, Burkina Faso",
          des: "Specialization: Mathematics and Biology",
        },
        {
          badge: "Training",
          title: "Certifications & workshops",
          place: "Online",
          des: "Advanced Flutter, secure Laravel APIs, UI/UX design systems, Git & CI/CD.",
        },
      ],
    },
    skills: {
      design: "Design",
      coding: "Coding",
      languages: "Languages",
      knowledge: "Knowledge",
      designList: ["Web Development", "Web Design", "Mobile Applications", "UI Design"],
      languageList: [
        { name: "French", level: "Fluent" },
        { name: "Mooré", level: "Fluent" },
        { name: "English", level: "Professional" },
        { name: "Dioula", level: "Basic" },
      ],
      knowledgeList: [
        "Website hosting",
        "iOS and Android apps",
        "Logo design",
        "Design for print",
      ],
    },
    projects: {
      mobileApp: "Mobile app",
      mobileAppTeam: "Mobile app (team)",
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
      roles: ["Développeuse fullstack", "Spécialiste mobile Flutter", "UI/UX designer"],
      intro:
        "Développeuse web & mobile, je conçois des expériences sobres et efficaces en Flutter, Laravel et React.",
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
      p1: "Développeuse web et mobile, j’accompagne les équipes sur des produits sobres et performants en Flutter, Laravel et React, du prototype au déploiement. Je privilégie des interfaces claires, des parcours utilisateurs fluides et une architecture maintenable.",
      p2: "J’interviens de la découverte des besoins jusqu’au suivi post-livraison : cadrage, design system léger, développement frontend/backend, intégration API, tests, mise en production et itérations rapides.",
      age: "Âge :",
      residence: "Résidence :",
      freelance: "Freelance :",
      available: "Disponible",
    },
    services: [
      {
        title: "Développement web",
        text: "Sites vitrines et dashboards performants en React et Tailwind.",
      },
      {
        title: "Design web & mobile",
        text: "UI/UX claires, design system léger, prototypage rapide.",
      },
      {
        title: "Applications mobiles",
        text: "Apps Flutter fiables, architecture propre et animations discrètes.",
      },
      {
        title: "Gestion de bases de données",
        text: "Modélisation, API Laravel sécurisée, performance et suivi.",
      },
    ],
    funFacts: ["2 compétitions remportées", "10+ projets livrés", "4 projets en équipe"],
    resume: {
      experience: "Expérience",
      education: "Formation",
      present: "Aujourd'hui",
      jobs: [
        {
          title: "Développeuse mobile (stage)",
          company: "Direction Générale des Impôts",
          des: "Ouagadougou, Burkina Faso",
        },
        {
          title: "Développeuse web",
          company: "Oxygen Health",
          des: "Accra, Ghana",
        },
        {
          title: "Développeuse fullstack freelance",
          company: "Projets clients — Web & mobile",
          des: "Conception UI, API Laravel, apps Flutter, intégrations paiement et analytics.",
        },
      ],
      schools: [
        {
          title: "Burkina Institute of Technology",
          place: "Koudougou",
          des: "Informatique, programmation et entrepreneuriat",
        },
        {
          title: "Our Lady of Hope Secondary School",
          place: "Ouagadougou, Burkina Faso",
          des: "Spécialité : mathématiques et biologie",
        },
        {
          badge: "Formations",
          title: "Certifications & ateliers",
          place: "En ligne",
          des: "Flutter avancé, Laravel API sécurisée, UI/UX design system, Git & CI/CD.",
        },
      ],
    },
    skills: {
      design: "Design",
      coding: "Développement",
      languages: "Langues",
      knowledge: "Savoir-faire",
      designList: ["Développement web", "Web design", "Applications mobiles", "UI design"],
      languageList: [
        { name: "Français", level: "Courant" },
        { name: "Mooré", level: "Courant" },
        { name: "Anglais", level: "Professionnel" },
        { name: "Dioula", level: "Notions" },
      ],
      knowledgeList: [
        "Hébergement de sites web",
        "Applications iOS et Android",
        "Création de logos",
        "Design pour l'impression",
      ],
    },
    projects: {
      mobileApp: "App mobile",
      mobileAppTeam: "App mobile (équipe)",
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
