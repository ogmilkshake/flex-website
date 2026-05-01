import type { Locale } from "@/app/[lang]/i18n-config";

export type AboutContent = {
  kicker: string;
  h1: string;
  lead: string;
  whoTitle: string;
  whoBody: string;
  whatTitle: string;
  whatItems: { title: string; body: string }[];
  forTitle: string;
  forItems: { title: string; body: string }[];
  approachTitle: string;
  approachBody: string;
  directionTitle: string;
  directionLead: string;
  directionItems: string[];
  directionTagline: string;
  activitiesTitle: string;
  activitiesLead: string;
  activitiesItems: string[];
  activitiesNote: string;
  collabTitle: string;
  collabBody: string;
  mapTitle?: string;
  mapLead?: string;
  summaryTitle: string;
  summaryBody: string;
};

const pl: AboutContent = {
  kicker: "O nas",
  h1: "Cyfrowe rozwiązania dla branży spawalniczej",
  lead: "FlexWelder rozwija narzędzia i usługi, które porządkują kompetencje, certyfikację i rozwój zawodowy w branży technicznej.",
  whoTitle: "Kim jesteśmy",
  whoBody:
    "FlexWelder to projekt rozwijany przez FlexWelder Hub, którego celem jest uporządkowanie i uproszczenie sposobu zarządzania kompetencjami w branży spawalniczej. Tworzymy rozwiązania, które łączą technologię z realnymi potrzebami rynku — od poziomu specjalisty po wymagania firm przemysłowych.",
  whatTitle: "Co robimy",
  whatItems: [
    {
      title: "Aplikacja FlexWelder",
      body: "Rozwijamy mobilne narzędzie, które umożliwia tworzenie cyfrowego profilu zawodowego. Użytkownik może zarządzać certyfikatami, doświadczeniem i portfolio w jednym miejscu.",
    },
    {
      title: "Certyfikacja i standardy",
      body: "Wspieramy dostęp do certyfikacji zgodnej z międzynarodowymi standardami oraz rozwój kompetencji wymaganych w przemyśle.",
    },
    {
      title: "Wydarzenia i społeczność",
      body: "Organizujemy wydarzenia branżowe (HeatUp.pro), które łączą praktykę, edukację i wymianę doświadczeń.",
    },
  ],
  forTitle: "Dla kogo",
  forItems: [
    {
      title: "Specjaliści",
      body: "Spawacze, operatorzy, technicy — narzędzia do zarządzania kompetencjami i rozwoju zawodowego.",
    },
    {
      title: "Firmy przemysłowe",
      body: "Możliwość szybszej weryfikacji kwalifikacji oraz dostęp do uporządkowanych danych o kompetencjach.",
    },
    {
      title: "Instytucje i edukacja",
      body: "Wsparcie w dostosowaniu kształcenia do realnych wymagań rynku.",
    },
  ],
  approachTitle: "Nasze podejście",
  approachBody:
    "Skupiamy się na praktycznych rozwiązaniach. Upraszczamy procesy, które do tej pory były rozproszone — takie jak zarządzanie certyfikatami, weryfikacja kompetencji czy prezentacja doświadczenia zawodowego.",
  directionTitle: "Kierunek rozwoju",
  directionLead: "Rozwijamy ekosystem, który łączy:",
  directionItems: [
    "cyfrowy profil zawodowy",
    "certyfikację opartą o standardy międzynarodowe",
    "wydarzenia i środowisko branżowe",
  ],
  directionTagline:
    "Naszym celem jest stworzenie spójnego systemu wspierającego rozwój kompetencji w branży technicznej.",
  activitiesTitle: "Aktualne działania",
  activitiesLead:
    "Rozwijamy projekt w oparciu o konkretne wdrożenia i współpracę z partnerami branżowymi:",
  activitiesItems: [
    "uruchomienie programu certyfikacji AWS CWI w Polsce",
    "rozwój Centrum Kompetencji w Akceleratorze KSSENON (KSSE)",
    "organizacja wydarzeń branżowych w ramach inicjatywy HeatUp.pro",
    "rozwój aplikacji FlexWelder i cyfrowego profilu zawodowego",
  ],
  activitiesNote:
    "Działania te są częścią budowy spójnego systemu wspierającego rozwój kompetencji w branży technicznej. Projekt rozwijany jest etapowo — od wdrożeń pilotażowych po skalowanie na poziomie krajowym i europejskim.",
  mapTitle: "Nasz zasięg",
  mapLead:
    "Siedziba w Żorach — z dostępem do kluczowych ośrodków i połączeń lotniczych w Europie Środkowej.",
  collabTitle: "Współpraca",
  collabBody:
    "Współpracujemy z partnerami branżowymi, instytucjami oraz organizacjami odpowiedzialnymi za rozwój standardów jakości i kompetencji.",
  summaryTitle: "Podsumowanie",
  summaryBody:
    "FlexWelder rozwija narzędzia, które upraszczają sposób prezentowania i weryfikacji kompetencji w branży spawalniczej. Łączymy technologię, certyfikację i praktykę w jednym spójnym systemie.",
};

