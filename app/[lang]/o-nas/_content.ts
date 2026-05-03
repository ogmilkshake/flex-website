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
    "Nasze Centrum Szkoleniowe w Żorach — z dostępem do kluczowych ośrodków i połączeń lotniczych w Europie Środkowej.",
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
    "Our Training Center in Żory — with access to key hubs and air connections across Central Europe.",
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
    "Unser Schulungszentrum in Żory — mit Zugang zu wichtigen Drehkreuzen und Flugverbindungen in Mitteleuropa.",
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
    "Notre centre de formation à Żory — avec accès aux principaux pôles et liaisons aériennes en Europe centrale.",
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
    "Nuestro centro de formación en Żory — con acceso a los principales centros y conexiones aéreas en Europa Central.",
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
    "Il nostro centro di formazione a Żory — con accesso ai principali hub e collegamenti aerei nell'Europa centrale.",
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
    "Ons opleidingscentrum in Żory — met toegang tot belangrijke knooppunten en luchtverbindingen in Centraal-Europa.",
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
    "Наш навчальний центр у Жорах — з доступом до ключових хабів і авіаційних сполучень у Центральній Європі.",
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
    "Наш учебный центр в Жорах — с доступом к ключевым хабам и авиасообщению в Центральной Европе.",
  collabTitle: "Сотрудничество",
  collabBody:
    "Сотрудничаем с отраслевыми партнёрами, институциями и организациями, отвечающими за развитие стандартов качества и компетенций.",
  summaryTitle: "Итог",
  summaryBody:
    "FlexWelder создаёт инструменты, упрощающие презентацию и проверку компетенций в сварочной отрасли. Соединяем технологии, сертификацию и практику в одной целостной системе.",
};

const pt: AboutContent = {
  kicker: "Sobre nós",
  h1: "Soluções digitais para o setor da soldadura",
  lead: "A FlexWelder desenvolve ferramentas e serviços que organizam competências, certificação e desenvolvimento profissional no setor técnico.",
  whoTitle: "Quem somos",
  whoBody:
    "A FlexWelder é um projeto desenvolvido pela FlexWelder Hub, com o objetivo de organizar e simplificar a gestão de competências no setor da soldadura. Criamos soluções que combinam tecnologia com as necessidades reais do mercado — desde o nível de especialista até às exigências das empresas industriais.",
  whatTitle: "O que fazemos",
  whatItems: [
    {
      title: "Aplicação FlexWelder",
      body: "Desenvolvemos uma ferramenta móvel que permite criar um perfil profissional digital. O utilizador pode gerir certificados, experiência e portefólio num só lugar.",
    },
    {
      title: "Certificação e normas",
      body: "Apoiamos o acesso à certificação alinhada com normas internacionais e o desenvolvimento das competências exigidas pela indústria.",
    },
    {
      title: "Eventos e comunidade",
      body: "Organizamos eventos do setor (HeatUp.pro) que reúnem prática, educação e partilha de experiência.",
    },
  ],
  forTitle: "Para quem",
  forItems: [
    {
      title: "Especialistas",
      body: "Soldadores, operadores, técnicos — ferramentas para a gestão de competências e o desenvolvimento profissional.",
    },
    {
      title: "Empresas industriais",
      body: "Verificação mais rápida de qualificações e acesso a dados estruturados sobre competências.",
    },
    {
      title: "Educação e instituições",
      body: "Apoio na adequação da formação às exigências reais do mercado.",
    },
  ],
  approachTitle: "A nossa abordagem",
  approachBody:
    "Centramo-nos em soluções práticas. Simplificamos processos que até agora estavam fragmentados — como a gestão de certificados, a verificação de competências e a apresentação da experiência profissional.",
  directionTitle: "Direção de desenvolvimento",
  directionLead: "Estamos a construir um ecossistema que integra:",
  directionItems: [
    "perfil profissional digital",
    "certificação baseada em normas internacionais",
    "eventos e comunidade do setor",
  ],
  directionTagline:
    "O nosso objetivo é criar um sistema coerente que apoie o desenvolvimento de competências no setor técnico.",
  activitiesTitle: "Iniciativas atuais",
  activitiesLead:
    "Desenvolvemos o projeto através de implementações concretas e parcerias com agentes do setor:",
  activitiesItems: [
    "lançamento do programa de certificação AWS CWI na Polónia",
    "desenvolvimento do Centro de Competências no Acelerador KSSENON (KSSE)",
    "organização de eventos do setor no âmbito da iniciativa HeatUp.pro",
    "desenvolvimento da aplicação FlexWelder e do perfil profissional digital",
  ],
  activitiesNote:
    "Estas atividades fazem parte da construção de um sistema coerente que apoia o desenvolvimento de competências no setor técnico. O projeto avança por fases — desde implementações-piloto até à escala nacional e europeia.",
  mapTitle: "O nosso alcance",
  mapLead:
    "O nosso centro de formação em Żory — com acesso aos principais polos e ligações aéreas na Europa Central.",
  collabTitle: "Colaboração",
  collabBody:
    "Trabalhamos com parceiros do setor, instituições e organizações responsáveis pelo desenvolvimento de normas de qualidade e competências.",
  summaryTitle: "Resumo",
  summaryBody:
    "A FlexWelder desenvolve ferramentas que simplificam a forma como as competências são apresentadas e verificadas no setor da soldadura. Reunimos tecnologia, certificação e prática num sistema coerente.",
};

