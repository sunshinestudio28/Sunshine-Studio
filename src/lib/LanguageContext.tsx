import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'EN' | 'ES' | 'FR' | 'JA';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Beautiful bilingual / multilingual dictionary
const translations: Record<Language, Record<string, any>> = {
  EN: {
    // Nav Labels
    nav_showcase: 'Showcase',
    nav_glasslab: 'Glass Lab',
    nav_portfolio: 'Portfolio',
    nav_contact: 'Contact',
    nav_system: 'LAB SYSTEM',

    // OpeningAnimation / Loader
    loader_init: 'INITIALIZING SYSTEM MATRIX',
    loader_ready: 'ACCESS DOCKING PORTAL',
    loader_decrypting: 'DECRYPTING CORE INTERFACES...',
    loader_system: 'SYSTEM:',
    loader_online: 'ONLINE',
    loader_latency: 'LATENCY:',
    loader_click_to_enter: 'CLICK TO ENTER IMMERSIVE SPACE',

    // Main Footer / Controls
    footer_engine: 'SUNSHINE ENGINE',
    footer_mode: 'CINEMATIC PROTOCOL',
    footer_audio_on: 'AUDIO ON',
    footer_audio_off: 'AUDIO OFF',
    footer_scroll_hint: 'SCROLL OR DRAG TO DISCOVER ARCHITECTURE',

    // Intro Slide (Slide 0)
    intro_subtitle: 'SUNSHINE ENGINE LABS',
    intro_title_1: 'WE ARE CRUCIBLES',
    intro_title_2: 'OF DIGITAL DESIGN',
    intro_desc_1: 'An avant-garde engineering laboratory synthesizing high-fidelity micro-interactions, liquid layouts, and luxury web-ambient architectures.',
    intro_desc_2: 'Each module is an active sandbox. Scroll deep into the digital grid to deploy, inspect, and experience sovereign web creations.',
    intro_scroll: 'Scroll down to activate core',
    intro_coordinates: 'COORDINATES: SWISS GRID',
    intro_fps: 'FPS RENDERING: STABLE',

    // Hero Slide (Slide 1)
    hero_title: 'SUNSHINE',
    hero_subtitle: 'Interactive Digital Showroom',
    hero_desc: 'Sovereign web experiences designed with thermodynamic animations, high-contrast typography, and organic responsive feedback grids.',
    hero_scroll: 'Scroll down to discover mockups',

    // Projects Category & Names Translations (Mapped for both grid and slider)
    project_cafe_category: 'Gastronomy & Cafe',
    project_cafe_tagline: 'Thermodynamic Coffee Extraction',
    project_cafe_desc: 'An artisan, golden-accented digital menu showcasing luxury micro-lot brewing. Integrates custom warm amber lighting, responsive brewing tabs, and real-time ordering simulation.',
    project_cafe_feat_1: 'Golden-Aura Backlight',
    project_cafe_feat_2: 'Dynamic Menu Categorizer',
    project_cafe_feat_3: 'One-Click Order Simulation',

    project_realestate_category: 'Luxury Property',
    project_realestate_tagline: 'Sovereign Architectural Glasshouses',
    project_realestate_desc: 'An elite architectural portfolio for modern clifftop properties. Includes dynamic villa selection, real-time specifications grids, and simulated private flight tour scheduling.',
    project_realestate_feat_1: 'Cinematic Hero Mockups',
    project_realestate_feat_2: 'Responsive Specs Grid',
    project_realestate_feat_3: 'Private Jet Tour Scheduler',

    project_gym_category: 'Bio-Tech & Fitness',
    project_gym_tagline: 'Synchronized Human Optimization',
    project_gym_desc: 'A dark cyberpunk fitness hub. Features a real-time calorie burn accumulator, biometric tracking simulation, and custom workout protocol triggers with vivid lime-neon indicators.',
    project_gym_feat_1: 'Live KCal Accumulator',
    project_gym_feat_2: 'Interactive Workout Preprocessor',
    project_gym_feat_3: 'High-Contrast Cyberpunk UI',

    project_dental_category: 'Premium Healthcare',
    project_dental_tagline: 'Laser-Precise Orthodontic Wellness',
    project_dental_desc: 'An ultra-clean, spa-like medical portal. Focuses on patient comfort, offering direct laser treatment selectors, dentist team previews, and a 1-click consultation scheduler with instant confirmation.',
    project_dental_feat_1: 'Clinical Service Panel',
    project_dental_feat_2: 'Active Confirmation Engine',
    project_dental_feat_3: 'High-Contrast Light Theme',

    project_dairy_category: 'Organic Farm Heritage',
    project_dairy_tagline: 'A2 Jersey Heirloom Pastures',
    project_dairy_desc: 'An organic farm-to-table experience. Features an interactive milk density and creaminess slider that visually scales the fat levels of the product on a dynamic bottle mesh.',
    project_dairy_feat_1: 'Fluid Fat Density Slider',
    project_dairy_feat_2: 'Organic Micro-Checks',
    project_dairy_feat_3: 'Clean Minimal Cream Aesthetics',

    project_salon_category: 'Couture Beauty & Spa',
    project_salon_tagline: 'Haute Couture Aesthetic Spa',
    project_salon_desc: 'A rose-gold, boutique beauty experience. Includes specialized premium care selectors, rate scores, and a custom appointment summary system with live pricing feedback.',
    project_salon_feat_1: 'Bespoke Care Selector',
    project_salon_feat_2: 'Live Pricing Feedback Engine',
    project_salon_feat_3: 'Rose-Gold Accent Themes',

    project_ecommerce_category: 'High-End Sound',
    project_ecommerce_tagline: 'Audiophile Gilded Droppers',
    project_ecommerce_desc: 'An upscale minimal hardware e-commerce store. Showcase premium speakers, featuring dynamic color swatches, active pulsing acoustic rings, and an interactive shopping cart badge.',
    project_ecommerce_feat_1: 'Shopping Bag Counter Badge',
    project_ecommerce_feat_2: 'Color Swatch Variant Engine',
    project_ecommerce_feat_3: 'Pulsing Acoustic Waves',

    // Devices & Slider Common Labels
    showcase_title: 'MOCKUP SHOWCASE',
    showcase_protocol: 'LIVE SIMULATION PROTOCOL',
    showcase_interact: 'Interact with the device interface directly',
    showcase_scroll: 'Scroll to progress',
    showcase_rendering: 'CINEMATIC 3D RENDERING',

    // Liquid Glass Lab (Slide 9)
    glass_title: 'LIQUID GLASS SYSTEM',
    glass_subtitle: 'LIQUID GLASS LAB SHAPEWAY',
    glass_scroll: 'Scroll down to view portfolio',

    // Portfolio Grid (Slide 10)
    portfolio_showroom: 'DIGITAL SHOWROOM GALLERY',
    portfolio_title: 'Elite Case Studies',
    portfolio_desc: 'Gently bobbing in 3D digital showroom space. Interact directly to tilt, hover, and expand into fully active simulated sandboxes.',
    portfolio_ready: 'READY TO CONNECT',
    portfolio_launch: 'LAUNCH 2026 PROTO',
    portfolio_view: 'VIEW LIVE',
    portfolio_case_study: 'CASE STUDY',
    portfolio_scope: 'Sovereign Engineering Scope',
    portfolio_client: 'Client',
    portfolio_launched: 'Launched',
    portfolio_highlights: 'High Fidelity Highlights',
    portfolio_guarantee_title: 'Sunshine Studio Craftsmanship',
    portfolio_guarantee_desc: 'This is a fully certified prototype built on Sunshine Engine guidelines, optimizing conversion rate, micro-interactions, and visual impact.',

    // Contact Section (Slide 11)
    contact_title: 'GET IN TOUCH',
    contact_subtitle: 'Secure Brief Transmission',
    contact_desc: 'Initiate a secure docking transmission with Sunshine Lab architects to deploy state-of-the-art interactive digital experiences.',
    contact_form_name: 'TRANSMITTER NAME',
    contact_form_email: 'COMMUNICATION PORTAL (EMAIL)',
    contact_form_project: 'PROJECT FOCUS',
    contact_form_msg: 'SECURE ENCRYPTED BRIEF',
    contact_form_submitting: 'TRANSMITTING ENCRYPTED MATRIX...',
    contact_form_submit: 'TRANSMIT TRANSMISSION',
    contact_form_success: 'TRANSMISSION RECEIVED. APERTURE LOCKED.',
    contact_socials: 'COORDINATED NETWORK NODES',
    contact_coordinates_title: 'SPATIAL TELEMETRY',
    contact_coordinates_desc: '47.3769° N, 8.5417° E — SWITZERLAND',
    contact_end: 'End of Cinematic Journey',

    // Warp Text
    warp_title: 'TRANSITING SPATIAL DOCK',
    warp_desc: 'Reconfiguring Grid Matrix'
  },
  ES: {
    // Nav Labels
    nav_showcase: 'Muestras',
    nav_glasslab: 'Lab de Cristal',
    nav_portfolio: 'Portafolio',
    nav_contact: 'Contacto',
    nav_system: 'SISTEMA LAB',

    // OpeningAnimation / Loader
    loader_init: 'INICIALIZANDO MATRIZ DEL SISTEMA',
    loader_ready: 'ACCEDER AL PORTAL DE ACOPLAMIENTO',
    loader_decrypting: 'DESENCRIPTANDO INTERFACES...',
    loader_system: 'SISTEMA:',
    loader_online: 'EN LÍNEA',
    loader_latency: 'LATENCIA:',
    loader_click_to_enter: 'HAZ CLIC PARA ENTRAR AL ESPACIO INMERSIVO',

    // Main Footer / Controls
    footer_engine: 'MOTOR SUNSHINE',
    footer_mode: 'PROTOCOLO CINEMATOGRÁFICO',
    footer_audio_on: 'AUDIO ACTIVO',
    footer_audio_off: 'AUDIO MUTE',
    footer_scroll_hint: 'DESPLÁZATE O ARRASTRA PARA DESCUBRIR LA ARQUITECTURA',

    // Intro Slide (Slide 0)
    intro_subtitle: 'LABORATORIOS DEL MOTOR SUNSHINE',
    intro_title_1: 'SOMOS CRISOLES DE',
    intro_title_2: 'DISEÑO DIGITAL',
    intro_desc_1: 'Un laboratorio de ingeniería vanguardista que sintetiza microinteracciones de alta fidelidad, layouts fluidos y arquitecturas web premium.',
    intro_desc_2: 'Cada módulo es un arenero de pruebas activo. Desplázate por la rejilla digital para desplegar, inspeccionar y experimentar creaciones soberanas.',
    intro_scroll: 'Desplázate para activar el núcleo',
    intro_coordinates: 'COORDENADAS: REJILLA SUIZA',
    intro_fps: 'FPS RENDERING: ESTABLE',

    // Hero Slide (Slide 1)
    hero_title: 'SUNSHINE',
    hero_subtitle: 'Exposición Digital Interactiva',
    hero_desc: 'Experiencias web soberanas diseñadas con animaciones termodinámicas, tipografía de alto contraste y rejillas de respuesta orgánicas.',
    hero_scroll: 'Desplázate para descubrir prototipos',

    // Projects Category & Names Translations
    project_cafe_category: 'Gastronomía y Café',
    project_cafe_tagline: 'Extracción Termodinámica de Café',
    project_cafe_desc: 'Un menú digital artesanal con acentos dorados que muestra la preparación de café premium. Integra iluminación ámbar cálida, pestañas interactivas y simulación de pedidos en tiempo real.',
    project_cafe_feat_1: 'Retroiluminación de Aura Dorada',
    project_cafe_feat_2: 'Categorizador de Menú Dinámico',
    project_cafe_feat_3: 'Simulación de Pedido en un Clic',

    project_realestate_category: 'Propiedades de Lujo',
    project_realestate_tagline: 'Invernaderos Arquitectónicos Soberanos',
    project_realestate_desc: 'Un portafolio arquitectónico de élite para villas modernas en acantilados. Incluye selección dinámica de propiedades, rejillas de especificaciones y agenda de vuelos privados simulada.',
    project_realestate_feat_1: 'Maquetas de Héroe Cinemáticas',
    project_realestate_feat_2: 'Rejilla de Especificaciones Responsiva',
    project_realestate_feat_3: 'Agendador de Vuelos Privados',

    project_gym_category: 'Biotecnología y Fitness',
    project_gym_tagline: 'Optimización Humana Sincronizada',
    project_gym_desc: 'Un centro de fitness cyberpunk oscuro. Cuenta con acumulador de calorías quemadas en tiempo real, simulación biométrica e indicadores luminiscentes verde-neón.',
    project_gym_feat_1: 'Acumulador de KCal en Vivo',
    project_gym_feat_2: 'Preprocesador de Ejercicios Interactivo',
    project_gym_feat_3: 'Interfaz Cyberpunk de Alto Contraste',

    project_dental_category: 'Cuidado Médico Premium',
    project_dental_tagline: 'Bienestar Dental Láser de Precisión',
    project_dental_desc: 'Un portal médico ultra limpio con estética de spa. Enfocado en el confort del paciente con selectores de tratamientos láser, equipo de dentistas y agendamiento exprés en un clic.',
    project_dental_feat_1: 'Panel de Servicios Clínicos',
    project_dental_feat_2: 'Motor de Confirmación Activa',
    project_dental_feat_3: 'Tema Claro de Alto Contraste',

    project_dairy_category: 'Patrimonio de Granja Orgánica',
    project_dairy_tagline: 'Praderas Heredadas Jersey A2',
    project_dairy_desc: 'Una experiencia orgánica de la granja a la mesa. Cuenta con un control deslizante de densidad y cremosidad de la leche que escala visualmente los niveles de grasa en una botella dinámica.',
    project_dairy_feat_1: 'Deslizador de Densidad de Grasa',
    project_dairy_feat_2: 'Microcontroles Orgánicos',
    project_dairy_feat_3: 'Estética Minimalista Cremosa y Limpia',

    project_salon_category: 'Couture Belleza y Spa',
    project_salon_tagline: 'Spa de Estética de Alta Costura',
    project_salon_desc: 'Una experiencia de belleza premium en tono oro rosa. Incluye selectores de tratamientos exclusivos, valoraciones y un sistema de resumen de citas con desglose de precios en vivo.',
    project_salon_feat_1: 'Selector de Cuidado Exclusivo',
    project_salon_feat_2: 'Resumen de Precios en Tiempo Real',
    project_salon_feat_3: 'Temas de Acento Oro Rosa',

    project_ecommerce_category: 'Audio de Alta Gama',
    project_ecommerce_tagline: 'Auriculares Dorados para Audiófilos',
    project_ecommerce_desc: 'Una tienda minimalista de comercio electrónico de hardware. Muestra altavoces premium, con paletas de colores dinámicas, anillos acústicos pulsantes y un carrito reactivo.',
    project_ecommerce_feat_1: 'Insignia de Bolsa de Compras',
    project_ecommerce_feat_2: 'Motor de Variantes de Color',
    project_ecommerce_feat_3: 'Ondas Acústicas Pulsantes',

    // Devices & Slider Common Labels
    showcase_title: 'EXPOSICIÓN DE MAQUETAS',
    showcase_protocol: 'PROTOCOLO DE SIMULACIÓN EN VIVO',
    showcase_interact: 'Interactúa con la interfaz del dispositivo directamente',
    showcase_scroll: 'Desplázate para avanzar',
    showcase_rendering: 'REPRESENTACIÓN CINEMÁTICA 3D',

    // Liquid Glass Lab
    glass_title: 'SISTEMA DE CRISTAL LÍQUIDO',
    glass_subtitle: 'LIQUID GLASS LAB SHAPEWAY',
    glass_scroll: 'Desplázate para ver el portafolio',

    // Portfolio Grid
    portfolio_showroom: 'GALERÍA DE EXPOSICIÓN DIGITAL',
    portfolio_title: 'Casos de Estudio de Élite',
    portfolio_desc: 'Estructuras flotando en el espacio 3D. Interactúa para inclinar, pasar el ratón y expandir los areneros de simulación interactivos.',
    portfolio_ready: 'LISTO PARA CONECTAR',
    portfolio_launch: 'INICIAR PROTOTIPO 2026',
    portfolio_view: 'VER EN VIVO',
    portfolio_case_study: 'CASO DE ESTUDIO',
    portfolio_scope: 'Alcance de Ingeniería Soberana',
    portfolio_client: 'Cliente',
    portfolio_launched: 'Lanzado',
    portfolio_highlights: 'Aspectos Destacados de Alta Fidelidad',
    portfolio_guarantee_title: 'Artesanía de Sunshine Studio',
    portfolio_guarantee_desc: 'Este es un prototipo certificado construido bajo las directrices del Sunshine Engine, optimizando la tasa de conversión, microinteracciones e impacto visual.',

    // Contact Section
    contact_title: 'PONTE EN CONTACTO',
    contact_subtitle: 'Transmisión Segura de Dossier',
    contact_desc: 'Inicia una transmisión de acoplamiento segura con los arquitectos de Sunshine Lab para desplegar experiencias digitales de vanguardia.',
    contact_form_name: 'NOMBRE DEL TRANSMISOR',
    contact_form_email: 'PORTAL DE COMUNICACIÓN (EMAIL)',
    contact_form_project: 'ENFOQUE DEL PROYECTO',
    contact_form_msg: 'DOSSIER ENCRIPTADO SEGURO',
    contact_form_submitting: 'TRANSMITIENDO MATRIZ ENCRIPTADA...',
    contact_form_submit: 'ENVIAR TRANSMISIÓN',
    contact_form_success: 'TRANSMISIÓN RECIBIDA. APERTURA BLOQUEADA.',
    contact_socials: 'NODOS DE RED COORDINADOS',
    contact_coordinates_title: 'TELEMETRÍA ESPACIAL',
    contact_coordinates_desc: '47.3769° N, 8.5417° E — SUIZA',
    contact_end: 'Fin del Viaje Cinemático',

    // Warp Text
    warp_title: 'TRASLADANDO PUERTO ESPACIAL',
    warp_desc: 'Reconfigurando Matriz de Rejilla'
  },
  FR: {
    // Nav Labels
    nav_showcase: 'Vitrine',
    nav_glasslab: 'Lab de Verre',
    nav_portfolio: 'Portfolio',
    nav_contact: 'Contact',
    nav_system: 'SYSTÈME LAB',

    // OpeningAnimation / Loader
    loader_init: 'INITIALISATION DE LA MATRICE',
    loader_ready: 'ACCÉDER AU PORTAL D\'ARRIMAGE',
    loader_decrypting: 'DÉCRYPTAGE DES INTERFACES...',
    loader_system: 'SYSTÈME:',
    loader_online: 'EN LIGNE',
    loader_latency: 'LATENCE:',
    loader_click_to_enter: 'CLIQUEZ POUR ENTRER DANS L\'ESPACE IMMERSIF',

    // Main Footer / Controls
    footer_engine: 'MOTEUR SUNSHINE',
    footer_mode: 'PROTOCOLE CINÉMATOGRAPHIQUE',
    footer_audio_on: 'SON ACTIF',
    footer_audio_off: 'SON COUPÉ',
    footer_scroll_hint: 'FAITES DÉFILER OU GLISSER POUR DÉCOUVRIR L\'ARCHITECTURE',

    // Intro Slide (Slide 0)
    intro_subtitle: 'LABORATOIRES DU MOTEUR SUNSHINE',
    intro_title_1: 'CRUCIBLES DU',
    intro_title_2: 'DESIGN NUMÉRIQUE',
    intro_desc_1: 'Un laboratoire d\'ingénierie d\'avant-garde synthétisant des micro-interactions haute fidélité, des mises en page liquides et des architectures web de luxe.',
    intro_desc_2: 'Chaque module est un bac à sable actif. Naviguez au cœur de la grille numérique pour déployer, inspecter et vivre des créations web souveraines.',
    intro_scroll: 'Faites défiler pour activer le noyau',
    intro_coordinates: 'COORDONNÉES: GRILLE SUISSE',
    intro_fps: 'FPS RENDERING: STABLE',

    // Hero Slide (Slide 1)
    hero_title: 'SUNSHINE',
    hero_subtitle: 'Showroom Numérique Interactif',
    hero_desc: 'Expériences web souveraines conçues avec des animations thermodynamiques, une typographie à fort contraste et des grilles responsives organiques.',
    hero_scroll: 'Faites défiler pour découvrir les maquettes',

    // Projects Category & Names Translations
    project_cafe_category: 'Gastronomie & Café',
    project_cafe_tagline: 'Extraction Thermodynamique du Café',
    project_cafe_desc: 'Un menu numérique artisanal aux accents dorés présentant une torréfaction de luxe. Intègre un éclairage ambré chaleureux, des onglets de brassage réactifs et une simulation de commande en temps réel.',
    project_cafe_feat_1: 'Rétroéclairage Aura Dorée',
    project_cafe_feat_2: 'Catégoriseur de Menu Dynamique',
    project_cafe_feat_3: 'Simulation de Commande en un Clic',

    project_realestate_category: 'Immobilier de Luxe',
    project_realestate_tagline: 'Serres Architecturales Souveraines',
    project_realestate_desc: 'Un portefeuille architectural d\'élite pour villas de falaise modernes. Comprend une sélection dynamique de villas, des grilles de spécifications en temps réel et un planificateur de vols privés simulé.',
    project_realestate_feat_1: 'Maquettes de Héros Cinématiques',
    project_realestate_feat_2: 'Grille de Spécifications Responsive',
    project_realestate_feat_3: 'Planificateur de Vol Privé',

    project_gym_category: 'Bio-Tech & Fitness',
    project_gym_tagline: 'Optimisation Humaine Synchronisée',
    project_gym_desc: 'Un pôle de fitness cyberpunk sombre. Comprend un accumulateur de calories brûlées en temps réel, une simulation de suivi biométrique et des indicateurs lumineux vert-néon.',
    project_gym_feat_1: 'Accumulateur de KCal en Direct',
    project_gym_feat_2: 'Préprocesseur d\'Entraînement Interactif',
    project_gym_feat_3: 'Interface Cyberpunk à Haut Contraste',

    project_dental_category: 'Santé de Prestige',
    project_dental_tagline: 'Bien-être Dentaire Laser de Précision',
    project_dental_desc: 'Un portail médical ultra-propre aux allures de spa. Axé sur le confort du patient avec sélecteurs de traitements laser, présentations de l\'équipe et prise de rendez-vous en un clic.',
    project_dental_feat_1: 'Panneau de Services Cliniques',
    project_dental_feat_2: 'Moteur de Confirmation Active',
    project_dental_feat_3: 'Thème Clair à Haut Contraste',

    project_dairy_category: 'Patrimoine de Ferme Biologique',
    project_dairy_tagline: 'Pâturages de Race Jersey A2',
    project_dairy_desc: 'Une expérience biologique de la ferme à la table. Comprend un curseur interactif de densité et d\'onctuosité du lait qui ajuste visuellement les niveaux de matière grasse sur une bouteille dynamique.',
    project_dairy_feat_1: 'Curseur de Densité de Matière Grasse',
    project_dairy_feat_2: 'Micro-Contrôles Biologiques',
    project_dairy_feat_3: 'Esthétique Crémée Minimaliste Épurée',

    project_salon_category: 'Couture Beauté & Spa',
    project_salon_tagline: 'Spa d\'Esthétique Haute Couture',
    project_salon_desc: 'Une expérience de beauté de luxe en or rose. Comprend des sélecteurs de soins haut de gamme exclusifs, des évaluations et un récapitulatif de rendez-vous avec calcul des prix en direct.',
    project_salon_feat_1: 'Sélecteur de Soins Sur Mesure',
    project_salon_feat_2: 'Calculateur de Tarifs en Temps Réel',
    project_salon_feat_3: 'Thèmes aux Accents Or Rose',

    project_ecommerce_category: 'Audio Haut de Gamme',
    project_ecommerce_tagline: 'Écouteurs Dorés pour Audiophiles',
    project_ecommerce_desc: 'Une boutique de commerce électronique de matériel haut de gamme. Présente des enceintes de prestige avec choix de couleurs dynamiques, vagues acoustiques pulsées et panier d\'achat interactif.',
    project_ecommerce_feat_1: 'Badge de Panier Dynamique',
    project_ecommerce_feat_2: 'Moteur de Variantes de Couleur',
    project_ecommerce_feat_3: 'Ondes Acoustiques Pulsées',

    // Devices & Slider Common Labels
    showcase_title: 'VITRINE DES MAQUETTES',
    showcase_protocol: 'PROTOCOLE DE SIMULATION EN DIRECT',
    showcase_interact: 'Interagissez directement avec l\'interface',
    showcase_scroll: 'Faites défiler pour progresser',
    showcase_rendering: 'RENDU CINÉMATIQUE 3D',

    // Liquid Glass Lab
    glass_title: 'SYSTÈME DE VERRE LIQUIDE',
    glass_subtitle: 'LIQUID GLASS LAB SHAPEWAY',
    glass_scroll: 'Faites défiler pour voir le portfolio',

    // Portfolio Grid
    portfolio_showroom: 'GALERIE D\'EXPOSITION NUMÉRIQUE',
    portfolio_title: 'Études de Cas d\'Élite',
    portfolio_desc: 'Structures flottant doucement dans l\'espace 3D. Interagissez pour incliner, survoler et agrandir dans des bacs à sable actifs.',
    portfolio_ready: 'PRÊT À CONNECTER',
    portfolio_launch: 'LANCER LE PROTOTYPE 2026',
    portfolio_view: 'VOIR EN DIRECT',
    portfolio_case_study: 'ÉTUDE DE CAS',
    portfolio_scope: 'Portée de l\'Ingénierie Souveraine',
    portfolio_client: 'Client',
    portfolio_launched: 'Lancé',
    portfolio_highlights: 'Points Forts Haute Fidélité',
    portfolio_guarantee_title: 'Savoir-Faire Sunshine Studio',
    portfolio_guarantee_desc: 'C\'est un prototype certifié construit selon les directives du Sunshine Engine, optimisant le taux de conversion, les micro-interactions et l\'impact visuel.',

    // Contact Section
    contact_title: 'CONTACTEZ-NOUS',
    contact_subtitle: 'Transmission Sécurisée de Dossier',
    contact_desc: 'Initiez une transmission sécurisée d\'arrimage avec les architectes de Sunshine Lab pour déployer des expériences numériques de pointe.',
    contact_form_name: 'NOM DE L\'ÉMETTEUR',
    contact_form_email: 'PORTAIL DE COMMUNICATION (EMAIL)',
    contact_form_project: 'OBJECTIF DU PROJET',
    contact_form_msg: 'DOSSIER SÉCURISÉ ENCRYPTÉ',
    contact_form_submitting: 'TRANSMISSION DE LA MATRICE EN COURS...',
    contact_form_submit: 'TRANSMETTRE LE DOSSIER',
    contact_form_success: 'TRANSMISSION REÇUE. ACCÈS SÉCURISÉ.',
    contact_socials: 'NODES DE RÉSEAU COORDONNÉS',
    contact_coordinates_title: 'TÉLÉMÉTRIE SPATIALE',
    contact_coordinates_desc: '47.3769° N, 8.5417° E — SUISSE',
    contact_end: 'Fin du Voyage Cinématique',

    // Warp Text
    warp_title: 'TRANSIT PORT SPATIAL',
    warp_desc: 'Reconfiguration de la Grille'
  },
  JA: {
    // Nav Labels
    nav_showcase: 'ショーケース',
    nav_glasslab: 'ガラス研究室',
    nav_portfolio: 'ポートフォリオ',
    nav_contact: 'お問い合わせ',
    nav_system: 'LAB SYSTEM',

    // OpeningAnimation / Loader
    loader_init: 'システムマトリクスを初期化中',
    loader_ready: 'ドッキングポータルにアクセス',
    loader_decrypting: 'コアインターフェイスを復号中...',
    loader_system: 'システム:',
    loader_online: 'オンライン',
    loader_latency: '遅延率:',
    loader_click_to_enter: 'クリックして没入空間に入る',

    // Main Footer / Controls
    footer_engine: 'SUNSHINE ENGINE',
    footer_mode: 'シネマティックプロトコル',
    footer_audio_on: 'オーディオ ON',
    footer_audio_off: 'オーディオ OFF',
    footer_scroll_hint: 'スクロールまたはドラッグして、アーキテクチャを発見',

    // Intro Slide (Slide 0)
    intro_subtitle: 'SUNSHINE ENGINE LABS',
    intro_title_1: 'デジタルデザインの',
    intro_title_2: '最先端の融合炉',
    intro_desc_1: '高フィデリティなマイクロインタラクション、流体レイアウト、そしてラグジュアリーなWebアンビエントアーキテクチャを統合する前衛的なエンジニアリング研究所。',
    intro_desc_2: '各モジュールは、アクティブなサンドボックスです。デジタルグリッドの奥深くまでスクロールし、最先端のWeb作品を配備、検査、体験してください。',
    intro_scroll: 'スクロールしてコアを有効化',
    intro_coordinates: '座標：スイス・グリッド',
    intro_fps: 'フレームレート：安定稼働中',

    // Hero Slide (Slide 1)
    hero_title: 'SUNSHINE',
    hero_subtitle: '対話型デジタルショールーム',
    hero_desc: '熱力学的なアニメーション、高コントラストなタイポグラフィ、そして有機的に反応するグリッドシステムで設計された至高のWeb体験。',
    hero_scroll: 'スクロールしてモックアップを探索',

    // Projects Category & Names Translations
    project_cafe_category: 'ガストロノミー＆カフェ',
    project_cafe_tagline: '熱力学的コーヒー抽出システム',
    project_cafe_desc: 'ラグジュアリーな少量生産コーヒーを紹介する、黄金色をアクセントにした職人技のデジタルメニュー。温かみのあるアンバー照明、直感的な抽出タブ、リアルタイムの注文シミュレーションを統合。',
    project_cafe_feat_1: '黄金のオーラバックライト',
    project_cafe_feat_2: '動的メニューカテゴリ分け',
    project_cafe_feat_3: '1クリック注文シミュレーション',

    project_realestate_category: '高級不動産',
    project_realestate_tagline: '至高の建築用ガラスハウス',
    project_realestate_desc: '現代の崖の上の物件向けの最高峰の建築ポートフォリオ。動的なヴィラ選択、リアルタイムの仕様グリッド、シミュレートされたプライベートフライトツアーの予約システムを装備。',
    project_realestate_feat_1: '映画的ヒーローモックアップ',
    project_realestate_feat_2: 'レスポンシブな仕様グリッド',
    project_realestate_feat_3: 'プライベートジェットツアー予約',

    project_gym_category: 'バイオテック＆フィットネス',
    project_gym_tagline: '人間機能の同期最適化',
    project_gym_desc: 'ダークなサイバーパンク・フィットネスハブ。リアルタイムの消費カロリー累積計、生体情報追跡シミュレーション、鮮やかなライムネオンのインジケーターを搭載。',
    project_gym_feat_1: 'リアルタイム消費カロリー計測',
    project_gym_feat_2: 'インタラクティブ運動前処理システム',
    project_gym_feat_3: '高コントラストなサイバーパンクUI',

    project_dental_category: 'プレミアムヘルスケア',
    project_dental_tagline: '精密レーザー歯科ウェルネス',
    project_dental_desc: '非常にクリーンなスパ感覚の医療ポータル。患者の快適性に重点を置き、レーザー治療の直接選択、歯科チームプレビュー、1クリック予約確認を実装。',
    project_dental_feat_1: '臨床サービスパネル',
    project_dental_feat_2: 'アクティブ確認エンジン',
    project_dental_feat_3: '高コントラストなライトテーマ',

    project_dairy_category: 'オーガニックファームヘリテージ',
    project_dairy_category_tagline: 'A2 ジャージー種の牧草地',
    project_dairy_desc: 'オーガニックな「ファーム・トゥ・テーブル」体験。動的なボトルモデル上で、乳脂肪分やクリーミーさを直感的に調整して表示できる高精度スライダーを搭載。',
    project_dairy_feat_1: '流体乳脂肪分調整スライダー',
    project_dairy_feat_2: 'オーガニックマイクロ検査計',
    project_dairy_feat_3: '無駄のないクリーンな乳製品美学',

    project_salon_category: 'オートクチュール美容＆スパ',
    project_salon_tagline: 'オートクチュール・エステティックスパ',
    project_salon_desc: 'ローズゴールドのブティック美容体験。特別なプレミアムケアの選択、評価スコア、リアルタイムの価格フィードバックを伴う特注の予約サマリーシステム。',
    project_salon_feat_1: 'オーダーメイドのケア選択',
    project_salon_feat_2: 'リアルタイム価格計算エンジン',
    project_salon_feat_3: 'ローズゴールドのアクセントテーマ',

    project_ecommerce_category: 'ハイエンドオーディオ',
    project_ecommerce_tagline: 'オーディオマニア向け金箔イヤホン',
    project_ecommerce_desc: '高級ミニマルハードウェアのEコマース。プレミアムスピーカー、動的なカラースウォッチ、脈動するアコースティックリング、インタラクティブなショッピングカートを展示。',
    project_ecommerce_feat_1: 'ショッピングバッグカウンターバッジ',
    project_ecommerce_feat_2: '色見本バリアントエンジン',
    project_ecommerce_feat_3: 'アコースティックウェーブアニメーション',

    // Devices & Slider Common Labels
    showcase_title: 'モックアップ・ショーケース',
    showcase_protocol: 'ライブシミュレーションプロトコル',
    showcase_interact: 'デバイスのインターフェイスを直接操作できます',
    showcase_scroll: 'スクロールして進行',
    showcase_rendering: '映画的な3Dレンダリング効果',

    // Liquid Glass Lab
    glass_title: '液体ガラスシステム',
    glass_subtitle: 'LIQUID GLASS LAB SHAPEWAY',
    glass_scroll: '下にスクロールしてポートフォリオを表示',

    // Portfolio Grid
    portfolio_showroom: 'デジタルショールームギャラリー',
    portfolio_title: 'エリートケーススタディ',
    portfolio_desc: '3D空間に優雅に浮かぶポートフォリオカード。直接触れて傾け、ホバーし、完全に動作するシミュレーションに展開。',
    portfolio_ready: 'システム接続可能',
    portfolio_launch: '2026年プロトタイプを起動',
    portfolio_view: 'ライブ表示',
    portfolio_case_study: 'ケーススタディ',
    portfolio_scope: 'ソブリンエンジニアリングスコープ',
    portfolio_client: 'クライアント',
    portfolio_launched: 'ローンチ時期',
    portfolio_highlights: 'ハイフィデリティ・ハイライト',
    portfolio_guarantee_title: 'Sunshine Studio のクラフトマンシップ',
    portfolio_guarantee_desc: 'これは、Sunshine Engine ガイドラインに基づいて構築され、コンバージョン率、マイクロインタラクション、そして視覚的なインパクトを最適化した認定プロトタイプです。',

    // Contact Section
    contact_title: 'お問い合わせ',
    contact_subtitle: '安全な概要データ送信',
    contact_desc: '最先端の対話型デジタル体験を展開するため、Sunshine Lab の建築家との安全なドッキング送信を開始します。',
    contact_form_name: '送信者名',
    contact_form_email: '通信ポータル（メールアドレス）',
    contact_form_project: 'プロジェクトの焦点',
    contact_form_msg: '暗号化されたブリーフィング',
    contact_form_submitting: '暗号化マトリクスを送信中...',
    contact_form_submit: 'ブリーフィングを送信',
    contact_form_success: '送信完了。アパーチャロック完了。',
    contact_socials: '調整されたネットワークノード',
    contact_coordinates_title: '空間テレメトリ',
    contact_coordinates_desc: '北緯 47.3769°、東経 8.5417° — スイス',
    contact_end: '映画的な旅の終わり',

    // Warp Text
    warp_title: '宇宙港の移動中',
    warp_desc: 'グリッドマトリクスを再構成中'
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('EN');

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): any => {
    const langDict = translations[language] || translations['EN'];
    return langDict[key] !== undefined ? langDict[key] : (translations['EN'][key] || key);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