const en: AboutContent = {
  kicker: "About us",
  h1: "Digital solutions for the welding industry",
  lead: "FlexWelder builds tools and services that bring order to skills, certification and professional development in the technical industry.",
  whoTitle: "Who we are",
  whoBody:
    "FlexWelder is a project developed by FlexWelder Hub, aimed at organising and simplifying how competencies are managed in the welding industry. We build solutions that combine technology with real market needs — from individual specialists to industrial companies.",
  whatTitle: "What we do",
  whatItems: [
    {
      title: "FlexWelder app",
      body: "We're developing a mobile tool that lets users build a digital professional profile. You can manage certificates, experience and a portfolio in one place.",
    },
    {
      title: "Certification and standards",
      body: "We support access to certification aligned with international standards and the development of skills required in the industry.",
    },
    {
      title: "Events and community",
      body: "We organise industry events (HeatUp.pro) that bring practice, education and experience-sharing together.",
    },
  ],
  forTitle: "Who it's for",
  forItems: [
    {
      title: "Specialists",
      body: "Welders, operators, technicians — tools for managing competencies and professional growth.",
    },
    {
      title: "Industrial companies",
      body: "Faster verification of qualifications and access to structured data about skills.",
    },
    {
      title: "Education and institutions",
      body: "Support in aligning education with real market requirements.",
    },
  ],
  approachTitle: "Our approach",
  approachBody:
    "We focus on practical solutions. We simplify processes that until now have been fragmented — such as managing certificates, verifying skills and presenting professional experience.",
  directionTitle: "Direction",
  directionLead: "We are building an ecosystem that combines:",
  directionItems: [
    "a digital professional profile",
    "certification based on international standards",
    "events and an industry community",
  ],
  directionTagline:
    "Our goal is to create a coherent system supporting the development of skills in the technical industry.",
  activitiesTitle: "Current initiatives",
  activitiesLead:
    "We develop the project through concrete deployments and partnerships with industry players:",
  activitiesItems: [
    "launching the AWS CWI certification programme in Poland",
    "developing the Competence Centre at the KSSENON (KSSE) Accelerator",
    "running industry events under the HeatUp.pro initiative",
    "developing the FlexWelder app and the digital professional profile",
  ],
  activitiesNote:
    "These activities are part of building a coherent system that supports the development of skills in the technical industry. The project is rolled out in stages — from pilot deployments to national and European scaling.",
  mapTitle: "Our reach",
  mapLead:
    "Headquartered in Żory — with access to key hubs and air connections across Central Europe.",
  collabTitle: "Collaboration",
  collabBody:
    "We work with industry partners, institutions and organisations responsible for developing quality and competency standards.",
  summaryTitle: "Summary",
  summaryBody:
    "FlexWelder builds tools that simplify how skills are presented and verified in the welding industry. We bring technology, certification and practice together into one coherent system.",
};