const sv: AboutContent = {
  kicker: "Om oss",
  h1: "Digitala lösningar för svetsbranschen",
  lead: "FlexWelder utvecklar verktyg och tjänster som strukturerar kompetenser, certifiering och yrkesutveckling inom den tekniska branschen.",
  whoTitle: "Vilka vi är",
  whoBody:
    "FlexWelder är ett projekt som utvecklas av FlexWelder Hub, med syftet att strukturera och förenkla kompetenshanteringen inom svetsbranschen. Vi bygger lösningar som kopplar teknik till verkliga marknadsbehov — från enskilda specialister till industriföretagens krav.",
  whatTitle: "Vad vi gör",
  whatItems: [
    {
      title: "FlexWelder-appen",
      body: "Vi utvecklar ett mobilt verktyg som gör det möjligt att skapa en digital yrkesprofil. Användaren kan hantera certifikat, erfarenhet och portfölj på ett ställe.",
    },
    {
      title: "Certifiering och standarder",
      body: "Vi stöder tillgång till certifiering enligt internationella standarder och utvecklingen av kompetenser som branschen kräver.",
    },
    {
      title: "Evenemang och community",
      body: "Vi anordnar branschevent (HeatUp.pro) som kombinerar praktik, utbildning och erfarenhetsutbyte.",
    },
  ],
  forTitle: "För vem",
  forItems: [
    {
      title: "Specialister",
      body: "Svetsare, operatörer, tekniker — verktyg för kompetenshantering och yrkesutveckling.",
    },
    {
      title: "Industriföretag",
      body: "Snabbare verifiering av kvalifikationer och tillgång till strukturerade kompetensdata.",
    },
    {
      title: "Utbildning och institutioner",
      body: "Stöd för att anpassa utbildningen till marknadens verkliga krav.",
    },
  ],
  approachTitle: "Vårt synsätt",
  approachBody:
    "Vi fokuserar på praktiska lösningar. Vi förenklar processer som hittills varit fragmenterade — såsom hantering av certifikat, kompetensverifiering och presentation av yrkeserfarenhet.",
  directionTitle: "Utvecklingsriktning",
  directionLead: "Vi bygger ett ekosystem som kombinerar:",
  directionItems: [
    "digital yrkesprofil",
    "certifiering baserad på internationella standarder",
    "evenemang och branschmiljö",
  ],
  directionTagline:
    "Vårt mål är att skapa ett sammanhållet system som stöder utvecklingen av kompetenser inom den tekniska branschen.",
  activitiesTitle: "Aktuella initiativ",
  activitiesLead:
    "Vi utvecklar projektet genom konkreta implementeringar och samarbeten med branschens aktörer:",
  activitiesItems: [
    "lansering av AWS CWI-certifieringsprogrammet i Polen",
    "utveckling av Kompetenscentrum vid KSSENON (KSSE) Accelerator",
    "anordnande av branschevent inom initiativet HeatUp.pro",
    "utveckling av FlexWelder-appen och den digitala yrkesprofilen",
  ],
  activitiesNote:
    "Dessa aktiviteter är en del av byggandet av ett sammanhållet system som stöder utvecklingen av kompetenser inom den tekniska branschen. Projektet rullas ut i etapper — från pilotinstallationer till nationell och europeisk skala.",
  mapTitle: "Vår räckvidd",
  mapLead:
    "Vårt utbildningscenter i Żory — med tillgång till viktiga knutpunkter och flygförbindelser i Centraleuropa.",
  collabTitle: "Samarbete",
  collabBody:
    "Vi samarbetar med branschpartners, institutioner och organisationer som ansvarar för utvecklingen av kvalitets- och kompetensstandarder.",
  summaryTitle: "Sammanfattning",
  summaryBody:
    "FlexWelder utvecklar verktyg som förenklar hur kompetenser presenteras och verifieras inom svetsbranschen. Vi förenar teknik, certifiering och praktik i ett sammanhållet system.",
};

const cs: AboutContent = {
  kicker: "O nás",
  h1: "Digitální řešení pro svářečský průmysl",
  lead: "FlexWelder vyvíjí nástroje a služby, které strukturují kompetence, certifikaci a profesní rozvoj v technickém oboru.",
  whoTitle: "Kdo jsme",
  whoBody:
    "FlexWelder je projekt, který rozvíjí FlexWelder Hub. Jeho cílem je uspořádat a zjednodušit správu kompetencí ve svářečském průmyslu. Vytváříme řešení, která propojují technologie s reálnými potřebami trhu — od úrovně specialisty po požadavky průmyslových firem.",
  whatTitle: "Co děláme",
  whatItems: [
    {
      title: "Aplikace FlexWelder",
      body: "Vyvíjíme mobilní nástroj umožňující vytvořit digitální profesní profil. Uživatel může spravovat certifikáty, zkušenosti a portfolio na jednom místě.",
    },
    {
      title: "Certifikace a standardy",
      body: "Podporujeme přístup k certifikaci podle mezinárodních standardů a rozvoj kompetencí požadovaných v průmyslu.",
    },
    {
      title: "Akce a komunita",
      body: "Pořádáme oborové akce (HeatUp.pro), které propojují praxi, vzdělávání a sdílení zkušeností.",
    },
  ],
  forTitle: "Pro koho",
  forItems: [
    {
      title: "Specialisté",
      body: "Svářeči, operátoři, technici — nástroje pro správu kompetencí a profesní růst.",
    },
    {
      title: "Průmyslové firmy",
      body: "Rychlejší ověřování kvalifikací a přístup ke strukturovaným datům o kompetencích.",
    },
    {
      title: "Vzdělávání a instituce",
      body: "Podpora při sladění vzdělávání s reálnými požadavky trhu.",
    },
  ],
  approachTitle: "Náš přístup",
  approachBody:
    "Zaměřujeme se na praktická řešení. Zjednodušujeme procesy, které byly dosud roztříštěné — jako správa certifikátů, ověřování kompetencí či prezentace odborné praxe.",
  directionTitle: "Směr rozvoje",
  directionLead: "Budujeme ekosystém, který spojuje:",
  directionItems: [
    "digitální profesní profil",
    "certifikaci založenou na mezinárodních standardech",
    "akce a oborovou komunitu",
  ],
  directionTagline:
    "Naším cílem je vytvořit ucelený systém podporující rozvoj kompetencí v technickém oboru.",
  activitiesTitle: "Aktuální iniciativy",
  activitiesLead:
    "Projekt rozvíjíme prostřednictvím konkrétních realizací a partnerství s aktéry oboru:",
  activitiesItems: [
    "spuštění certifikačního programu AWS CWI v Polsku",
    "rozvoj Centra kompetencí v Akcelerátoru KSSENON (KSSE)",
    "pořádání oborových akcí v rámci iniciativy HeatUp.pro",
    "vývoj aplikace FlexWelder a digitálního profesního profilu",
  ],
  activitiesNote:
    "Tyto aktivity jsou součástí budování uceleného systému podporujícího rozvoj kompetencí v technickém oboru. Projekt je rozvíjen postupně — od pilotních nasazení až po škálování na národní a evropské úrovni.",
  mapTitle: "Náš dosah",
  mapLead:
    "Naše školicí středisko v Żorách — s přístupem ke klíčovým uzlům a leteckým spojením ve střední Evropě.",
  collabTitle: "Spolupráce",
  collabBody:
    "Spolupracujeme s oborovými partnery, institucemi a organizacemi odpovědnými za rozvoj standardů kvality a kompetencí.",
  summaryTitle: "Shrnutí",
  summaryBody:
    "FlexWelder vyvíjí nástroje, které zjednodušují prezentaci a ověřování kompetencí ve svářečském oboru. Spojujeme technologii, certifikaci a praxi do jednoho uceleného systému.",
};

