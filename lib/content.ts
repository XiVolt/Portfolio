/**
 * Tout le contenu du site, en français et en anglais.
 * Source : CV « Alternance cybersécurité 2027 » + projets réalisés.
 */

export type Locale = "fr" | "en"
export type L = Record<Locale, string>
export type LL = Record<Locale, string[]>

export const pick = <T,>(value: Record<Locale, T>, locale: Locale): T => value[locale]

/* ------------------------------------------------------------------ */
/* Identité                                                            */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Tristan Bras",
  email: "tristanbras34@gmail.com",
  phone: "07 85 40 82 49",
  phoneHref: "+33785408249",
  city: "Hénin-Beaumont (62)",
  site: "https://portfolio-tristan-bras.vercel.app",
  github: "https://github.com/XiVolt",
  linkedin: "https://www.linkedin.com/in/tristan-bras-3434a82a6/",
  voltura: "https://volturacode.fr",
  cv: "/Tristan_Bras_CV_Alternance_Cyber_2027.pdf",
  photo: "/tristan-bras.jpg",
}

export const hero = {
  status: {
    fr: "Recherche une alternance en cybersécurité · septembre 2027",
    en: "Looking for a cybersecurity apprenticeship · September 2027",
  },
  // Le titre est composé : [avant] + [mot en italique] + [après]
  title: {
    fr: ["Construire, relier,", "sécuriser", "."],
    en: ["Build, connect,", "secure", "."],
  } as Record<Locale, [string, string, string]>,
  lead: {
    fr: "Je suis Tristan Bras, 20 ans, étudiant en 3e année de BUT Informatique et technicien en alternance chez Orange. Je développe des applications, je produis des services réseau pour des entreprises, et je veux maintenant apprendre à les défendre.",
    en: "I'm Tristan Bras, 20, a third-year computer science student and apprentice technician at Orange. I build applications, I deliver network services for business customers, and now I want to learn how to defend them.",
  },
  record: [
    { k: { fr: "poste", en: "role" }, v: { fr: "Technicien service client, Orange DSCE (alternance)", en: "Customer service technician, Orange DSCE (apprentice)" } },
    { k: { fr: "formation", en: "degree" }, v: { fr: "BUT Informatique, 3e année · IUT de Lens", en: "BUT Computer Science, 3rd year · IUT de Lens" } },
    { k: { fr: "entreprise", en: "company" }, v: { fr: "Voltura Code, micro-entreprise", en: "Voltura Code, sole proprietorship" } },
    { k: { fr: "recherche", en: "seeking" }, v: { fr: "Alternance cyber · Master ou cycle ingénieur", en: "Cyber apprenticeship · Master's or engineering school" } },
    { k: { fr: "début", en: "start" }, v: { fr: "Septembre 2027", en: "September 2027" } },
    { k: { fr: "zone", en: "area" }, v: { fr: "Métropole lilloise", en: "Lille metropolitan area" } },
  ] as { k: L; v: L }[],
}

/* ------------------------------------------------------------------ */
/* La pile : de la couche physique à l'interface                        */
/* ------------------------------------------------------------------ */

export type Layer = {
  id: string
  n: string
  name: L
  skills: string[]
  proof: LL
  where: L
}