const de: AboutContent = {
  kicker: "Über uns",
  h1: "Digitale Lösungen für die Schweißbranche",
  lead: "FlexWelder entwickelt Werkzeuge und Dienstleistungen, die Kompetenzen, Zertifizierung und berufliche Entwicklung in der technischen Branche strukturieren.",
  whoTitle: "Wer wir sind",
  whoBody:
    "FlexWelder ist ein Projekt von FlexWelder Hub, dessen Ziel es ist, das Kompetenzmanagement in der Schweißbranche zu ordnen und zu vereinfachen. Wir entwickeln Lösungen, die Technologie mit realen Marktbedürfnissen verbinden — vom einzelnen Fachmann bis zu den Anforderungen industrieller Unternehmen.",
  whatTitle: "Was wir tun",
  whatItems: [
    {
      title: "FlexWelder-App",
      body: "Wir entwickeln ein mobiles Werkzeug, das die Erstellung eines digitalen Berufsprofils ermöglicht. Nutzer können Zertifikate, Erfahrung und Portfolio an einem Ort verwalten.",
    },
    {
      title: "Zertifizierung und Standards",
      body: "Wir ermöglichen den Zugang zu Zertifizierungen nach internationalen Standards und fördern die in der Industrie geforderten Kompetenzen.",
    },
    {
      title: "Events und Community",
      body: "Wir organisieren Branchen­events (HeatUp.pro), die Praxis, Bildung und Erfahrungsaustausch verbinden.",
    },
  ],
  forTitle: "Für wen",
  forItems: [
    {
      title: "Fachkräfte",
      body: "Schweißer, Bediener, Techniker — Werkzeuge zur Kompetenzverwaltung und beruflichen Entwicklung.",
    },
    {
      title: "Industrieunternehmen",
      body: "Schnellere Qualifikationsprüfung und Zugang zu strukturierten Kompetenzdaten.",
    },
    {
      title: "Bildung und Institutionen",
      body: "Unterstützung bei der Anpassung der Ausbildung an reale Marktanforderungen.",
    },
  ],
  approachTitle: "Unser Ansatz",
  approachBody:
    "Wir konzentrieren uns auf praktische Lösungen. Wir vereinfachen Prozesse, die bisher verstreut waren — wie das Verwalten von Zertifikaten, das Prüfen von Kompetenzen oder das Präsentieren von Berufserfahrung.",
  directionTitle: "Richtung",
  directionLead: "Wir bauen ein Ökosystem, das verbindet:",
  directionItems: [
    "ein digitales Berufsprofil",
    "Zertifizierung nach internationalen Standards",
    "Events und Branchen­umfeld",
  ],
  directionTagline:
    "Unser Ziel ist ein kohärentes System, das die Kompetenzentwicklung in der technischen Branche unterstützt.",
  activitiesTitle: "Aktuelle Initiativen",
  activitiesLead:
    "Wir entwickeln das Projekt durch konkrete Umsetzungen und Partnerschaften mit Branchenpartnern:",
  activitiesItems: [
    "Start des AWS-CWI-Zertifizierungsprogramms in Polen",
    "Aufbau des Kompetenzzentrums im Akzelerator KSSENON (KSSE)",
    "Organisation von Branchen­events im Rahmen der Initiative HeatUp.pro",
    "Weiterentwicklung der FlexWelder-App und des digitalen Berufsprofils",
  ],
  activitiesNote:
    "Diese Aktivitäten sind Teil des Aufbaus eines kohärenten Systems zur Förderung der Kompetenzentwicklung in der technischen Branche. Das Projekt wird stufenweise umgesetzt — von Pilotprojekten bis zur Skalierung auf nationaler und europäischer Ebene.",
  mapTitle: "Unsere Reichweite",
  mapLead:
    "Hauptsitz in Żory — mit Zugang zu wichtigen Drehkreuzen und Flugverbindungen in Mitteleuropa.",
  collabTitle: "Zusammenarbeit",
  collabBody:
    "Wir arbeiten mit Branchen­partnern, Institutionen und Organisationen zusammen, die für die Entwicklung von Qualitäts- und Kompetenzstandards verantwortlich sind.",
  summaryTitle: "Zusammenfassung",
  summaryBody:
    "FlexWelder entwickelt Werkzeuge, die das Präsentieren und Prüfen von Kompetenzen in der Schweißbranche vereinfachen. Wir verbinden Technologie, Zertifizierung und Praxis zu einem kohärenten System.",
};