const hu: AboutContent = {
  kicker: "Rólunk",
  h1: "Digitális megoldások a hegesztőiparnak",
  lead: "A FlexWelder olyan eszközöket és szolgáltatásokat fejleszt, amelyek rendszerezik a kompetenciákat, a tanúsítást és a szakmai fejlődést a műszaki ágazatban.",
  whoTitle: "Kik vagyunk",
  whoBody:
    "A FlexWelder a FlexWelder Hub által fejlesztett projekt, amelynek célja a hegesztőiparban a kompetenciák kezelésének rendszerezése és egyszerűsítése. Olyan megoldásokat építünk, amelyek a technológiát a piac valódi igényeivel kapcsolják össze — a szakemberek szintjétől az ipari vállalatok elvárásaiig.",
  whatTitle: "Mit csinálunk",
  whatItems: [
    {
      title: "FlexWelder alkalmazás",
      body: "Mobil eszközt fejlesztünk, amely lehetővé teszi a digitális szakmai profil létrehozását. A felhasználó egy helyen kezelheti a tanúsítványokat, a tapasztalatot és a portfóliót.",
    },
    {
      title: "Tanúsítás és szabványok",
      body: "Támogatjuk a nemzetközi szabványoknak megfelelő tanúsításhoz való hozzáférést és az iparban szükséges kompetenciák fejlesztését.",
    },
    {
      title: "Események és közösség",
      body: "Iparági eseményeket szervezünk (HeatUp.pro), amelyek összekapcsolják a gyakorlatot, az oktatást és a tapasztalatcserét.",
    },
  ],
  forTitle: "Kinek szól",
  forItems: [
    {
      title: "Szakemberek",
      body: "Hegesztők, operátorok, technikusok — kompetenciakezelési és szakmai fejlődési eszközök.",
    },
    {
      title: "Ipari vállalatok",
      body: "A képesítések gyorsabb ellenőrzése és hozzáférés a kompetenciákról szóló strukturált adatokhoz.",
    },
    {
      title: "Oktatás és intézmények",
      body: "Támogatás az oktatásnak a piac valós követelményeihez való igazításában.",
    },
  ],
  approachTitle: "Megközelítésünk",
  approachBody:
    "Gyakorlati megoldásokra összpontosítunk. Egyszerűsítjük az eddig széttagolt folyamatokat — a tanúsítványok kezelését, a kompetenciák ellenőrzését vagy a szakmai tapasztalat bemutatását.",
  directionTitle: "Fejlesztési irány",
  directionLead: "Olyan ökoszisztémát építünk, amely összekapcsolja:",
  directionItems: [
    "a digitális szakmai profilt",
    "a nemzetközi szabványokon alapuló tanúsítást",
    "az eseményeket és az iparági közösséget",
  ],
  directionTagline:
    "Célunk egy egységes rendszer létrehozása, amely támogatja a kompetenciák fejlődését a műszaki ágazatban.",
  activitiesTitle: "Aktuális kezdeményezések",
  activitiesLead:
    "A projektet konkrét megvalósítások és iparági partnerekkel való együttműködés révén fejlesztjük:",
  activitiesItems: [
    "az AWS CWI tanúsítási program elindítása Lengyelországban",
    "a Kompetenciaközpont fejlesztése a KSSENON (KSSE) Akcelerátorban",
    "iparági események szervezése a HeatUp.pro kezdeményezés keretében",
    "a FlexWelder alkalmazás és a digitális szakmai profil fejlesztése",
  ],
  activitiesNote:
    "Ezek a tevékenységek egy egységes rendszer kiépítésének részei, amely támogatja a kompetenciák fejlődését a műszaki ágazatban. A projekt szakaszosan fejlődik — a pilot bevezetésektől az országos és európai szintű skálázásig.",
  mapTitle: "Hatókörünk",
  mapLead:
    "Képzési központunk Żoryban — hozzáféréssel Közép-Európa kulcsfontosságú csomópontjaihoz és légi összeköttetéseihez.",
  collabTitle: "Együttműködés",
  collabBody:
    "Iparági partnerekkel, intézményekkel és a minőségi és kompetenciaszabványok fejlesztéséért felelős szervezetekkel működünk együtt.",
  summaryTitle: "Összegzés",
  summaryBody:
    "A FlexWelder olyan eszközöket fejleszt, amelyek egyszerűsítik a kompetenciák bemutatását és ellenőrzését a hegesztőiparban. A technológiát, a tanúsítást és a gyakorlatot egyetlen egységes rendszerben egyesítjük.",
};

