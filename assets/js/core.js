/* Shared 4-language dictionary (ES | EN | IT | FR), mobile menu & form validation */
(function () {
  "use strict";

  const I18N = {
    es: {
      p1_tab: "1 · Editorial Cinético",
      p2_tab: "2 · Radar Global 60fps",
      p3_tab: "3 · Atelier Apilado",
      p4_tab: "4 · Studio Meta Claro",
      nav_services: "Servicios",
      nav_about: "Empresa",
      nav_contact: "Contacto",
      nav_cta: "Cotizar envío",
      nav_menu: "Menú",
      hero_eyebrow: "Alicante · Transitaria Internacional (+10 años)",
      hero_title: "Movemos su carga más allá del horizonte.",
      hero_lead:
        "En Sampe Forwarding SL coordinamos importación y exportación global por mar, aire y carretera, con despacho de aduanas, consolidación y seguimiento continuo desde Alicante.",
      cta_quote: "Solicitar cotización",
      cta_wa: "WhatsApp directo",
      sec_title: "Especialidades",
      sec_intro: "Tres tipos de operación que gestionamos a menudo desde Alicante.",
      sec_1: "Exportación de calzado",
      sec_2: "Exportación de juguetes",
      sec_3: "Importación desde Asia",
      hours_short: "LUN–JUE 08:00–17:30 · VIE 08:00–14:00",
      hours_label: "Horario de oficina",
      hours_full: "Lunes a jueves: 08:00 – 17:30 · Viernes: 08:00 – 14:00 (Sáb y Dom cerrado)",
      map_btn: "Abrir en Google Maps",
      srv_01_tag: "01 / MARÍTIMO · FCL & LCL",
      srv_01_title: "Transporte Marítimo Global",
      srv_01_desc:
        "Contenedor completo y grupaje con planificación portuaria optimizada en costes y tiempos de tránsito.",
      srv_02_tag: "02 / AÉREO · IATA PRIORITY",
      srv_02_title: "Carga Aérea Urgente",
      srv_02_desc:
        "Rutas aéreas prioritarias para mercancía crítica o de alto valor con control documental puerta a puerta.",
      srv_03_tag: "03 / TERRESTRE & ALMACÉN",
      srv_03_title: "Distribución y Consolidación",
      srv_03_desc:
        "Flota nacional y europea (FTL/LTL), consolidación de cargas y almacenaje seguro previo al embarque.",
      srv_04_tag: "04 / ADUANAS & TRACKING",
      srv_04_title: "Despacho Aduanero y Visibilidad",
      srv_04_desc:
        "Gestión integral de DUA, documentación de importación/exportación y seguimiento en tiempo real.",
      about_title: "Precisión operativa desde Alicante para todo el mundo.",
      man_1: "Desde Alicante",
      man_2: "conectamos puertos",
      man_3: "y rutas globales",
      man_4: "con precisión.",
      man_t1: "Alicante · Nuestra sede en C/ Belando, 26",
      man_d1: "Más de 10 años coordinando operaciones de importación y exportación desde el corazón de Alicante hacia todo el mundo.",
      man_t2: "Puerto de Alicante · Operativa portuaria",
      man_d2: "Coordinación directa en muelles de carga, despachos aduaneros y grupaje o contenedor completo.",
      man_t3: "Rutas globales · Mar, Aire y Tierra",
      man_d3: "Conexiones internacionales optimizadas en costes y tiempos con seguimiento continuo.",
      contact_title: "Hablemos de su próximo embarque.",
      form_name: "Nombre y empresa *",
      form_email: "Correo electrónico *",
      form_route: "Ruta / tipo de carga",
      form_msg: "Detalles de la operación *",
      form_rgpd: "Acepto la Política de Privacidad para gestionar esta consulta.",
      form_btn: "Enviar consulta",
      err_req: "Completa nombre, correo y detalles del envío.",
      err_email: "Introduce un correo electrónico válido.",
      err_rgpd: "Debes aceptar la Política de Privacidad.",
      ok_msg: "Validado correctamente. Abriendo cliente de correo hacia santiago@sampefw.com...",
      fab_label: "¿Hablamos?",
      fab_form: "Pedir presupuesto",
      faq_eyebrow: "PREGUNTAS FRECUENTES",
      faq_title: "Dudas habituales antes de enviar.",
      faq_q1: "¿Qué documentación necesito para importar o exportar desde España?",
      faq_a1: "Por lo general basta con la factura comercial, el packing list (lista de contenido con pesos y bultos) y estar dado de alta con número EORI. Según el producto o país, te indicamos si hace falta certificado de origen o algún documento específico antes de embarcar.",
      faq_q2: "¿Cuándo conviene elegir grupaje (LCL) o contenedor completo (FCL)?",
      faq_a2: "Si envías palets sueltos o un volumen pequeño, el grupaje (LCL) te permite compartir contenedor y pagar solo por el espacio ocupado. A partir de unos 12–15 m³ o si necesitas exclusividad y mayor rapidez en destino, suele compensar un contenedor completo (FCL).",
      faq_q3: "¿Gestionáis también el despacho de aduanas (DUA)?",
      faq_a3: "Sí. Tramitamos los despachos de importación y exportación (DUA), revisamos la clasificación arancelaria y coordinamos la inspección si la aduana la requiere para evitar retenciones en puerto o aeropuerto.",
      faq_q4: "¿Con cuánta antelación es recomendable pedir cotización?",
      faq_a4: "En envíos aéreos o por carretera en Europa suele bastar con unos días de margen. Para transporte marítimo internacional recomendamos contactarnos entre 1 y 2 semanas antes de la fecha prevista de carga para asegurar espacio y tarifa."
    },
    en: {
      p1_tab: "1 · Kinetic Editorial",
      p2_tab: "2 · Global Radar 60fps",
      p3_tab: "3 · Stacking Atelier",
      p4_tab: "4 · Studio Meta Light",
      nav_services: "Services",
      nav_about: "Company",
      nav_contact: "Contact",
      nav_cta: "Get a quote",
      nav_menu: "Menu",
      hero_eyebrow: "Alicante · International Freight Forwarder (+10 yrs)",
      hero_title: "Moving your cargo beyond the horizon.",
      hero_lead:
        "At Sampe Forwarding SL we orchestrate global sea, air and road import/export, including customs clearance, consolidation and real-time tracking from Alicante.",
      cta_quote: "Request a quote",
      cta_wa: "Direct WhatsApp",
      sec_title: "Specialities",
      sec_intro: "Three types of operation we handle often from Alicante (pages in Spanish).",
      sec_1: "Footwear exports",
      sec_2: "Toy exports",
      sec_3: "Imports from Asia",
      hours_short: "MON–THU 08:00–17:30 · FRI 08:00–14:00",
      hours_label: "Opening hours",
      hours_full: "Monday to Thursday: 08:00 – 17:30 · Friday: 08:00 – 14:00 (Sat & Sun closed)",
      map_btn: "Open in Google Maps",
      srv_01_tag: "01 / SEA · FCL & LCL",
      srv_01_title: "Global Sea Freight",
      srv_01_desc:
        "Full container and consolidation planning engineered to optimize port costs and transit times.",
      srv_02_tag: "02 / AIR · IATA PRIORITY",
      srv_02_title: "Time-Critical Air Cargo",
      srv_02_desc:
        "Priority air routes for urgent or high-value shipments with end-to-end documentary control.",
      srv_03_tag: "03 / ROAD & WAREHOUSING",
      srv_03_title: "Haulage & Consolidation",
      srv_03_desc:
        "Domestic and European road transport (FTL/LTL), cargo consolidation and secure warehousing.",
      srv_04_tag: "04 / CUSTOMS & TRACKING",
      srv_04_title: "Customs Clearance & Visibility",
      srv_04_desc:
        "Complete customs documentation, clearance management and continuous real-time shipment tracking.",
      about_title: "Operational precision from Alicante to every port.",
      man_1: "From Alicante",
      man_2: "we connect ports",
      man_3: "and global routes",
      man_4: "with precision.",
      man_t1: "Alicante · Headquarters at C/ Belando, 26",
      man_d1: "Over 10 years coordinating import and export operations from the heart of Alicante to worldwide destinations.",
      man_t2: "Port of Alicante · Terminal operations",
      man_d2: "Direct quayside coordination, customs clearance and full or consolidated container loads.",
      man_t3: "Global routes · Sea, Air & Road",
      man_d3: "International shipping lanes optimized for cost and transit times with continuous tracking.",
      contact_title: "Let’s plan your next shipment.",
      form_name: "Name & company *",
      form_email: "Email address *",
      form_route: "Route / cargo type",
      form_msg: "Shipment details *",
      form_rgpd: "I accept the Privacy Policy for handling this inquiry.",
      form_btn: "Send inquiry",
      err_req: "Please fill in name, email and shipment details.",
      err_email: "Please enter a valid email address.",
      err_rgpd: "Please accept the Privacy Policy.",
      ok_msg: "Validated! Opening your email client to santiago@sampefw.com...",
      fab_label: "Let's talk?",
      fab_form: "Request a quote",
      faq_eyebrow: "FAQ",
      faq_title: "Common questions before shipping.",
      faq_q1: "What documents are needed to import or export with Spain?",
      faq_a1: "Usually a commercial invoice, packing list (weights and packages) and an EORI number are enough. Depending on the goods and destination, we advise you upfront on certificates of origin or specific permits.",
      faq_q2: "When should I choose LCL consolidation vs. a full container (FCL)?",
      faq_a2: "For individual pallets or smaller volumes, LCL lets you share container space and pay only for your cargo. From roughly 12–15 cbm upwards—or when speed and exclusivity matter—FCL is usually more cost-effective.",
      faq_q3: "Do you handle customs clearance too?",
      faq_a3: "Yes. We manage import and export customs declarations, verify tariff codes and coordinate inspections if needed so your cargo clears ports and airports smoothly.",
      faq_q4: "How far in advance should I request a freight quote?",
      faq_a4: "A few days are usually enough for air cargo or European road freight. For international sea freight we recommend reaching out 1–2 weeks ahead of loading to secure space and rates."
    },
    it: {
      p1_tab: "1 · Editoriale Cinetico",
      p2_tab: "2 · Radar Globale 60fps",
      p3_tab: "3 · Atelier Impilato",
      p4_tab: "4 · Studio Meta Chiaro",
      nav_services: "Servizi",
      nav_about: "Azienda",
      nav_contact: "Contatti",
      nav_cta: "Richiedi preventivo",
      nav_menu: "Menu",
      hero_eyebrow: "Alicante · Spedizioniere Internazionale (+10 anni)",
      hero_title: "Muoviamo le tue merci oltre l’orizzonte.",
      hero_lead:
        "In Sampe Forwarding SL coordiniamo importazioni ed esportazioni globali via mare, aria e strada, con sdoganamento, consolidamento e tracciamento in tempo reale da Alicante.",
      cta_quote: "Richiedi preventivo",
      cta_wa: "WhatsApp diretto",
      sec_title: "Specialità",
      sec_intro: "Tre tipi di operazione che gestiamo spesso da Alicante (pagine in spagnolo).",
      sec_1: "Esportazione di calzature",
      sec_2: "Esportazione di giocattoli",
      sec_3: "Importazione dall'Asia",
      hours_short: "LUN–GIO 08:00–17:30 · VEN 08:00–14:00",
      hours_label: "Orari di ufficio",
      hours_full: "Lunedì – Giovedì: 08:00 – 17:30 · Venerdì: 08:00 – 14:00 (Sab e Dom chiuso)",
      map_btn: "Apri in Google Maps",
      srv_01_tag: "01 / MARE · FCL & LCL",
      srv_01_title: "Trasporto Marittimo Globale",
      srv_01_desc:
        "Container completi (FCL) e groupage (LCL) con pianificazione portuale ottimizzata per costi e tempi di transito.",
      srv_02_tag: "02 / AEREO · IATA PRIORITY",
      srv_02_title: "Cargo Aereo Urgente",
      srv_02_desc:
        "Rotte aeree prioritarie per merci critiche o di alto valore con controllo documentale porta a porta.",
      srv_03_tag: "03 / STRADA & MAGAZZINO",
      srv_03_title: "Distribuzione e Consolidamento",
      srv_03_desc:
        "Trasporto stradale nazionale ed europeo (FTL/LTL), consolidamento carichi e deposito sicuro pre-imbarco.",
      srv_04_tag: "04 / DOGANA & TRACKING",
      srv_04_title: "Sdoganamento e Visibilità",
      srv_04_desc:
        "Gestione completa della documentazione doganale, pratiche import/export e tracciamento continuo.",
      about_title: "Precisione operativa da Alicante verso il mondo.",
      man_1: "Da Alicante",
      man_2: "colleghiamo porti",
      man_3: "e rotte globali",
      man_4: "con precisione.",
      man_t1: "Alicante · Sede in C/ Belando, 26",
      man_d1: "Oltre 10 anni di esperienza nel coordinamento di import ed export dal cuore di Alicante verso tutto il mondo.",
      man_t2: "Porto di Alicante · Operatività portuale",
      man_d2: "Coordinamento diretto in banchina, sdoganamento e spedizioni FCL o groupage.",
      man_t3: "Rotte globali · Mare, Aria e Strada",
      man_d3: "Connessioni internazionali ottimizzate per costi e tempi con tracciamento continuo.",
      contact_title: "Parliamo della tua prossima spedizione.",
      form_name: "Nome e azienda *",
      form_email: "Indirizzo email *",
      form_route: "Rotta / tipo di merce",
      form_msg: "Dettagli della spedizione *",
      form_rgpd: "Accetto la Privacy Policy per gestire questa richiesta.",
      form_btn: "Invia richiesta",
      err_req: "Compila nome, email e dettagli della spedizione.",
      err_email: "Inserisci un indirizzo email valido.",
      err_rgpd: "Devi accettare la Privacy Policy prima di inviare.",
      ok_msg: "Convalidato! Apertura del client email verso santiago@sampefw.com...",
      fab_label: "Parliamo?",
      fab_form: "Richiedi preventivo",
      faq_eyebrow: "DOMANDE FREQUENTI",
      faq_title: "Domande comuni prima di spedire.",
      faq_q1: "Quali documenti servono per importare o esportare con la Spagna?",
      faq_a1: "Di norma servono fattura commerciale, packing list (pesi e colli) e codice EORI. In base a merce e paese, ti indichiamo in anticipo eventuali certificati di origine o permessi specifici.",
      faq_q2: "Quando conviene il groupage (LCL) rispetto al container completo (FCL)?",
      faq_a2: "Per singoli pallet o piccoli volumi, il groupage (LCL) permette di pagare solo per lo spazio occupato. Oltre i 12–15 m³ o quando serve maggiore rapidità, conviene solitamente un container completo (FCL).",
      faq_q3: "Gestite anche lo sdoganamento?",
      faq_a3: "Sì. Curiamo le pratiche doganali di importazione ed esportazione, verifichiamo i codici doganali e coordiniamo eventuali ispezioni per evitare blocchi in porto o aeroporto.",
      faq_q4: "Con quanto anticipo è consigliabile chiedere un preventivo?",
      faq_a4: "Per spedizioni aeree o stradali in Europa bastano pochi giorni. Per il trasporto marittimo internazionale consigliamo 1–2 settimane prima del carico."
    },
    fr: {
      p1_tab: "1 · Éditorial Cinétique",
      p2_tab: "2 · Radar Global 60fps",
      p3_tab: "3 · Atelier Empilé",
      p4_tab: "4 · Studio Meta Clair",
      nav_services: "Services",
      nav_about: "Entreprise",
      nav_contact: "Contact",
      nav_cta: "Demander un devis",
      nav_menu: "Menu",
      hero_eyebrow: "Alicante · Transitaire International (+10 ans)",
      hero_title: "Nous transportons votre fret au-delà de l’horizon.",
      hero_lead:
        "Chez Sampe Forwarding SL, nous orchestrons vos opérations d’import-export par voie maritime, aérienne et routière, avec dédouanement, groupage et suivi en temps réel depuis Alicante.",
      cta_quote: "Demander un devis",
      cta_wa: "WhatsApp direct",
      sec_title: "Spécialités",
      sec_intro: "Trois types d'opérations que nous gérons souvent depuis Alicante (pages en espagnol).",
      sec_1: "Exportation de chaussures",
      sec_2: "Exportation de jouets",
      sec_3: "Importation depuis l'Asie",
      hours_short: "LUN–JEU 08:00–17:30 · VEN 08:00–14:00",
      hours_label: "Horaires d’ouverture",
      hours_full: "Lundi à jeudi : 08:00 – 17:30 · Vendredi : 08:00 – 14:00 (Sam et Dim fermé)",
      map_btn: "Ouvrir dans Google Maps",
      srv_01_tag: "01 / MARITIME · FCL & LCL",
      srv_01_title: "Fret Maritime Mondial",
      srv_01_desc:
        "Conteneur complet (FCL) et groupage (LCL) avec planification portuaire optimisée en coûts et délais.",
      srv_02_tag: "02 / AÉRIEN · IATA PRIORITY",
      srv_02_title: "Fret Aérien Urgent",
      srv_02_desc:
        "Liaisons aériennes prioritaires pour marchandises urgentes ou à forte valeur avec contrôle documentaire complet.",
      srv_03_tag: "03 / ROUTIER & ENTREPOSAGE",
      srv_03_title: "Transport Routier et Groupage",
      srv_03_desc:
        "Lignes routières nationales et européennes (FTL/LTL), consolidation et entreposage sécurisé avant expédition.",
      srv_04_tag: "04 / DOUANE & SUIVI",
      srv_04_title: "Dédouanement et Traçabilité",
      srv_04_desc:
        "Gestion intégrale des formalités douanières import/export et suivi continu en temps réel.",
      about_title: "Précision opérationnelle depuis Alicante vers le monde entier.",
      man_1: "Depuis Alicante",
      man_2: "nous relions ports",
      man_3: "et routes mondiales",
      man_4: "avec précision.",
      man_t1: "Alicante · Siège au C/ Belando, 26",
      man_d1: "Plus de 10 ans d'expérience dans la coordination d'opérations import-export depuis Alicante vers le monde entier.",
      man_t2: "Port d'Alicante · Opérations portuaires",
      man_d2: "Coordination directe à quai, dédouanement et expéditions FCL ou groupage.",
      man_t3: "Routes mondiales · Mer, Air et Route",
      man_d3: "Liaisons internationales optimisées en coûts et délais avec suivi continu.",
      contact_title: "Parlons de votre prochaine expédition.",
      form_name: "Nom et entreprise *",
      form_email: "Adresse e-mail *",
      form_route: "Trajet / type de marchandise",
      form_msg: "Détails de l’expédition *",
      form_rgpd: "J’accepte la Politique de Confidentialité pour traiter cette demande.",
      form_btn: "Envoyer la demande",
      err_req: "Veuillez renseigner votre nom, e-mail et les détails de l’envoi.",
      err_email: "Veuillez saisir une adresse e-mail valide.",
      err_rgpd: "Veuillez accepter la Politique de Confidentialité.",
      ok_msg: "Validé ! Ouverture de votre messagerie vers santiago@sampefw.com...",
      fab_label: "On en parle ?",
      fab_form: "Demander un devis",
      faq_eyebrow: "QUESTIONS FRÉQUENTES",
      faq_title: "Questions fréquentes avant d'expédier.",
      faq_q1: "Quels documents faut-il pour importer ou exporter avec l'Espagne ?",
      faq_a1: "En général, une facture commerciale, une liste de colisage (poids et colis) et un numéro EORI suffisent. Selon le produit et le pays, nous vous indiquons à l'avance les certificats requis.",
      faq_q2: "Quand choisir le groupage (LCL) ou le conteneur complet (FCL) ?",
      faq_a2: "Pour quelques palettes ou un petit volume, le groupage (LCL) permet de ne payer que l'espace utilisé. À partir d'environ 12–15 m³ ou pour plus de rapidité, le conteneur complet (FCL) est souvent plus avantageux.",
      faq_q3: "Prenez-vous aussi en charge le dédouanement ?",
      faq_a3: "Oui. Nous gérons les déclarations en douane import/export, vérifions la nomenclature et coordonnons les contrôles pour éviter tout blocage au port ou à l'aéroport.",
      faq_q4: "Combien de temps à l'avance demander un devis ?",
      faq_a4: "Pour le fret aérien ou routier en Europe, quelques jours suffisent. Pour le fret maritime international, nous recommandons 1 à 2 semaines avant le chargement."
    }
  };

  window.SAMPE_I18N = I18N;

  function getLang() {
    try {
      const s = localStorage.getItem("sampe_lang");
      if (s && I18N[s]) return s;
    } catch (_) {}
    return "es";
  }

  function applyLang(lang) {
    const d = I18N[lang] || I18N.es;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (d[el.dataset.i18n]) el.textContent = d[el.dataset.i18n];
    });
    document.querySelectorAll("[data-lang-btn]").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.langBtn === lang ? "true" : "false");
    });
    try { localStorage.setItem("sampe_lang", lang); } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLang(getLang());
    document.querySelectorAll("[data-lang-btn]").forEach((b) => {
      b.addEventListener("click", () => applyLang(b.dataset.langBtn));
    });

    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("mainNav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        })
      );
    }

    const form = document.getElementById("contactForm");
    const fb = document.getElementById("formFeedback");
    if (form && fb) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const d = I18N[document.documentElement.lang] || I18N.es;
        const hp = form.querySelector('input[name="website_url"]');
        if (hp && hp.value.trim()) return;
        const name = form.querySelector("#fName").value.trim();
        const email = form.querySelector("#fEmail").value.trim();
        const route = form.querySelector("#fRoute").value.trim();
        const msg = form.querySelector("#fMsg").value.trim();
        const rgpd = form.querySelector("#fRgpd").checked;
        fb.className = "form-feedback";
        if (!name || !email || !msg) {
          fb.textContent = d.err_req; fb.classList.add("is-error"); return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          fb.textContent = d.err_email; fb.classList.add("is-error"); return;
        }
        if (!rgpd) {
          fb.textContent = d.err_rgpd; fb.classList.add("is-error"); return;
        }
        fb.textContent = d.ok_msg; fb.classList.add("is-success");
        window.location.href = `mailto:santiago@sampefw.com?subject=${encodeURIComponent(
          "[Web] " + (route || "Consulta") + " - " + name
        )}&body=${encodeURIComponent(msg + "\n\nEmail: " + email)}`;
      });
    }
  });
})();