const fr: AboutContent = {
  kicker: "À propos",
  h1: "Solutions numériques pour le secteur du soudage",
  lead: "FlexWelder développe des outils et des services qui structurent les compétences, la certification et le développement professionnel dans le secteur technique.",
  whoTitle: "Qui sommes-nous",
  whoBody:
    "FlexWelder est un projet porté par FlexWelder Hub, dont l'objectif est d'organiser et de simplifier la gestion des compétences dans le secteur du soudage. Nous concevons des solutions qui allient la technologie aux besoins réels du marché — de l'individu aux exigences des entreprises industrielles.",
  whatTitle: "Ce que nous faisons",
  whatItems: [
    {
      title: "Application FlexWelder",
      body: "Nous développons un outil mobile permettant de créer un profil professionnel numérique. L'utilisateur gère ses certificats, son expérience et son portfolio en un seul endroit.",
    },
    {
      title: "Certification et standards",
      body: "Nous facilitons l'accès à la certification conforme aux standards internationaux et au développement des compétences exigées par l'industrie.",
    },
    {
      title: "Événements et communauté",
      body: "Nous organisons des événements professionnels (HeatUp.pro) qui réunissent pratique, formation et échange d'expériences.",
    },
  ],
  forTitle: "À qui s'adresse FlexWelder",
  forItems: [
    {
      title: "Spécialistes",
      body: "Soudeurs, opérateurs, techniciens — des outils pour gérer les compétences et la progression professionnelle.",
    },
    {
      title: "Entreprises industrielles",
      body: "Vérification plus rapide des qualifications et accès à des données structurées sur les compétences.",
    },
    {
      title: "Institutions et formation",
      body: "Soutien à l'adaptation de la formation aux exigences réelles du marché.",
    },
  ],
  approachTitle: "Notre approche",
  approachBody:
    "Nous nous concentrons sur des solutions pratiques. Nous simplifions des processus jusque-là dispersés — gestion des certificats, vérification des compétences, présentation de l'expérience.",
  directionTitle: "Notre direction",
  directionLead: "Nous construisons un écosystème qui réunit :",
  directionItems: [
    "un profil professionnel numérique",
    "une certification fondée sur les standards internationaux",
    "des événements et une communauté professionnelle",
  ],
  directionTagline:
    "Notre objectif : créer un système cohérent qui soutient le développement des compétences dans le secteur technique.",
  activitiesTitle: "Initiatives en cours",
  activitiesLead:
    "Nous développons le projet à travers des déploiements concrets et des partenariats sectoriels :",
  activitiesItems: [
    "lancement du programme de certification AWS CWI en Pologne",
    "développement du Centre de compétences à l'Accélérateur KSSENON (KSSE)",
    "organisation d'événements sectoriels dans le cadre de l'initiative HeatUp.pro",
    "développement de l'application FlexWelder et du profil professionnel numérique",
  ],
  activitiesNote:
    "Ces actions s'inscrivent dans la construction d'un système cohérent soutenant le développement des compétences techniques. Le projet est déployé par étapes — du pilote à l'échelle nationale et européenne.",
  mapTitle: "Notre rayonnement",
  mapLead:
    "Siège à Żory — avec accès aux principaux pôles et liaisons aériennes en Europe centrale.",
  collabTitle: "Coopération",
  collabBody:
    "Nous coopérons avec des partenaires du secteur, des institutions et des organisations chargées de l'évolution des standards de qualité et de compétences.",
  summaryTitle: "En résumé",
  summaryBody:
    "FlexWelder développe des outils qui simplifient la présentation et la vérification des compétences dans le secteur du soudage. Nous réunissons technologie, certification et pratique dans un seul système cohérent.",
};