const tr: AboutContent = {
  kicker: "Hakkımızda",
  h1: "Kaynak sektörü için dijital çözümler",
  lead: "FlexWelder, teknik sektörde yetkinlikleri, sertifikasyonu ve mesleki gelişimi düzenleyen araçlar ve hizmetler geliştirir.",
  whoTitle: "Biz kimiz",
  whoBody:
    "FlexWelder, kaynak sektöründe yetkinlik yönetimini düzenlemeyi ve basitleştirmeyi amaçlayan, FlexWelder Hub tarafından geliştirilen bir projedir. Teknolojiyi gerçek pazar ihtiyaçlarıyla birleştiren çözümler üretiyoruz — bireysel uzmanlardan endüstriyel şirketlerin gereksinimlerine kadar.",
  whatTitle: "Ne yapıyoruz",
  whatItems: [
    {
      title: "FlexWelder uygulaması",
      body: "Dijital mesleki profil oluşturmayı sağlayan bir mobil araç geliştiriyoruz. Kullanıcı sertifikaları, deneyimleri ve portföyü tek yerden yönetebilir.",
    },
    {
      title: "Sertifikasyon ve standartlar",
      body: "Uluslararası standartlara uygun sertifikasyona erişimi ve sektörde gereken yetkinliklerin gelişimini destekliyoruz.",
    },
    {
      title: "Etkinlikler ve topluluk",
      body: "Uygulamayı, eğitimi ve deneyim paylaşımını bir araya getiren sektör etkinlikleri (HeatUp.pro) düzenliyoruz.",
    },
  ],
  forTitle: "Kimler için",
  forItems: [
    {
      title: "Uzmanlar",
      body: "Kaynakçılar, operatörler, teknisyenler — yetkinlik yönetimi ve mesleki gelişim araçları.",
    },
    {
      title: "Endüstriyel şirketler",
      body: "Yeterliliklerin daha hızlı doğrulanması ve yetkinlikler hakkında yapılandırılmış verilere erişim.",
    },
    {
      title: "Eğitim ve kurumlar",
      body: "Eğitimin gerçek pazar gereksinimlerine uyumlanmasında destek.",
    },
  ],
  approachTitle: "Yaklaşımımız",
  approachBody:
    "Pratik çözümlere odaklanıyoruz. Şimdiye kadar dağınık olan süreçleri — sertifika yönetimi, yetkinlik doğrulama veya mesleki deneyim sunumu gibi — basitleştiriyoruz.",
  directionTitle: "Gelişim yönü",
  directionLead: "Şunları birleştiren bir ekosistem inşa ediyoruz:",
  directionItems: [
    "dijital mesleki profil",
    "uluslararası standartlara dayalı sertifikasyon",
    "etkinlikler ve sektör topluluğu",
  ],
  directionTagline:
    "Amacımız, teknik sektörde yetkinliklerin gelişimini destekleyen bütünleşik bir sistem oluşturmaktır.",
  activitiesTitle: "Güncel girişimler",
  activitiesLead:
    "Projeyi somut uygulamalar ve sektör paydaşlarıyla iş birliği yoluyla geliştiriyoruz:",
  activitiesItems: [
    "Polonya'da AWS CWI sertifikasyon programının başlatılması",
    "KSSENON (KSSE) Hızlandırıcısında Yetkinlik Merkezinin geliştirilmesi",
    "HeatUp.pro girişimi kapsamında sektör etkinliklerinin düzenlenmesi",
    "FlexWelder uygulamasının ve dijital mesleki profilin geliştirilmesi",
  ],
  activitiesNote:
    "Bu faaliyetler, teknik sektörde yetkinliklerin gelişimini destekleyen bütünleşik bir sistem kurmanın bir parçasıdır. Proje aşamalı olarak yürütülmektedir — pilot uygulamalardan ulusal ve Avrupa ölçeğine kadar.",
  mapTitle: "Erişim alanımız",
  mapLead:
    "Żory'deki eğitim merkezimiz — Orta Avrupa'daki kilit merkezlere ve hava bağlantılarına erişimle.",
  collabTitle: "İş birliği",
  collabBody:
    "Sektör ortakları, kurumlar ve kalite ile yetkinlik standartlarının geliştirilmesinden sorumlu kuruluşlarla iş birliği yapıyoruz.",
  summaryTitle: "Özet",
  summaryBody:
    "FlexWelder, kaynak sektöründe yetkinliklerin sunulma ve doğrulanma şeklini basitleştiren araçlar geliştirir. Teknoloji, sertifikasyon ve uygulamayı tek bir bütünleşik sistemde bir araya getiriyoruz.",
};

const ar: AboutContent = {
  kicker: "من نحن",
  h1: "حلول رقمية لقطاع اللحام",
  lead: "تطور FlexWelder أدوات وخدمات تنظّم الكفاءات والاعتماد والتطوير المهني في القطاع التقني.",
  whoTitle: "من نحن",
  whoBody:
    "FlexWelder مشروع تطوّره FlexWelder Hub، يهدف إلى تنظيم وتبسيط إدارة الكفاءات في قطاع اللحام. نبني حلولاً تجمع بين التقنية واحتياجات السوق الحقيقية — من مستوى الأخصائي إلى متطلبات الشركات الصناعية.",
  whatTitle: "ما نقوم به",
  whatItems: [
    {
      title: "تطبيق FlexWelder",
      body: "نطوّر أداة محمولة تتيح إنشاء ملف مهني رقمي. يمكن للمستخدم إدارة الشهادات والخبرات وملف الأعمال في مكان واحد.",
    },
    {
      title: "الاعتماد والمعايير",
      body: "ندعم الوصول إلى الاعتماد المتوافق مع المعايير الدولية وتطوير الكفاءات المطلوبة في الصناعة.",
    },
    {
      title: "الفعاليات والمجتمع",
      body: "ننظم فعاليات قطاعية (HeatUp.pro) تجمع بين الممارسة والتعليم وتبادل الخبرات.",
    },
  ],
  forTitle: "لمن",
  forItems: [
    {
      title: "المتخصصون",
      body: "اللحامون والمشغلون والفنيون — أدوات لإدارة الكفاءات والنمو المهني.",
    },
    {
      title: "الشركات الصناعية",
      body: "تحقق أسرع من المؤهلات والوصول إلى بيانات منظّمة عن الكفاءات.",
    },
    {
      title: "التعليم والمؤسسات",
      body: "دعم في مواءمة التعليم مع متطلبات السوق الفعلية.",
    },
  ],
  approachTitle: "نهجنا",
  approachBody:
    "نركز على الحلول العملية. نبسّط العمليات التي كانت مجزّأة — مثل إدارة الشهادات والتحقق من الكفاءات وعرض الخبرة المهنية.",
  directionTitle: "اتجاه التطوير",
  directionLead: "نبني منظومة تجمع بين:",
  directionItems: [
    "ملف مهني رقمي",
    "اعتماد قائم على المعايير الدولية",
    "فعاليات ومجتمع قطاعي",
  ],
  directionTagline:
    "هدفنا إنشاء نظام متكامل يدعم تطوير الكفاءات في القطاع التقني.",
  activitiesTitle: "المبادرات الحالية",
  activitiesLead:
    "نطوّر المشروع من خلال تطبيقات ملموسة وشراكات مع الفاعلين في القطاع:",
  activitiesItems: [
    "إطلاق برنامج اعتماد AWS CWI في بولندا",
    "تطوير مركز الكفاءات في مسرّع KSSENON (KSSE)",
    "تنظيم فعاليات قطاعية ضمن مبادرة HeatUp.pro",
    "تطوير تطبيق FlexWelder والملف المهني الرقمي",
  ],
  activitiesNote:
    "هذه الأنشطة جزء من بناء نظام متكامل يدعم تطوير الكفاءات في القطاع التقني. يُطوَّر المشروع على مراحل — من عمليات التجريب إلى التوسع على المستويين الوطني والأوروبي.",
  mapTitle: "نطاقنا",
  mapLead:
    "مركز التدريب لدينا في جوري — مع وصول إلى المحاور الرئيسية والروابط الجوية في وسط أوروبا.",
  collabTitle: "التعاون",
  collabBody:
    "نتعاون مع شركاء القطاع والمؤسسات والمنظمات المسؤولة عن تطوير معايير الجودة والكفاءات.",
  summaryTitle: "الخلاصة",
  summaryBody:
    "تطوّر FlexWelder أدوات تبسّط طريقة عرض الكفاءات والتحقق منها في قطاع اللحام. نجمع التقنية والاعتماد والممارسة في نظام واحد متكامل.",
};