export const stack: { title: L; intro: L; security: L; securityNote: L; layers: Layer[] } = {
  title: {
    fr: "Du câble à l'interface",
    en: "From the cable to the interface",
  },
  intro: {
    fr: "On ne protège bien que ce que l'on comprend. J'ai pratiqué chaque niveau de cette pile, en entreprise, en indépendant ou à l'IUT. La sécurité est la couche qui les traverse toutes : c'est celle que je veux maîtriser.",
    en: "You can only protect what you understand. I've worked at every level of this stack, in a company, as a freelancer or at university. Security is the layer that runs through all of them, and it's the one I want to master.",
  },
  security: { fr: "Sécurité", en: "Security" },
  securityNote: {
    fr: "Transversale. Mon objectif pour septembre 2027.",
    en: "Cross-cutting. My goal for September 2027.",
  },
  layers: [
    {
      id: "interface",
      n: "06",
      name: { fr: "Interface", en: "Interface" },
      skills: ["React", "Next.js", "TypeScript", "HTML / CSS"],
      proof: {
        fr: ["Plateforme de devis et de calendrier pour un traiteur", "Ce portfolio"],
        en: ["Quote and calendar platform for a caterer", "This portfolio"],
      },
      where: { fr: "Voltura Code", en: "Voltura Code" },
    },
    {
      id: "application",
      n: "05",
      name: { fr: "Application", en: "Application" },
      skills: ["NestJS", "Node.js", "PHP / Symfony", "Java", "Python", "Lua"],
      proof: {
        fr: ["Débogage d'une authentification JWT, tests E2E Playwright", "Scripts Lua commerciaux pour serveurs FiveM"],
        en: ["Debugging a JWT authentication flow, Playwright E2E tests", "Commercial Lua scripts for FiveM servers"],
      },
      where: { fr: "IUT · Orange · Voltura Code", en: "University · Orange · Voltura Code" },
    },
    {
      id: "donnees",
      n: "04",
      name: { fr: "Données", en: "Data" },
      skills: ["SQL", "PostgreSQL", "Supabase"],
      proof: {
        fr: ["Conception et exploitation de bases relationnelles", "Back-ends Supabase pour des clients"],
        en: ["Relational database design and querying", "Supabase back-ends for clients"],
      },
      where: { fr: "IUT · Voltura Code", en: "University · Voltura Code" },
    },
    {
      id: "systeme",
      n: "03",
      name: { fr: "Système", en: "System" },
      skills: ["Linux", "Docker", "Podman", "Bash"],
      proof: {
        fr: ["Serveurs Linux : DNS (BIND), Apache, clés SSH", "Conteneurisation d'applications"],
        en: ["Linux servers: DNS (BIND), Apache, SSH keys", "Application containerisation"],
      },
      where: { fr: "IUT", en: "University" },
    },
    {
      id: "reseau",
      n: "02",
      name: { fr: "Réseau", en: "Network" },
      skills: ["Routage", "IPv4 / IPv6", "DNS", "TCP/IP"],
      proof: {
        fr: ["Production de services réseau pour des clients entreprises", "Réalisation de changes sur des services existants"],
        en: ["Delivering network services for business customers", "Carrying out changes on live services"],
      },
      where: { fr: "Orange DSCE", en: "Orange DSCE" },
    },
    {
      id: "physique",
      n: "01",
      name: { fr: "Physique", en: "Physical" },
      skills: ["Câblage", "Configuration de machines"],
      proof: {
        fr: ["Câblage et configuration de machines en salle réseau"],
        en: ["Cabling and machine configuration in a network lab"],
      },
      where: { fr: "IUT", en: "University" },
    },
  ],
}

// Termes techniques à traduire (les noms propres restent identiques).
const terms: Record<string, string> = {
  Routage: "Routing",
  Câblage: "Cabling",
  "Configuration de machines": "Machine setup",
}
export const term = (s: string, locale: Locale) => (locale === "en" ? terms[s] ?? s : s)

/* ------------------------------------------------------------------ */
/* Parcours                                                            */
/* ------------------------------------------------------------------ */

export type Job = {
  role: L
  org: string
  place: L
  period: L
  current?: boolean
  points: LL
  href?: string
}