const es: AboutContent = {
  kicker: "Sobre nosotros",
  h1: "Soluciones digitales para el sector de la soldadura",
  lead: "FlexWelder desarrolla herramientas y servicios que ordenan las competencias, la certificación y el desarrollo profesional en el sector técnico.",
  whoTitle: "Quiénes somos",
  whoBody:
    "FlexWelder es un proyecto impulsado por FlexWelder Hub, cuyo objetivo es ordenar y simplificar la gestión de competencias en el sector de la soldadura. Creamos soluciones que combinan tecnología con las necesidades reales del mercado — desde el especialista hasta las empresas industriales.",
  whatTitle: "Qué hacemos",
  whatItems: [
    {
      title: "Aplicación FlexWelder",
      body: "Desarrollamos una herramienta móvil que permite crear un perfil profesional digital. El usuario gestiona certificados, experiencia y portafolio en un solo lugar.",
    },
    {
      title: "Certificación y estándares",
      body: "Facilitamos el acceso a la certificación conforme a estándares internacionales y al desarrollo de las competencias que la industria exige.",
    },
    {
      title: "Eventos y comunidad",
      body: "Organizamos eventos sectoriales (HeatUp.pro) que combinan práctica, formación e intercambio de experiencias.",
    },
  ],
  forTitle: "Para quién",
  forItems: [
    {
      title: "Especialistas",
      body: "Soldadores, operadores, técnicos — herramientas para gestionar competencias y crecer profesionalmente.",
    },
    {
      title: "Empresas industriales",
      body: "Verificación más rápida de cualificaciones y acceso a datos estructurados sobre competencias.",
    },
    {
      title: "Instituciones y educación",
      body: "Apoyo en la adaptación de la formación a las exigencias reales del mercado.",
    },
  ],
  approachTitle: "Nuestro enfoque",
  approachBody:
    "Nos centramos en soluciones prácticas. Simplificamos procesos hasta ahora dispersos — la gestión de certificados, la verificación de competencias o la presentación de la experiencia profesional.",
  directionTitle: "Dirección",
  directionLead: "Construimos un ecosistema que reúne:",
  directionItems: [
    "un perfil profesional digital",
    "certificación basada en estándares internacionales",
    "eventos y comunidad del sector",
  ],
  directionTagline:
    "Nuestro objetivo es crear un sistema coherente que apoye el desarrollo de competencias en el sector técnico.",
  activitiesTitle: "Iniciativas actuales",
  activitiesLead:
    "Desarrollamos el proyecto mediante implementaciones concretas y colaboraciones con socios del sector:",
  activitiesItems: [
    "lanzamiento del programa de certificación AWS CWI en Polonia",
    "desarrollo del Centro de Competencias en el Acelerador KSSENON (KSSE)",
    "organización de eventos sectoriales en el marco de la iniciativa HeatUp.pro",
    "desarrollo de la aplicación FlexWelder y del perfil profesional digital",
  ],
  activitiesNote:
    "Estas acciones forman parte de la construcción de un sistema coherente que apoye el desarrollo de competencias técnicas. El proyecto se despliega por fases — desde pilotos hasta el escalado nacional y europeo.",
  mapTitle: "Nuestro alcance",
  mapLead:
    "Sede en Żory — con acceso a los principales centros y conexiones aéreas en Europa Central.",
  collabTitle: "Cooperación",
  collabBody:
    "Cooperamos con socios del sector, instituciones y organizaciones responsables del desarrollo de los estándares de calidad y competencias.",
  summaryTitle: "Resumen",
  summaryBody:
    "FlexWelder desarrolla herramientas que simplifican la presentación y la verificación de competencias en el sector de la soldadura. Unimos tecnología, certificación y práctica en un sistema coherente.",
};

const it: AboutContent = {
  kicker: "Chi siamo",
  h1: "Soluzioni digitali per il settore della saldatura",
  lead: "FlexWelder sviluppa strumenti e servizi che organizzano competenze, certificazione e crescita professionale nel settore tecnico.",
  whoTitle: "Chi siamo",
  whoBody:
    "FlexWelder è un progetto sviluppato da FlexWelder Hub, con l'obiettivo di organizzare e semplificare la gestione delle competenze nel settore della saldatura. Creiamo soluzioni che uniscono tecnologia ed esigenze reali del mercato — dal singolo specialista alle aziende industriali.",
  whatTitle: "Cosa facciamo",
  whatItems: [
    {
      title: "App FlexWelder",
      body: "Sviluppiamo uno strumento mobile per costruire un profilo professionale digitale. L'utente gestisce certificati, esperienza e portfolio in un unico posto.",
    },
    {
      title: "Certificazione e standard",
      body: "Facilitiamo l'accesso alla certificazione conforme agli standard internazionali e lo sviluppo delle competenze richieste dall'industria.",
    },
    {
      title: "Eventi e community",
      body: "Organizziamo eventi di settore (HeatUp.pro) che uniscono pratica, formazione e scambio di esperienze.",
    },
  ],
  forTitle: "A chi è rivolto",
  forItems: [
    {
      title: "Specialisti",
      body: "Saldatori, operatori, tecnici — strumenti per gestire competenze e crescita professionale.",
    },
    {
      title: "Aziende industriali",
      body: "Verifica più rapida delle qualifiche e accesso a dati strutturati sulle competenze.",
    },
    {
      title: "Istituzioni e formazione",
      body: "Supporto all'adattamento della formazione alle esigenze reali del mercato.",
    },
  ],
  approachTitle: "Il nostro approccio",
  approachBody:
    "Ci concentriamo su soluzioni pratiche. Semplifichiamo processi finora frammentati — gestione dei certificati, verifica delle competenze, presentazione dell'esperienza.",
  directionTitle: "Direzione",
  directionLead: "Stiamo costruendo un ecosistema che unisce:",
  directionItems: [
    "un profilo professionale digitale",
    "certificazione basata su standard internazionali",
    "eventi e comunità di settore",
  ],
  directionTagline:
    "Il nostro obiettivo è creare un sistema coerente a supporto dello sviluppo delle competenze nel settore tecnico.",
  activitiesTitle: "Iniziative in corso",
  activitiesLead:
    "Sviluppiamo il progetto con implementazioni concrete e partnership di settore:",
  activitiesItems: [
    "avvio del programma di certificazione AWS CWI in Polonia",
    "sviluppo del Centro di Competenza presso l'Acceleratore KSSENON (KSSE)",
    "organizzazione di eventi di settore con l'iniziativa HeatUp.pro",
    "sviluppo dell'app FlexWelder e del profilo professionale digitale",
  ],
  activitiesNote:
    "Queste attività fanno parte della costruzione di un sistema coerente per lo sviluppo delle competenze tecniche. Il progetto procede per fasi — dai pilota allo scaling nazionale ed europeo.",
  mapTitle: "La nostra portata",
  mapLead:
    "Sede a Żory — con accesso ai principali hub e collegamenti aerei nell'Europa centrale.",
  collabTitle: "Collaborazione",
  collabBody:
    "Collaboriamo con partner di settore, istituzioni e organizzazioni che lavorano sullo sviluppo degli standard di qualità e delle competenze.",
  summaryTitle: "In sintesi",
  summaryBody:
    "FlexWelder sviluppa strumenti che semplificano la presentazione e la verifica delle competenze nel settore della saldatura. Uniamo tecnologia, certificazione e pratica in un unico sistema coerente.",
};