const zh: AboutContent = {
  kicker: "关于我们",
  h1: "面向焊接行业的数字化解决方案",
  lead: "FlexWelder 致力于开发工具和服务，规范技术行业的能力、认证与职业发展。",
  whoTitle: "我们是谁",
  whoBody:
    "FlexWelder 是由 FlexWelder Hub 开发的项目，旨在规范并简化焊接行业的能力管理。我们打造将技术与真实市场需求相结合的解决方案——从专业人员到工业企业的需求。",
  whatTitle: "我们做什么",
  whatItems: [
    {
      title: "FlexWelder 应用",
      body: "我们开发一款移动工具，帮助用户建立数字化职业档案。可在一处管理证书、经验与作品集。",
    },
    {
      title: "认证与标准",
      body: "我们支持获得符合国际标准的认证，以及行业所需能力的发展。",
    },
    {
      title: "活动与社区",
      body: "我们举办行业活动（HeatUp.pro），将实践、教育与经验分享融为一体。",
    },
  ],
  forTitle: "面向人群",
  forItems: [
    {
      title: "专业人员",
      body: "焊工、操作员、技术员——能力管理与职业发展工具。",
    },
    {
      title: "工业企业",
      body: "更快的资质核验，并可获取结构化的能力数据。",
    },
    {
      title: "教育与机构",
      body: "支持教育与真实市场需求的对接。",
    },
  ],
  approachTitle: "我们的方法",
  approachBody:
    "我们专注于切实可行的解决方案。简化此前分散的流程——如证书管理、能力核验与职业经验展示。",
  directionTitle: "发展方向",
  directionLead: "我们正在构建一个生态系统，整合：",
  directionItems: [
    "数字化职业档案",
    "基于国际标准的认证",
    "行业活动与社区",
  ],
  directionTagline:
    "我们的目标是建立一个连贯的系统，支持技术行业能力的发展。",
  activitiesTitle: "当前举措",
  activitiesLead:
    "我们通过具体落地与行业伙伴合作推进项目：",
  activitiesItems: [
    "在波兰启动 AWS CWI 认证项目",
    "在 KSSENON (KSSE) 加速器中发展能力中心",
    "在 HeatUp.pro 倡议下举办行业活动",
    "持续开发 FlexWelder 应用与数字化职业档案",
  ],
  activitiesNote:
    "这些活动是构建支持技术行业能力发展的连贯系统的一部分。项目分阶段推进——从试点部署到国家及欧洲范围的扩展。",
  mapTitle: "我们的覆盖",
  mapLead:
    "我们位于热雷（Żory）的培训中心——可便捷连接中欧关键枢纽与航空网络。",
  collabTitle: "合作",
  collabBody:
    "我们与行业伙伴、机构以及负责制定质量与能力标准的组织合作。",
  summaryTitle: "总结",
  summaryBody:
    "FlexWelder 开发的工具简化了焊接行业能力的呈现与核验。我们将技术、认证与实践融合为一个连贯系统。",
};