export const experience: Job[] = [
  {
    role: { fr: "Technicien service client, en alternance", en: "Customer service technician, apprenticeship" },
    org: "Orange · DSCE",
    place: { fr: "Villeneuve-d'Ascq", en: "Villeneuve-d'Ascq, France" },
    period: { fr: "sept. 2026 — août 2027", en: "Sep 2026 — Aug 2027" },
    current: true,
    points: {
      fr: [
        "Production de services réseau pour des clients entreprises.",
        "Réalisation de changes : modification de services existants à la demande des clients.",
        "Missions de développement en parallèle de la production.",
      ],
      en: [
        "Delivering network services for business customers.",
        "Carrying out changes: modifying live services at customers' request.",
        "Development work alongside production.",
      ],
    },
  },
  {
    role: { fr: "Développeur, stage", en: "Developer, internship" },
    org: "Orange",
    place: { fr: "du 14 avril au 19 juin 2026", en: "14 April to 19 June 2026" },
    period: { fr: "avr. 2026 — juin 2026", en: "Apr 2026 — Jun 2026" },
    points: {
      fr: ["Missions de développement informatique au sein de l'entreprise."],
      en: ["Software development assignments within the company."],
    },
  },
  {
    role: { fr: "Développeur web et Lua indépendant", en: "Freelance web and Lua developer" },
    org: "Voltura Code",
    place: { fr: "micro-entreprise", en: "sole proprietorship" },
    period: { fr: "févr. 2026 — aujourd'hui", en: "Feb 2026 — present" },
    current: true,
    href: "https://volturacode.fr",
    points: {
      fr: [
        "Applications web pour des clients (Next.js, React, Supabase), du devis à la livraison.",
        "Plateforme pour un traiteur : demandes de devis, calendrier, espace d'administration.",
        "Scripts Lua commerciaux pour serveurs de jeu FiveM.",
      ],
      en: [
        "Web applications for clients (Next.js, React, Supabase), from quote to delivery.",
        "Platform for a caterer: quote requests, calendar, admin area.",
        "Commercial Lua scripts for FiveM game servers.",
      ],
    },
  },
  {
    role: { fr: "Équipier polyvalent, CDI", en: "Crew member, permanent contract" },
    org: "McDonald's",
    place: { fr: "Courrières", en: "Courrières, France" },
    period: { fr: "avr. 2024 — sept. 2025", en: "Apr 2024 — Sep 2025" },
    points: {
      fr: ["Travail en équipe, rigueur et gestion du rythme en période d'affluence.", "Autonomie et sens du service client."],
      en: ["Teamwork, rigour and keeping pace during rush hours.", "Autonomy and a sense of customer service."],
    },
  },
]

export const education = [
  {
    title: { fr: "BUT Informatique, 3e année", en: "BUT Computer Science, 3rd year" },
    org: { fr: "IUT de Lens · en alternance", en: "IUT de Lens · work-study" },
    period: "2024 — 2027",
  },
  {
    title: { fr: "Baccalauréat, mention Bien", en: "Baccalauréat, with honours" },
    org: { fr: "Lycée Saint-Paul · Lens", en: "Lycée Saint-Paul · Lens" },
    period: "2022",
  },
]

/* ------------------------------------------------------------------ */
/* Projets                                                             */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string
  title: L
  when: L
  frame: L
  domain: L
  summary: L
  stack: string[]
  featured?: boolean
  page?: boolean
  image?: string
  imageAlt?: L
  repo?: { href: string; label: string }
  body?: L
  highlights?: LL
  excerpt?: { file: string; code: string }
  angle?: { title: L; text: L }
}