const nl: AboutContent = {
  kicker: "Over ons",
  h1: "Digitale oplossingen voor de lasbranche",
  lead: "FlexWelder ontwikkelt tools en diensten die competenties, certificering en professionele ontwikkeling in de technische sector ordenen.",
  whoTitle: "Wie we zijn",
  whoBody:
    "FlexWelder is een project van FlexWelder Hub, dat het beheer van competenties in de lasbranche wil ordenen en vereenvoudigen. We bouwen oplossingen die technologie verbinden met de werkelijke marktbehoeften — van de individuele specialist tot industriële bedrijven.",
  whatTitle: "Wat we doen",
  whatItems: [
    {
      title: "FlexWelder-app",
      body: "We ontwikkelen een mobiele tool om een digitaal beroepsprofiel op te bouwen. De gebruiker beheert certificaten, ervaring en portfolio op één plek.",
    },
    {
      title: "Certificering en standaarden",
      body: "We faciliteren toegang tot certificering volgens internationale normen en ondersteunen de ontwikkeling van vaardigheden die de industrie nodig heeft.",
    },
    {
      title: "Events en community",
      body: "We organiseren branche-events (HeatUp.pro) die praktijk, opleiding en uitwisseling van ervaringen samenbrengen.",
    },
  ],
  forTitle: "Voor wie",
  forItems: [
    {
      title: "Specialisten",
      body: "Lassers, operators, technici — tools voor competentiebeheer en professionele groei.",
    },
    {
      title: "Industriële bedrijven",
      body: "Snellere verificatie van kwalificaties en toegang tot gestructureerde competentiedata.",
    },
    {
      title: "Onderwijs en instellingen",
      body: "Ondersteuning bij het afstemmen van onderwijs op de werkelijke vraag van de markt.",
    },
  ],
  approachTitle: "Onze aanpak",
  approachBody:
    "We richten ons op praktische oplossingen. We vereenvoudigen processen die tot nu toe versnipperd waren — beheer van certificaten, verificatie van vaardigheden en presentatie van werkervaring.",
  directionTitle: "Richting",
  directionLead: "We bouwen een ecosysteem dat het volgende combineert:",
  directionItems: [
    "een digitaal beroepsprofiel",
    "certificering op basis van internationale standaarden",
    "events en branchegemeenschap",
  ],
  directionTagline:
    "Ons doel is een samenhangend systeem dat de ontwikkeling van vaardigheden in de technische sector ondersteunt.",
  activitiesTitle: "Lopende initiatieven",
  activitiesLead:
    "We ontwikkelen het project via concrete implementaties en samenwerking met branche­partners:",
  activitiesItems: [
    "start van het AWS-CWI-certificeringsprogramma in Polen",
    "uitbouw van het Competentiecentrum in de KSSENON (KSSE) Accelerator",
    "organisatie van branche-events binnen het initiatief HeatUp.pro",
    "doorontwikkeling van de FlexWelder-app en het digitale beroepsprofiel",
  ],
  activitiesNote:
    "Deze activiteiten maken deel uit van een samenhangend systeem voor de ontwikkeling van technische vaardigheden. Het project wordt gefaseerd uitgerold — van pilots tot nationale en Europese opschaling.",
  mapTitle: "Ons bereik",
  mapLead:
    "Hoofdkantoor in Żory — met toegang tot belangrijke knooppunten en luchtverbindingen in Centraal-Europa.",
  collabTitle: "Samenwerking",
  collabBody:
    "We werken samen met branche­partners, instellingen en organisaties die zich richten op de ontwikkeling van kwaliteits- en competentiestandaarden.",
  summaryTitle: "Samenvatting",
  summaryBody:
    "FlexWelder ontwikkelt tools die het presenteren en verifiëren van vaardigheden in de lasbranche vereenvoudigen. We brengen technologie, certificering en praktijk samen in één samenhangend systeem.",
};