const hi: AboutContent = {
  kicker: "हमारे बारे में",
  h1: "वेल्डिंग उद्योग के लिए डिजिटल समाधान",
  lead: "FlexWelder ऐसे उपकरण और सेवाएँ बनाता है जो तकनीकी उद्योग में कौशल, प्रमाणन और पेशेवर विकास को व्यवस्थित करते हैं।",
  whoTitle: "हम कौन हैं",
  whoBody:
    "FlexWelder, FlexWelder Hub द्वारा विकसित एक परियोजना है, जिसका उद्देश्य वेल्डिंग उद्योग में कौशल प्रबंधन को व्यवस्थित और सरल बनाना है। हम ऐसे समाधान तैयार करते हैं जो प्रौद्योगिकी को बाज़ार की वास्तविक ज़रूरतों से जोड़ते हैं — विशेषज्ञ स्तर से लेकर औद्योगिक कंपनियों की आवश्यकताओं तक।",
  whatTitle: "हम क्या करते हैं",
  whatItems: [
    {
      title: "FlexWelder ऐप",
      body: "हम एक मोबाइल टूल विकसित कर रहे हैं जो डिजिटल पेशेवर प्रोफ़ाइल बनाने की सुविधा देता है। उपयोगकर्ता प्रमाणपत्र, अनुभव और पोर्टफोलियो एक ही जगह प्रबंधित कर सकते हैं।",
    },
    {
      title: "प्रमाणन और मानक",
      body: "हम अंतरराष्ट्रीय मानकों के अनुरूप प्रमाणन तक पहुँच और उद्योग में आवश्यक कौशलों के विकास का समर्थन करते हैं।",
    },
    {
      title: "आयोजन और समुदाय",
      body: "हम उद्योग आयोजन (HeatUp.pro) करते हैं जो अभ्यास, शिक्षा और अनुभव-साझाकरण को एक साथ लाते हैं।",
    },
  ],
  forTitle: "किसके लिए",
  forItems: [
    {
      title: "विशेषज्ञ",
      body: "वेल्डर, ऑपरेटर, तकनीशियन — कौशल प्रबंधन और पेशेवर विकास के उपकरण।",
    },
    {
      title: "औद्योगिक कंपनियाँ",
      body: "योग्यताओं की तेज़ पुष्टि और कौशलों के बारे में संरचित डेटा तक पहुँच।",
    },
    {
      title: "शिक्षा और संस्थान",
      body: "शिक्षा को बाज़ार की वास्तविक आवश्यकताओं के अनुरूप ढालने में सहायता।",
    },
  ],
  approachTitle: "हमारा दृष्टिकोण",
  approachBody:
    "हम व्यावहारिक समाधानों पर ध्यान केंद्रित करते हैं। हम उन प्रक्रियाओं को सरल बनाते हैं जो अब तक बिखरी हुई थीं — जैसे प्रमाणपत्रों का प्रबंधन, कौशल सत्यापन और पेशेवर अनुभव की प्रस्तुति।",
  directionTitle: "विकास की दिशा",
  directionLead: "हम एक ऐसा पारिस्थितिकी तंत्र बना रहे हैं जो जोड़ता है:",
  directionItems: [
    "डिजिटल पेशेवर प्रोफ़ाइल",
    "अंतरराष्ट्रीय मानकों पर आधारित प्रमाणन",
    "आयोजन और उद्योग समुदाय",
  ],
  directionTagline:
    "हमारा लक्ष्य एक सुसंगत प्रणाली बनाना है जो तकनीकी उद्योग में कौशलों के विकास का समर्थन करे।",
  activitiesTitle: "वर्तमान पहलें",
  activitiesLead:
    "हम परियोजना को ठोस कार्यान्वयन और उद्योग भागीदारों के साथ साझेदारी के माध्यम से विकसित कर रहे हैं:",
  activitiesItems: [
    "पोलैंड में AWS CWI प्रमाणन कार्यक्रम का शुभारंभ",
    "KSSENON (KSSE) एक्सेलेरेटर में सक्षमता केंद्र का विकास",
    "HeatUp.pro पहल के तहत उद्योग आयोजनों का संचालन",
    "FlexWelder ऐप और डिजिटल पेशेवर प्रोफ़ाइल का विकास",
  ],
  activitiesNote:
    "ये गतिविधियाँ तकनीकी उद्योग में कौशलों के विकास का समर्थन करने वाली एक सुसंगत प्रणाली के निर्माण का हिस्सा हैं। परियोजना चरणों में आगे बढ़ती है — पायलट कार्यान्वयन से लेकर राष्ट्रीय और यूरोपीय स्तर तक के विस्तार तक।",
  mapTitle: "हमारी पहुँच",
  mapLead:
    "हमारा प्रशिक्षण केंद्र ज़ोरी (Żory) में — मध्य यूरोप के प्रमुख केंद्रों और हवाई संपर्कों तक पहुँच के साथ।",
  collabTitle: "सहयोग",
  collabBody:
    "हम उद्योग भागीदारों, संस्थानों और गुणवत्ता तथा कौशल मानकों के विकास के लिए ज़िम्मेदार संगठनों के साथ काम करते हैं।",
  summaryTitle: "सारांश",
  summaryBody:
    "FlexWelder ऐसे उपकरण विकसित करता है जो वेल्डिंग उद्योग में कौशलों की प्रस्तुति और सत्यापन को सरल बनाते हैं। हम प्रौद्योगिकी, प्रमाणन और अभ्यास को एक सुसंगत प्रणाली में जोड़ते हैं।",
};