export const projects: Project[] = [
  {
    slug: "procyon",
    title: { fr: "Infrastructure réseau Procyon", en: "Procyon network infrastructure" },
    when: { fr: "2025 · S2", en: "2025 · S2" },
    frame: { fr: "IUT de Lens", en: "IUT de Lens" },
    domain: { fr: "Réseau · Système", en: "Network · Systems" },
    summary: {
      fr: "Mise en place d'une infrastructure complète : adressage IPv4/IPv6, DNS maître/esclave avec BIND, hôtes virtuels Apache, accès SSH par clés.",
      en: "Building a full infrastructure: IPv4/IPv6 addressing, master/slave DNS with BIND, Apache virtual hosts, key-based SSH access.",
    },
    stack: ["Linux", "BIND", "Apache", "nmcli", "IPv4 / IPv6", "SSH"],
    featured: true,
    page: true,
    body: {
      fr: "Le but : rendre joignable le domaine procyon.fr sur un réseau de TP, en IPv4 comme en IPv6, avec des services DNS et web fiables. J'ai scripté la configuration de la machine pour qu'elle soit reproductible : adressage statique, préparation des clés SSH avec des droits stricts, puis déclaration des zones DNS.",
      en: "The goal: make the procyon.fr domain reachable on a lab network, over both IPv4 and IPv6, with reliable DNS and web services. I scripted the machine's configuration so it could be reproduced: static addressing, SSH keys with strict permissions, then DNS zone declarations.",
    },
    highlights: {
      fr: [
        "Adressage statique double pile, sous-réseau /27 en IPv4 et /64 en IPv6.",
        "Serveur DNS maître pour procyon.fr, esclave pour une zone voisine.",
        "Hôtes virtuels Apache pour servir plusieurs sites.",
        "Répertoire .ssh en 700 et authorized_keys en 600.",
      ],
      en: [
        "Dual-stack static addressing, a /27 IPv4 subnet and a /64 IPv6 prefix.",
        "Master DNS server for procyon.fr, slave for a neighbouring zone.",
        "Apache virtual hosts serving several sites.",
        ".ssh directory set to 700 and authorized_keys to 600.",
      ],
    },
    excerpt: {
      file: "setup.sh",
      code: `nmcli con mod eth0 \\
    ipv4.method manual \\
    ipv4.addresses "76.2.18.200/27" \\
    ipv4.gateway "76.2.18.193" \\
    ipv4.dns-search "procyon.fr" \\
    ipv6.method manual \\
    ipv6.addresses "2001:0:0:2A21::200/64" \\
    ipv6.gateway "2001:0:0:2A21::1"

chmod 700 /home/admin/.ssh
chmod 600 /home/admin/.ssh/authorized_keys

cat > /etc/named.conf << 'EOF'
options {
    directory "/var/named";
    dnssec-validation no;
    allow-query { any; };
    forwarders { 8.8.8.8; };
};
zone "procyon.fr" {
    type master;
    file "/var/named/named.procyon.fr";
};
EOF`,
    },
    angle: {
      title: { fr: "Avec le recul", en: "In hindsight" },
      text: {
        fr: "Cette configuration fonctionnait, mais elle n'était pas durcie : le serveur répondait à tout le monde et ne validait pas DNSSEC. Aujourd'hui, je limiterais les requêtes et la récursion au réseau interne, je réactiverais la validation DNSSEC et je réserverais les transferts de zone au serveur esclave.",
        en: "This setup worked, but it wasn't hardened: the server answered anyone and didn't validate DNSSEC. Today I would restrict queries and recursion to the internal network, re-enable DNSSEC validation and allow zone transfers to the slave server only.",
      },
    },
  },
  {
    slug: "gestion-de-projet",
    title: { fr: "Application de gestion de projet", en: "Project management app" },
    when: { fr: "BUT", en: "BUT" },
    frame: { fr: "IUT de Lens", en: "IUT de Lens" },
    domain: { fr: "Web · Tests · Auth", en: "Web · Testing · Auth" },
    summary: {
      fr: "Front React, API NestJS. J'y ai écrit les tests de bout en bout avec Playwright et débogué l'authentification par jeton JWT.",
      en: "React front end, NestJS API. I wrote the end-to-end tests with Playwright and debugged the JWT-based authentication.",
    },
    stack: ["React", "NestJS", "TypeScript", "Playwright", "JWT"],
    featured: true,
    page: true,
    body: {
      fr: "Une application de gestion de projet avec un front React et une API NestJS. Mes deux sujets : fiabiliser l'application avec des tests de bout en bout Playwright, qui rejouent les parcours d'un utilisateur dans un vrai navigateur, et trouver pourquoi l'authentification par JWT ne se comportait pas comme prévu.",
      en: "A project management application with a React front end and a NestJS API. My two topics: making the app reliable with Playwright end-to-end tests, which replay a user's journey in a real browser, and finding out why the JWT authentication didn't behave as expected.",
    },
    highlights: {
      fr: [
        "Tests E2E Playwright sur les parcours principaux.",
        "Analyse du cycle de vie du jeton : émission, envoi, vérification côté API.",
        "Correction du flux d'authentification entre le front et l'API.",
      ],
      en: [
        "Playwright E2E tests on the main user journeys.",
        "Tracing the token lifecycle: issuing, sending, verifying on the API side.",
        "Fixing the authentication flow between the front end and the API.",
      ],
    },
    angle: {
      title: { fr: "Pourquoi c'est utile en cyber", en: "Why it matters for security" },
      text: {
        fr: "L'authentification est souvent la première chose qu'un attaquant teste. Avoir dû comprendre comment un JWT est signé, transmis et vérifié, c'est savoir où regarder : algorithme accepté, expiration, stockage côté client.",
        en: "Authentication is often the first thing an attacker probes. Having had to understand how a JWT is signed, sent and verified means knowing where to look: accepted algorithm, expiry, client-side storage.",
      },
    },
  },
  {
    slug: "plateforme-traiteur",
    title: { fr: "Plateforme pour un traiteur", en: "Platform for a caterer" },
    when: { fr: "2026", en: "2026" },
    frame: { fr: "Voltura Code · client", en: "Voltura Code · client" },
    domain: { fr: "Web · Données", en: "Web · Data" },
    summary: {
      fr: "Projet client mené du devis au développement : demandes de devis en ligne, calendrier des prestations et espace d'administration.",
      en: "Client project taken from quote to delivery: online quote requests, an events calendar and an admin area.",
    },
    stack: ["Next.js", "React", "Supabase", "PostgreSQL", "TypeScript"],
    featured: true,
    page: true,
    body: {
      fr: "Un projet mené de bout en bout pour Voltura Code. J'ai tout porté : le recueil du besoin, le devis, puis le développement. Le traiteur reçoit ses demandes de devis directement depuis son site, les visualise dans un calendrier et les gère depuis un espace d'administration.",
      en: "An end-to-end project for Voltura Code. I handled everything: gathering requirements, the quote, then development. The caterer receives quote requests straight from the website, sees them on a calendar and manages them from an admin area.",
    },
    highlights: {
      fr: [
        "Formulaire de demande de devis relié à la base de données.",
        "Calendrier des prestations.",
        "Espace d'administration réservé au client.",
        "Relation directe avec le client, du cahier des charges à la livraison.",
      ],
      en: [
        "Quote request form connected to the database.",
        "Events calendar.",
        "Admin area restricted to the client.",
        "Direct relationship with the client, from specification to delivery.",
      ],
    },
    angle: {
      title: { fr: "Ce que ça m'a appris", en: "What it taught me" },
      text: {
        fr: "Un vrai client, de vraies données personnelles dans les demandes de devis, un espace d'administration à protéger : la sécurité n'est plus un exercice, c'est une responsabilité envers quelqu'un.",
        en: "A real client, real personal data in quote requests, an admin area to protect: security stops being an exercise and becomes a responsibility towards someone.",
      },
    },
  },
  {
    slug: "scripts-fivem",
    title: { fr: "Scripts Lua pour FiveM", en: "Lua scripts for FiveM" },
    when: { fr: "2026", en: "2026" },
    frame: { fr: "Voltura Code", en: "Voltura Code" },
    domain: { fr: "Scripting", en: "Scripting" },
    summary: {
      fr: "Scripts commerciaux pour serveurs de jeu FiveM, vendus à des administrateurs de serveurs.",
      en: "Commercial scripts for FiveM game servers, sold to server administrators.",
    },
    stack: ["Lua"],
  },
  {
    slug: "salle-reseau",
    title: { fr: "Travaux en salle réseau", en: "Network lab work" },
    when: { fr: "BUT", en: "BUT" },
    frame: { fr: "IUT de Lens", en: "IUT de Lens" },
    domain: { fr: "Réseau", en: "Network" },
    summary: {
      fr: "Câblage, routage et configuration de machines en IPv4 et IPv6.",
      en: "Cabling, routing and machine configuration over IPv4 and IPv6.",
    },
    stack: ["Routage", "IPv4 / IPv6", "Câblage"],
  },
  {
    slug: "lensymphony-java",
    title: { fr: "LenSymphony, synthétiseur", en: "LenSymphony, synthesiser" },
    when: { fr: "2025 · S3", en: "2025 · S3" },
    frame: { fr: "IUT · équipe de 4", en: "University · team of 4" },
    domain: { fr: "Logiciel", en: "Software" },
    summary: {
      fr: "Synthétiseur en Java qui lit des partitions MusicXML et génère le son en temps réel, avec une interface en ligne de commande.",
      en: "A Java synthesiser that reads MusicXML scores and generates sound in real time, with a command-line interface.",
    },
    stack: ["Java", "MusicXML", "Gradle", "JCommander"],
    page: true,
    image: "/Lensymphony2.png",
    imageAlt: {
      fr: "Code Java de la classe principale de LenSymphony",
      en: "Java code of LenSymphony's main class",
    },
    repo: {
      href: "https://gitlab.univ-artois.fr/leo_regniez1/lensymphony-groupe-b-4-regniez-leo-bras-tristan-plouvin-nathan-strobbe-theo",
      label: "GitLab",
    },
    highlights: {
      fr: [
        "Lecture et interprétation de partitions MusicXML.",
        "Fabrique de notes (patron Factory) pour séparer le parsing de la synthèse.",
        "Choix de l'instrument par voix depuis la ligne de commande.",
      ],
      en: [
        "Parsing and interpreting MusicXML scores.",
        "A note factory (Factory pattern) separating parsing from synthesis.",
        "Per-voice instrument mapping from the command line.",
      ],
    },
  },
  {
    slug: "lensymphony-php",
    title: { fr: "LenSymphony, site web", en: "LenSymphony, website" },
    when: { fr: "2025 · S3", en: "2025 · S3" },
    frame: { fr: "IUT · équipe de 4", en: "University · team of 4" },
    domain: { fr: "Web", en: "Web" },
    summary: {
      fr: "Site PHP pour présenter et écouter les morceaux produits par le synthétiseur, avec une base SQLite.",
      en: "A PHP site to showcase and play the pieces produced by the synthesiser, backed by SQLite.",
    },
    stack: ["PHP", "SQLite", "JavaScript", "CSS"],
    page: true,
    image: "/Lensymphony.png",
    imageAlt: { fr: "Page d'accueil du site LenSymphony", en: "LenSymphony website home page" },
    repo: {
      href: "https://gitlab.univ-artois.fr/nathan_plouvin/leo-tristan-theo-nathan-lensymphony-web",
      label: "GitLab",
    },
    highlights: {
      fr: ["Galerie des morceaux et lecteur audio intégré.", "Base de données SQLite."],
      en: ["Track gallery with a built-in audio player.", "SQLite database."],
    },
  },
  {
    slug: "marathon-web",
    title: { fr: "Marathon du Web, blog blues", en: "Web Marathon, blues blog" },
    when: { fr: "2025 · S3", en: "2025 · S3" },
    frame: { fr: "IUT · en temps limité", en: "University · timed event" },
    domain: { fr: "Web", en: "Web" },
    summary: {
      fr: "Blog consacré au blues, conçu et livré en équipe pendant le marathon du web : articles, playlists, artistes.",
      en: "A blog about the blues, designed and shipped as a team during the web marathon: articles, playlists, artists.",
    },
    stack: ["PHP", "SQLite", "JavaScript", "CSS"],
    page: true,
    image: "/Marathon.png",
    imageAlt: { fr: "Page d'accueil du blog blues", en: "Blues blog home page" },
    repo: { href: "https://gitlab.univ-artois.fr/nathan_plouvin/code-marathon-2025-groupe-10", label: "GitLab" },
  },
  {
    slug: "base-de-donnees",
    title: { fr: "Base de données démographique", en: "Demographic database" },
    when: { fr: "2025 · S2", en: "2025 · S2" },
    frame: { fr: "IUT de Lens", en: "IUT de Lens" },
    domain: { fr: "Données", en: "Data" },
    summary: {
      fr: "Modélisation hiérarchique et exploitation d'une base relationnelle avec des requêtes et jointures optimisées.",
      en: "Hierarchical modelling and querying of a relational database with optimised joins.",
    },
    stack: ["SQL", "PostgreSQL"],
    page: true,
    image: "/bd.png",
    imageAlt: { fr: "Requêtes SQL sur la base démographique", en: "SQL queries on the demographic database" },
  },
  {
    slug: "bomberman",
    title: { fr: "Bomberman en JavaFX", en: "Bomberman in JavaFX" },
    when: { fr: "2025 · S2", en: "2025 · S2" },
    frame: { fr: "IUT de Lens", en: "IUT de Lens" },
    domain: { fr: "Logiciel", en: "Software" },
    summary: {
      fr: "Jeu 2D en architecture MVC : patron Observer, bindings JavaFX, animations et gestion des threads.",
      en: "A 2D game built on MVC: Observer pattern, JavaFX bindings, animations and thread handling.",
    },
    stack: ["Java", "JavaFX", "MVC"],
    page: true,
    image: "/bomberman.png",
    imageAlt: { fr: "Capture du jeu Bomberman", en: "Bomberman game screenshot" },
    repo: { href: "https://github.com/XiVolt/Bomberman", label: "GitHub" },
  },
  {
    slug: "echecs",
    title: { fr: "Jeu d'échecs", en: "Chess game" },
    when: { fr: "2024 · S1", en: "2024 · S1" },
    frame: { fr: "IUT de Lens", en: "IUT de Lens" },
    domain: { fr: "Logiciel", en: "Software" },
    summary: {
      fr: "Toutes les règles du jeu, roque et prise en passant compris, avec validation des coups en temps réel.",
      en: "The full rules of chess, castling and en passant included, with real-time move validation.",
    },
    stack: ["Java", "JavaFX"],
    page: true,
    image: "/echecs.png",
    imageAlt: { fr: "Plateau du jeu d'échecs", en: "Chess board" },
  },
  {
    slug: "algorithmes-de-tri",
    title: { fr: "Analyse d'algorithmes de tri", en: "Sorting algorithm analysis" },
    when: { fr: "2024 · S1", en: "2024 · S1" },
    frame: { fr: "IUT de Lens", en: "IUT de Lens" },
    domain: { fr: "Algorithmique", en: "Algorithms" },
    summary: {
      fr: "Comparaison mesurée du tri fusion, du tri rapide et d'autres tris sur de grands volumes de données.",
      en: "Measured comparison of merge sort, quicksort and others on large datasets.",
    },
    stack: ["Java"],
    page: true,
    image: "/tri.png",
    imageAlt: { fr: "Résultats de mesure des algorithmes de tri", en: "Sorting algorithm benchmark results" },
  },
  {
    slug: "biosymphonie",
    title: { fr: "BioSymphonie", en: "BioSymphonie" },
    when: { fr: "2024 · S1", en: "2024 · S1" },
    frame: { fr: "IUT de Lens", en: "IUT de Lens" },
    domain: { fr: "Web", en: "Web" },
    summary: {
      fr: "Site bilingue pour une entreprise fictive d'événements écoresponsables, avec bannière de consentement RGPD.",
      en: "A bilingual site for a fictional eco-friendly events company, with a GDPR consent banner.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    page: true,
    image: "/biosymphonie.png",
    imageAlt: { fr: "Page d'accueil du site BioSymphonie", en: "BioSymphonie home page" },
  },
  {
    slug: "fracture-up",
    title: { fr: "Fracture-UP, jeu en C", en: "Fracture-UP, a C game" },
    when: { fr: "Perso", en: "Personal" },
    frame: { fr: "Projet personnel", en: "Personal project" },
    domain: { fr: "Bas niveau", en: "Low level" },
    summary: {
      fr: "Jeu en C : gestion manuelle de la mémoire et logique de jeu en console.",
      en: "A game in C: manual memory management and console game logic.",
    },
    stack: ["C"],
    page: true,
    image: "/Fracture.png",
    imageAlt: { fr: "Capture du jeu Fracture-UP", en: "Fracture-UP screenshot" },
    repo: { href: "https://github.com/XiVolt/Fracture-UP", label: "GitHub" },
  },
  {
    slug: "portfolio",
    title: { fr: "Ce portfolio", en: "This portfolio" },
    when: { fr: "2026", en: "2026" },
    frame: { fr: "Projet personnel", en: "Personal project" },
    domain: { fr: "Web · Sécurité", en: "Web · Security" },
    summary: {
      fr: "Next.js et TypeScript. Content-Security-Policy avec nonce par requête, HSTS, aucun script tiers, aucun cookie.",
      en: "Next.js and TypeScript. Per-request nonce Content-Security-Policy, HSTS, no third-party scripts, no cookies.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    page: true,
    repo: { href: "https://github.com/XiVolt/Portfolio", label: "GitHub" },
    body: {
      fr: "Je voulais un site sobre et lisible, mais qui applique ce que je défends. Chaque réponse porte une politique de sécurité stricte : un nonce aléatoire est généré par requête, et seul le code signé avec ce nonce peut s'exécuter. Les polices sont auto-hébergées, il n'y a ni traceur publicitaire ni cookie.",
      en: "I wanted a site that is quiet and readable, but that also practises what I preach. Every response carries a strict security policy: a random nonce is generated per request, and only code signed with that nonce can run. Fonts are self-hosted, and there are no ad trackers and no cookies.",
    },
    highlights: {
      fr: [
        "CSP : script-src 'nonce-…' 'strict-dynamic', object-src 'none', frame-ancestors 'none'.",
        "HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.",
        "Fichier /.well-known/security.txt (RFC 9116).",
        "Accessibilité : navigation au clavier, contrastes AA, mouvement réduit respecté.",
      ],
      en: [
        "CSP: script-src 'nonce-…' 'strict-dynamic', object-src 'none', frame-ancestors 'none'.",
        "HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.",
        "A /.well-known/security.txt file (RFC 9116).",
        "Accessibility: keyboard navigation, AA contrast, reduced motion respected.",
      ],
    },
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)

/* ------------------------------------------------------------------ */
/* Voltura Code                                                        */
/* ------------------------------------------------------------------ */

export const voltura = {
  since: { fr: "Depuis février 2026", en: "Since February 2026" },
  text: {
    fr: "En parallèle de mes études, j'ai créé ma micro-entreprise. Je conçois des applications web pour des clients et je m'occupe de tout : comprendre le besoin, chiffrer, développer, livrer. C'est là que j'ai appris à tenir un engagement envers quelqu'un qui compte sur moi.",
    en: "Alongside my studies, I set up my own small business. I build web applications for clients and handle everything: understanding the need, pricing, building, delivering. That's where I learned to keep a commitment to someone who relies on me.",
  },
  facts: [
    { k: { fr: "Statut", en: "Status" }, v: { fr: "Micro-entreprise", en: "Sole proprietorship" } },
    { k: { fr: "Clients", en: "Clients" }, v: { fr: "Web : Next.js, React, Supabase", en: "Web: Next.js, React, Supabase" } },
    { k: { fr: "Produits", en: "Products" }, v: { fr: "Scripts Lua pour FiveM", en: "Lua scripts for FiveM" } },
  ] as { k: L; v: L }[],
}

/* ------------------------------------------------------------------ */
/* À propos                                                            */
/* ------------------------------------------------------------------ */

export const about = {
  text: {
    fr: [
      "J'ai commencé par le développement, puis l'alternance chez Orange m'a fait passer de l'autre côté : celui du réseau, des clients entreprises et des services qui doivent fonctionner à toute heure.",
      "Je sais aujourd'hui comment une application est construite et comment elle communique. La suite logique, c'est d'apprendre à la protéger. Je cherche une alternance en Master ou en cycle ingénieur cybersécurité à partir de septembre 2027, dans la métropole lilloise.",
    ],
    en: [
      "I started with software development, then my apprenticeship at Orange took me to the other side: networks, business customers and services that have to work around the clock.",
      "Today I know how an application is built and how it communicates. The logical next step is learning to protect it. I'm looking for a cybersecurity apprenticeship in a Master's or engineering programme from September 2027, in the Lille area.",
    ],
  } as LL,
  languages: [
    { k: { fr: "Français", en: "French" }, v: { fr: "langue maternelle", en: "native" } },
    { k: { fr: "Anglais", en: "English" }, v: { fr: "B2", en: "B2 (upper intermediate)" } },
  ] as { k: L; v: L }[],
  interests: {
    fr: ["Formule 1", "Tennis, natation et gymnastique en club pendant plusieurs années"],
    en: ["Formula 1", "Tennis, swimming and gymnastics in clubs for several years"],
  } as LL,
  extra: { fr: "Permis B", en: "Driving licence" } as L,
}