const uk: AboutContent = {
  kicker: "Про нас",
  h1: "Цифрові рішення для зварювальної галузі",
  lead: "FlexWelder створює інструменти й послуги, які впорядковують компетенції, сертифікацію та професійний розвиток у технічній галузі.",
  whoTitle: "Хто ми",
  whoBody:
    "FlexWelder — це проєкт, який розвиває FlexWelder Hub. Його мета — упорядкувати та спростити управління компетенціями у зварювальній галузі. Ми створюємо рішення, що поєднують технології з реальними потребами ринку — від рівня спеціаліста до вимог промислових компаній.",
  whatTitle: "Що ми робимо",
  whatItems: [
    {
      title: "Застосунок FlexWelder",
      body: "Розвиваємо мобільний інструмент для створення цифрового професійного профілю. Користувач керує сертифікатами, досвідом і портфоліо в одному місці.",
    },
    {
      title: "Сертифікація і стандарти",
      body: "Підтримуємо доступ до сертифікації за міжнародними стандартами та розвиток компетенцій, потрібних промисловості.",
    },
    {
      title: "Події та спільнота",
      body: "Організовуємо галузеві події (HeatUp.pro), що поєднують практику, навчання й обмін досвідом.",
    },
  ],
  forTitle: "Для кого",
  forItems: [
    {
      title: "Спеціалісти",
      body: "Зварники, оператори, техніки — інструменти для управління компетенціями та професійного розвитку.",
    },
    {
      title: "Промислові компанії",
      body: "Швидша перевірка кваліфікацій і доступ до впорядкованих даних про компетенції.",
    },
    {
      title: "Освіта та інституції",
      body: "Підтримка в адаптації освіти до реальних вимог ринку.",
    },
  ],
  approachTitle: "Наш підхід",
  approachBody:
    "Зосереджені на практичних рішеннях. Спрощуємо процеси, які донині були розпорошені — управління сертифікатами, перевірку компетенцій і презентацію професійного досвіду.",
  directionTitle: "Напрям розвитку",
  directionLead: "Ми будуємо екосистему, яка поєднує:",
  directionItems: [
    "цифровий професійний профіль",
    "сертифікацію на основі міжнародних стандартів",
    "події та галузеву спільноту",
  ],
  directionTagline:
    "Наша мета — створити цілісну систему, що підтримує розвиток компетенцій у технічній галузі.",
  activitiesTitle: "Поточні ініціативи",
  activitiesLead:
    "Розвиваємо проєкт через конкретні впровадження та співпрацю з галузевими партнерами:",
  activitiesItems: [
    "запуск програми сертифікації AWS CWI у Польщі",
    "розвиток Центру компетенцій в Акселераторі KSSENON (KSSE)",
    "організація галузевих подій у рамках ініціативи HeatUp.pro",
    "розвиток застосунку FlexWelder і цифрового професійного профілю",
  ],
  activitiesNote:
    "Ці активності — частина побудови цілісної системи для розвитку технічних компетенцій. Проєкт розгортається поетапно — від пілотних впроваджень до національного й європейського масштабу.",
  mapTitle: "Наша зона охоплення",
  mapLead:
    "Головний офіс у Жорах — з доступом до ключових хабів і авіаційних сполучень у Центральній Європі.",
  collabTitle: "Співпраця",
  collabBody:
    "Співпрацюємо з галузевими партнерами, інституціями та організаціями, що відповідають за розвиток стандартів якості та компетенцій.",
  summaryTitle: "Підсумок",
  summaryBody:
    "FlexWelder створює інструменти, що спрощують презентацію та перевірку компетенцій у зварювальній галузі. Ми поєднуємо технології, сертифікацію та практику в одній цілісній системі.",
};