const ne: AboutContent = {
  kicker: "हाम्रो बारेमा",
  h1: "वेल्डिङ उद्योगका लागि डिजिटल समाधान",
  lead: "FlexWelder ले प्राविधिक उद्योगमा सीप, प्रमाणीकरण र पेशागत विकासलाई व्यवस्थित गर्ने उपकरण र सेवा विकास गर्छ।",
  whoTitle: "हामी को हौं",
  whoBody:
    "FlexWelder, FlexWelder Hub द्वारा विकास गरिएको परियोजना हो, जसको उद्देश्य वेल्डिङ उद्योगमा सीप व्यवस्थापनलाई व्यवस्थित र सरल बनाउनु हो। हामी प्रविधिलाई बजारका वास्तविक आवश्यकतासँग जोड्ने समाधान निर्माण गर्छौं — विशेषज्ञ तहदेखि औद्योगिक कम्पनीहरूका आवश्यकतासम्म।",
  whatTitle: "हामी के गर्छौं",
  whatItems: [
    {
      title: "FlexWelder एप",
      body: "हामी एउटा मोबाइल उपकरण विकास गर्दैछौं जसले डिजिटल पेशागत प्रोफाइल बनाउन सक्षम बनाउँछ। प्रयोगकर्ताले प्रमाणपत्र, अनुभव र पोर्टफोलियो एकै ठाउँमा व्यवस्थापन गर्न सक्छन्।",
    },
    {
      title: "प्रमाणीकरण र मापदण्ड",
      body: "हामी अन्तर्राष्ट्रिय मापदण्ड अनुरूप प्रमाणीकरणमा पहुँच र उद्योगमा आवश्यक सीपको विकासलाई सहयोग गर्छौं।",
    },
    {
      title: "कार्यक्रम र समुदाय",
      body: "हामी उद्योग कार्यक्रम (HeatUp.pro) आयोजना गर्छौं जसले अभ्यास, शिक्षा र अनुभव साझेदारीलाई एकसाथ ल्याउँछ।",
    },
  ],
  forTitle: "कसका लागि",
  forItems: [
    {
      title: "विशेषज्ञहरू",
      body: "वेल्डर, अपरेटर, प्राविधिकहरू — सीप व्यवस्थापन र पेशागत विकासका उपकरण।",
    },
    {
      title: "औद्योगिक कम्पनीहरू",
      body: "योग्यताको छिटो प्रमाणीकरण र सीपहरूबारे संरचित तथ्याङ्कमा पहुँच।",
    },
    {
      title: "शिक्षा र संस्थाहरू",
      body: "शिक्षालाई बजारको वास्तविक आवश्यकतासँग मेल खुवाउन सहयोग।",
    },
  ],
  approachTitle: "हाम्रो दृष्टिकोण",
  approachBody:
    "हामी व्यावहारिक समाधानमा केन्द्रित छौं। अहिलेसम्म छरिएका प्रक्रियाहरू — जस्तै प्रमाणपत्र व्यवस्थापन, सीप प्रमाणीकरण र पेशागत अनुभव प्रस्तुत गर्ने — हामी सरलीकृत गर्छौं।",
  directionTitle: "विकासको दिशा",
  directionLead: "हामी यस्तो इकोसिस्टम निर्माण गर्दैछौं जसले जोड्छ:",
  directionItems: [
    "डिजिटल पेशागत प्रोफाइल",
    "अन्तर्राष्ट्रिय मापदण्डमा आधारित प्रमाणीकरण",
    "कार्यक्रम र उद्योग समुदाय",
  ],
  directionTagline:
    "हाम्रो लक्ष्य प्राविधिक उद्योगमा सीपको विकासलाई सहयोग गर्ने एकीकृत प्रणाली निर्माण गर्नु हो।",
  activitiesTitle: "हालका पहलहरू",
  activitiesLead:
    "हामी ठोस कार्यान्वयन र उद्योग साझेदारहरूसँगको सहकार्यमार्फत परियोजना विकास गर्दैछौं:",
  activitiesItems: [
    "पोल्याण्डमा AWS CWI प्रमाणीकरण कार्यक्रमको सुरुवात",
    "KSSENON (KSSE) Accelerator मा सक्षमता केन्द्रको विकास",
    "HeatUp.pro पहल अन्तर्गत उद्योग कार्यक्रम सञ्चालन",
    "FlexWelder एप र डिजिटल पेशागत प्रोफाइलको विकास",
  ],
  activitiesNote:
    "यी गतिविधिहरू प्राविधिक उद्योगमा सीपको विकासलाई सहयोग गर्ने एकीकृत प्रणाली निर्माणको हिस्सा हुन्। परियोजना चरणबद्ध रूपमा अघि बढ्छ — पाइलट कार्यान्वयनदेखि राष्ट्रिय र युरोपेली तहसम्म।",
  mapTitle: "हाम्रो पहुँच",
  mapLead:
    "हाम्रो प्रशिक्षण केन्द्र ज़ोरी (Żory) मा — मध्य युरोपका प्रमुख केन्द्र र हवाई सम्पर्कहरूमा पहुँचसहित।",
  collabTitle: "सहकार्य",
  collabBody:
    "हामी उद्योग साझेदार, संस्था र गुणस्तर तथा सक्षमताका मापदण्ड विकासका लागि जिम्मेवार संस्थाहरूसँग सहकार्य गर्छौं।",
  summaryTitle: "सारांश",
  summaryBody:
    "FlexWelder ले वेल्डिङ उद्योगमा सीप प्रस्तुति र प्रमाणीकरणलाई सरल बनाउने उपकरणहरू विकास गर्छ। हामी प्रविधि, प्रमाणीकरण र अभ्यासलाई एउटै एकीकृत प्रणालीमा जोड्छौं।",
};

const fil: AboutContent = {
  kicker: "Tungkol sa amin",
  h1: "Mga digital na solusyon para sa industriya ng welding",
  lead: "Bumubuo ang FlexWelder ng mga kasangkapan at serbisyo na nag-aayos ng kakayahan, sertipikasyon at propesyonal na pag-unlad sa teknikal na industriya.",
  whoTitle: "Sino kami",
  whoBody:
    "Ang FlexWelder ay isang proyekto na pinapaunlad ng FlexWelder Hub, na may layuning ayusin at pasimplehin ang pamamahala ng kakayahan sa industriya ng welding. Bumubuo kami ng mga solusyon na pinagsasama ang teknolohiya at totoong pangangailangan ng merkado — mula sa mga indibidwal na espesyalista hanggang sa mga pangangailangan ng mga kumpanyang pang-industriya.",
  whatTitle: "Ano ang ginagawa namin",
  whatItems: [
    {
      title: "FlexWelder app",
      body: "Bumubuo kami ng mobile na kasangkapan na nagbibigay-daan sa paggawa ng digital na propesyonal na profile. Mapamamahalaan ng gumagamit ang mga sertipiko, karanasan at portfolio sa iisang lugar.",
    },
    {
      title: "Sertipikasyon at mga pamantayan",
      body: "Sinusuportahan namin ang akses sa sertipikasyon na naaayon sa internasyonal na pamantayan at ang pag-unlad ng mga kakayahang kailangan ng industriya.",
    },
    {
      title: "Mga kaganapan at komunidad",
      body: "Nag-oorganisa kami ng mga kaganapang pang-industriya (HeatUp.pro) na nag-uugnay ng praktika, edukasyon at pagbabahaginan ng karanasan.",
    },
  ],
  forTitle: "Para kanino",
  forItems: [
    {
      title: "Mga espesyalista",
      body: "Mga welder, operator, teknisyan — mga kasangkapan para sa pamamahala ng kakayahan at propesyonal na paglago.",
    },
    {
      title: "Mga kumpanyang pang-industriya",
      body: "Mas mabilis na pagpapatunay ng kwalipikasyon at akses sa nakaayos na datos tungkol sa kakayahan.",
    },
    {
      title: "Edukasyon at mga institusyon",
      body: "Suporta sa pag-aayon ng edukasyon sa totoong pangangailangan ng merkado.",
    },
  ],
  approachTitle: "Aming diskarte",
  approachBody:
    "Nakatuon kami sa praktikal na mga solusyon. Pinapasimple namin ang mga prosesong dating nagkalat — gaya ng pamamahala ng mga sertipiko, pagpapatunay ng kakayahan at presentasyon ng propesyonal na karanasan.",
  directionTitle: "Direksyon ng pag-unlad",
  directionLead: "Nagtatayo kami ng ekosistema na nagsasama ng:",
  directionItems: [
    "digital na propesyonal na profile",
    "sertipikasyon batay sa internasyonal na pamantayan",
    "mga kaganapan at komunidad ng industriya",
  ],
  directionTagline:
    "Layunin naming lumikha ng magkakaugnay na sistema na sumusuporta sa pag-unlad ng kakayahan sa teknikal na industriya.",
  activitiesTitle: "Kasalukuyang mga inisyatiba",
  activitiesLead:
    "Pinapaunlad namin ang proyekto sa pamamagitan ng konkretong implementasyon at pakikipagtulungan sa mga kasosyo sa industriya:",
  activitiesItems: [
    "paglulunsad ng programang sertipikasyon ng AWS CWI sa Polonya",
    "pagbuo ng Sentro ng Kakayahan sa KSSENON (KSSE) Accelerator",
    "pagsasagawa ng mga kaganapang pang-industriya sa ilalim ng inisyatibang HeatUp.pro",
    "pagpapaunlad ng FlexWelder app at digital na propesyonal na profile",
  ],
  activitiesNote:
    "Bahagi ang mga gawaing ito ng pagbuo ng magkakaugnay na sistema na sumusuporta sa pag-unlad ng kakayahan sa teknikal na industriya. Patuloy na isinasagawa ang proyekto sa mga yugto — mula sa mga pilot na implementasyon hanggang sa pambansa at pang-Europa na sukat.",
  mapTitle: "Aming saklaw",
  mapLead:
    "Aming sentro ng pagsasanay sa Żory — na may akses sa mga pangunahing sentro at koneksyong panghimpapawid sa Gitnang Europa.",
  collabTitle: "Pakikipagtulungan",
  collabBody:
    "Nakikipagtulungan kami sa mga kasosyo sa industriya, mga institusyon at mga organisasyong responsable sa pagpapaunlad ng mga pamantayan ng kalidad at kakayahan.",
  summaryTitle: "Buod",
  summaryBody:
    "Bumubuo ang FlexWelder ng mga kasangkapan na nagpapasimple sa paraan ng pagpapakita at pagpapatunay ng kakayahan sa industriya ng welding. Pinagsasama namin ang teknolohiya, sertipikasyon at praktika sa iisang magkakaugnay na sistema.",
};