const ru: AboutContent = {
  kicker: "О нас",
  h1: "Цифровые решения для сварочной отрасли",
  lead: "FlexWelder создаёт инструменты и услуги, которые упорядочивают компетенции, сертификацию и профессиональное развитие в технической отрасли.",
  whoTitle: "Кто мы",
  whoBody:
    "FlexWelder — проект, который развивает FlexWelder Hub. Его цель — упорядочить и упростить управление компетенциями в сварочной отрасли. Мы создаём решения, которые соединяют технологии с реальными потребностями рынка — от специалиста до промышленных компаний.",
  whatTitle: "Что мы делаем",
  whatItems: [
    {
      title: "Приложение FlexWelder",
      body: "Развиваем мобильный инструмент для создания цифрового профессионального профиля. Пользователь управляет сертификатами, опытом и портфолио в одном месте.",
    },
    {
      title: "Сертификация и стандарты",
      body: "Поддерживаем доступ к сертификации по международным стандартам и развитие компетенций, востребованных промышленностью.",
    },
    {
      title: "События и сообщество",
      body: "Организуем отраслевые события (HeatUp.pro), объединяющие практику, обучение и обмен опытом.",
    },
  ],
  forTitle: "Для кого",
  forItems: [
    {
      title: "Специалисты",
      body: "Сварщики, операторы, техники — инструменты для управления компетенциями и профессионального роста.",
    },
    {
      title: "Промышленные компании",
      body: "Более быстрая проверка квалификаций и доступ к структурированным данным о компетенциях.",
    },
    {
      title: "Образование и институции",
      body: "Поддержка в адаптации обучения к реальным требованиям рынка.",
    },
  ],
  approachTitle: "Наш подход",
  approachBody:
    "Мы фокусируемся на практичных решениях. Упрощаем процессы, которые до сих пор были разрознены — управление сертификатами, проверка компетенций, презентация профессионального опыта.",
  directionTitle: "Направление развития",
  directionLead: "Мы строим экосистему, объединяющую:",
  directionItems: [
    "цифровой профессиональный профиль",
    "сертификацию на основе международных стандартов",
    "события и отраслевое сообщество",
  ],
  directionTagline:
    "Наша цель — создать целостную систему, поддерживающую развитие компетенций в технической отрасли.",
  activitiesTitle: "Текущие инициативы",
  activitiesLead:
    "Развиваем проект через конкретные внедрения и сотрудничество с отраслевыми партнёрами:",
  activitiesItems: [
    "запуск программы сертификации AWS CWI в Польше",
    "развитие Центра компетенций в Акселераторе KSSENON (KSSE)",
    "организация отраслевых событий в рамках инициативы HeatUp.pro",
    "развитие приложения FlexWelder и цифрового профессионального профиля",
  ],
  activitiesNote:
    "Эти активности — часть построения целостной системы развития технических компетенций. Проект развёртывается поэтапно — от пилотов до национального и европейского масштаба.",
  mapTitle: "Наша география",
  mapLead:
    "Головной офис в Жорах — с доступом к ключевым хабам и авиасообщению в Центральной Европе.",
  collabTitle: "Сотрудничество",
  collabBody:
    "Сотрудничаем с отраслевыми партнёрами, институциями и организациями, отвечающими за развитие стандартов качества и компетенций.",
  summaryTitle: "Итог",
  summaryBody:
    "FlexWelder создаёт инструменты, упрощающие презентацию и проверку компетенций в сварочной отрасли. Соединяем технологии, сертификацию и практику в одной целостной системе.",
};

export const aboutContent: Partial<Record<Locale, AboutContent>> = {
  pl,
  en,
  de,
  fr,
  es,
  it,
  nl,
  uk,
  ru,
};