const sl: AboutContent = {
  kicker: "O nas",
  h1: "Digitalne rešitve za varilsko industrijo",
  lead: "FlexWelder razvija orodja in storitve, ki urejajo kompetence, certificiranje in poklicni razvoj v tehnični panogi.",
  whoTitle: "Kdo smo",
  whoBody:
    "FlexWelder je projekt, ki ga razvija FlexWelder Hub, z namenom urediti in poenostaviti upravljanje kompetenc v varilski industriji. Gradimo rešitve, ki povezujejo tehnologijo z resničnimi potrebami trga — od ravni specialista do zahtev industrijskih podjetij.",
  whatTitle: "Kaj počnemo",
  whatItems: [
    {
      title: "Aplikacija FlexWelder",
      body: "Razvijamo mobilno orodje, ki omogoča izdelavo digitalnega poklicnega profila. Uporabnik lahko na enem mestu upravlja certifikate, izkušnje in portfelj.",
    },
    {
      title: "Certificiranje in standardi",
      body: "Podpiramo dostop do certificiranja v skladu z mednarodnimi standardi in razvoj kompetenc, ki jih zahteva industrija.",
    },
    {
      title: "Dogodki in skupnost",
      body: "Organiziramo panožne dogodke (HeatUp.pro), ki povezujejo prakso, izobraževanje in izmenjavo izkušenj.",
    },
  ],
  forTitle: "Za koga",
  forItems: [
    {
      title: "Specialisti",
      body: "Varilci, operaterji, tehniki — orodja za upravljanje kompetenc in poklicno rast.",
    },
    {
      title: "Industrijska podjetja",
      body: "Hitrejše preverjanje kvalifikacij in dostop do strukturiranih podatkov o kompetencah.",
    },
    {
      title: "Izobraževanje in institucije",
      body: "Podpora pri usklajevanju izobraževanja z resničnimi zahtevami trga.",
    },
  ],
  approachTitle: "Naš pristop",
  approachBody:
    "Osredotočamo se na praktične rešitve. Poenostavljamo procese, ki so bili doslej razdrobljeni — kot so upravljanje certifikatov, preverjanje kompetenc in predstavitev poklicnih izkušenj.",
  directionTitle: "Smer razvoja",
  directionLead: "Gradimo ekosistem, ki povezuje:",
  directionItems: [
    "digitalni poklicni profil",
    "certificiranje na podlagi mednarodnih standardov",
    "dogodke in panožno skupnost",
  ],
  directionTagline:
    "Naš cilj je ustvariti enoten sistem, ki podpira razvoj kompetenc v tehnični panogi.",
  activitiesTitle: "Trenutne pobude",
  activitiesLead:
    "Projekt razvijamo s konkretnimi izvedbami in sodelovanjem s panožnimi partnerji:",
  activitiesItems: [
    "zagon programa certificiranja AWS CWI na Poljskem",
    "razvoj Centra kompetenc v Pospeševalniku KSSENON (KSSE)",
    "organizacija panožnih dogodkov v okviru pobude HeatUp.pro",
    "razvoj aplikacije FlexWelder in digitalnega poklicnega profila",
  ],
  activitiesNote:
    "Te dejavnosti so del izgradnje enotnega sistema, ki podpira razvoj kompetenc v tehnični panogi. Projekt poteka v fazah — od pilotnih izvedb do nacionalnega in evropskega merila.",
  mapTitle: "Naš doseg",
  mapLead:
    "Naš center za usposabljanje v Żorah — z dostopom do ključnih vozlišč in letalskih povezav v Srednji Evropi.",
  collabTitle: "Sodelovanje",
  collabBody:
    "Sodelujemo s panožnimi partnerji, institucijami in organizacijami, odgovornimi za razvoj standardov kakovosti in kompetenc.",
  summaryTitle: "Povzetek",
  summaryBody:
    "FlexWelder razvija orodja, ki poenostavljajo predstavitev in preverjanje kompetenc v varilski industriji. Tehnologijo, certificiranje in prakso združujemo v en sam povezan sistem.",
};

export const aboutContent: Partial<Record<Locale, AboutContent>> = {
  pl,
  en,
  de,
  fr,
  es,
  it,
  pt,
  nl,
  sv,
  cs,
  hu,
  uk,
  ru,
  tr,
  ar,
  zh,
  hi,
  ne,
  fil,
  sl,
};
