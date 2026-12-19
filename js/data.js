/* ==========================================================================
   js/data.js — Données bilingues (FR / EN) du Portfolio Académique
   Dr Mahuna Jean-Léonardi DJOSSOU, M.D.
   ==========================================================================
   Pour mettre à jour votre portfolio :
   - Ajoutez vos URLs Google Scholar / ResearchGate / GitHub dans profile.externalProfiles.
   - Collez vos liens Google Drive dans credentialsDrive (dossierUrl, folders, items).
   - Ajoutez une publication dans publications (pensez aussi à publications.bib).
   - Puis régénérez le ZIP Netlify : python d:\Projets_Developpement\build_portfolio_zip.py
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Dr Mahuna Jean-Léonardi DJOSSOU, M.D.",
    shortName: "Djossou MJL",
    orcid: "0009-0003-9573-1518",
    orcidUrl: "https://orcid.org/0009-0003-9573-1518",
    emailPrimary: "jeanlonardi@yahoo.fr",
    emailSecondary: "leonardidjossou@gmail.com",
    externalProfiles: {
      linkedin: "https://www.linkedin.com/in/jean-leonardi-djossou-29aa23201",
      googleScholar: "",
      researchGate: "",
      github: ""
    },
    role: {
      fr: "Médecin en spécialisation de Pédiatrie (DFMS, CHU de Martinique) · DES Pédiatrie & Génétique Médicale (Université de Parakou)",
      en: "Pediatric Resident (DFMS, University Hospital of Martinique) · DES in Pediatrics & Medical Genetics (Université de Parakou)"
    },
    affiliations: {
      fr: [
        { icon: "hospital", text: "CHU de Martinique — Site MFME (Réanimation néonatale et pédiatrique), Fort-de-France" },
        { icon: "university", text: "Faculté de Médecine, Université de Parakou & CHUD Borgou-Alibori, Bénin" },
        { icon: "badge", text: "ONMB N° 4460/ONMB/BOR/2024 (Ordre National des Médecins du Bénin)" }
      ],
      en: [
        { icon: "hospital", text: "University Hospital of Martinique — MFME (Neonatal & Pediatric ICU), Fort-de-France" },
        { icon: "university", text: "Faculty of Medicine, Université de Parakou & CHUD Borgou-Alibori, Benin" },
        { icon: "badge", text: "Registered, National Order of Physicians of Benin (ONMB No. 4460/ONMB/BOR/2024)" }
      ]
    },
    metrics: {
      fr: [
        { value: "2", label: "Articles" },
        { value: "9", label: "Congrès" },
        { value: "889", label: "Cohorte thèse" }
      ],
      en: [
        { value: "2", label: "Articles" },
        { value: "9", label: "Talks/Posters" },
        { value: "889", label: "Thesis Cohort" }
      ]
    }
  },

  credentialsDrive: {
    // 34 PDFs filigranés hébergés directement dans assets/credentials/ (zéro Drive, zéro formulaire)
    dossierUrl: "",
    folders: {
      diplomes: {
        access: "direct",
        title: { fr: "01 · Diplômes & Titres", en: "01 · Official Degrees" },
        desc: { fr: "15 pièces · M.D., DES, DFMS, ONMB", en: "15 files · M.D., DES, DFMS, ONMB" },
        files: [
          { title: "Diplôme de Doctorat d'État en Médecine (2024)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/01_Diplome_Doctorat_Etat_Medecine_2024.pdf" },
          { title: "Copie certifiée conforme — Doctorat en Médecine (2026)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/02_Diplome_Doctorat_Copie_Certifiee_Conforme_2026.pdf" },
          { title: "Attestation provisoire de Doctorat en Médecine (2024)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/03_Attestation_Provisoire_Doctorat_2024.pdf" },
          { title: "PV de soutenance de thèse N° 1230 — Mention Honorable (2024)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/04_PV_Soutenance_These_N1230_2024.pdf" },
          { title: "Décision d'admission — 2e Concours National d'Internat (2023)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/05_Decision_Admission_Internat_Hopitaux_2023.pdf" },
          { title: "Certificat de scolarité — DES 3 Pédiatrie, Parakou (2025–2026)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/06_Certificat_Scolarite_DES3_Parakou_2025-2026.pdf" },
          { title: "Attestation d'inscription — DES 3 Pédiatrie, Parakou (2025–2026)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/15_Attestation_Inscription_DES3_Parakou_2025-2026.pdf" },
          { title: "Relevés de notes — DES 1 & DES 2 Pédiatrie (2024–2025)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/13_Releves_Notes_DES_Pediatrie_Parakou_2024-2025.pdf" },
          { title: "Attestation officielle d'admission — DFMS (2026–2027)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/07_Attestation_Admission_DFMS_2026-2027.pdf" },
          { title: "Certificat de scolarité — DFMS UFR Santé Martinique (2026–2027)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/08_Certificat_Scolarite_DFMS_UFR_Sante_Martinique_2026-2027.pdf" },
          { title: "Carte ONMB N° 4460/ONMB/BOR/2024 (2024–2028)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/09_Carte_ONMB_4460_2024-2028.pdf" },
          { title: "Attestation d'inscription — ONMB N° 4460 (2024)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/10_Attestation_Inscription_ONMB_4460_2024.pdf" },
          { title: "Attestation d'exercice de la médecine — ONMB DFMS (2025)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/14_Attestation_Exercice_ONMB_4460_DFMS_2025.pdf" },
          { title: "Attestations de succès MG1 à MG6 — Parakou (6 pages)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/12_Attestations_Succes_MG1_a_MG6_Parakou.pdf" },
          { title: "Diplôme du Baccalauréat Série D (2016)", url: "assets/credentials/01_Diplomes_et_Titres_Officiels/11_Diplome_Baccalaureat_Serie_D_2016.pdf" }
        ]
      },
      stages: {
        access: "direct",
        title: { fr: "02 · Stages hospitaliers", en: "02 · Clinical Rotations" },
        desc: { fr: "3 pièces · CHUD-B/A, CNHU, CHUOP", en: "3 files · CHUD-B/A, CNHU, CHUOP" },
        files: [
          { title: "Attestation de prise de service — CHUD-B/A (2023)", url: "assets/credentials/02_Attestations_Stages_Hospitaliers/01_Attestation_Prise_Service_CHUDBA_2023.pdf" },
          { title: "Attestations des semestres S1 à S4 validés — CHUD-B/A (2023–2025)", url: "assets/credentials/02_Attestations_Stages_Hospitaliers/02_Attestations_Semestres_1_a_4_Valides_CHUDBA_2023-2025.pdf" },
          { title: "Lettre de mise en stage — CNHU-HKM & CHUOP (2026)", url: "assets/credentials/02_Attestations_Stages_Hospitaliers/03_Lettre_Mise_en_Stage_CNHU_HKM_CHUOP_2026.pdf" }
        ]
      },
      congres: {
        access: "direct",
        title: { fr: "03 · Congrès", en: "03 · Congress Talks" },
        desc: { fr: "12 pièces · SoBePed, JSIO 4, AsInAIHB, JS1", en: "12 files · SoBePed, JSIO 4, AsInAIHB, JS1" },
        files: [
          { title: "SoBePed 2026 · CO-21 — Anémie néonatale", url: "assets/credentials/03_Attestations_Communications_Congres/03_Attestation_CO21_SoBePed_2026_Anemie_Neonatale.pdf" },
          { title: "SoBePed 2026 · CO-22 — Bilirubinométrie transcutanée", url: "assets/credentials/03_Attestations_Communications_Congres/04_Attestation_CO22_SoBePed_2026_Bilirubinometrie.pdf" },
          { title: "SoBePed 2026 · CO-71 — Paludisme grave", url: "assets/credentials/03_Attestations_Communications_Congres/05_Attestation_CO71_SoBePed_2026_Paludisme_Grave.pdf" },
          { title: "SoBePed 2026 · CO-72 — Épidémie de rougeole", url: "assets/credentials/03_Attestations_Communications_Congres/06_Attestation_CO72_SoBePed_2026_Rougeole.pdf" },
          { title: "SoBePed 2026 · CO-73 — Détresse respiratoire nourrisson", url: "assets/credentials/03_Attestations_Communications_Congres/07_Attestation_CO73_SoBePed_2026_Detresse_Respiratoire_Nourrisson.pdf" },
          { title: "4es JSIO / IFSIO 2025 — Antibiotiques & paludisme grave", url: "assets/credentials/03_Attestations_Communications_Congres/08_Attestation_JSIO4_IFSIO_2025_Antibiotiques_Paludisme.pdf" },
          { title: "4es JSIO / IFSIO 2025 — Rougeole CHUD-B/A", url: "assets/credentials/03_Attestations_Communications_Congres/09_Attestation_JSIO4_IFSIO_2025_Rougeole.pdf" },
          { title: "1res JS AsInAIHB 2025 — Participation & 2 comms VSPEP (3 pages)", url: "assets/credentials/03_Attestations_Communications_Congres/10_Attestations_AsInAIHB_2025_Participation_et_2_Comms_VSPEP.pdf" },
          { title: "1res JS DMSM / UP 2025 — Poster Rougeole–Tuberculose", url: "assets/credentials/03_Attestations_Communications_Congres/11_Attestation_Communication_Poster_JS1_DMSM_UP_2025_Rougeole_TBC.pdf" },
          { title: "1res JS DMSM / UP 2025 — Attestation de participation", url: "assets/credentials/03_Attestations_Communications_Congres/12_Attestation_Participation_JS1_DMSM_UP_2025.pdf" },
          { title: "Lettre d'invitation officielle — 6e Congrès SoBePed (2026)", url: "assets/credentials/03_Attestations_Communications_Congres/01_Lettre_Invitation_SoBePed_2026.pdf" },
          { title: "Programme officiel — 4es JSIO / IFSIO (2025)", url: "assets/credentials/03_Attestations_Communications_Congres/02_Programme_4e_JSIO_IFSIO_2025.pdf" }
        ]
      },
      certifications: {
        access: "direct",
        title: { fr: "04 · Certifications", en: "04 · Certifications" },
        desc: { fr: "4 pièces · Réanimation NN, DU Drépanocytose, ABH", en: "4 files · Neonatal Resusc., SCD DU, ABH" },
        files: [
          { title: "Réanimation du nouveau-né en salle de naissance (2025)", url: "assets/credentials/04_Certifications_et_Formations/01_Attestation_Reanimation_Nouveau_Ne_Salle_Naissance_2025.pdf" },
          { title: "Autorisation d'inscription — DU Drépanocytose, CHU Martinique (2026–2027)", url: "assets/credentials/04_Certifications_et_Formations/02_Autorisation_Inscription_DU_Drepanocytose_CHU_Martinique_2026-2027.pdf" },
          { title: "Engagement & sensibilisation hémophilie — ABH (16 nov. 2025)", url: "assets/credentials/04_Certifications_et_Formations/03_Attestation_Engagement_Sensibilisation_Hemophilie_ABH_2025.pdf" },
          { title: "Formation ETP hémophilie — ABH / NNHF (15 nov. 2025)", url: "assets/credentials/04_Certifications_et_Formations/04_Attestation_Formation_ETP_Hemophilie_ABH_NNHF_2025.pdf" }
        ]
      }
    },
    items: {
      dfms_stage_mfme:   { type: "stage", access: "direct", driveUrl: "assets/credentials/01_Diplomes_et_Titres_Officiels/08_Certificat_Scolarite_DFMS_UFR_Sante_Martinique_2026-2027.pdf" },
      des_stage_chuop:   { type: "stage", access: "direct", driveUrl: "assets/credentials/02_Attestations_Stages_Hospitaliers/03_Lettre_Mise_en_Stage_CNHU_HKM_CHUOP_2026.pdf" },
      des_stage_cnhu:    { type: "stage", access: "direct", driveUrl: "assets/credentials/02_Attestations_Stages_Hospitaliers/03_Lettre_Mise_en_Stage_CNHU_HKM_CHUOP_2026.pdf" },
      des_stage_chudba:  { type: "stage", access: "direct", driveUrl: "assets/credentials/02_Attestations_Stages_Hospitaliers/02_Attestations_Semestres_1_a_4_Valides_CHUDBA_2023-2025.pdf" },
      poste_citadelle:   { type: "stage", access: "direct", driveUrl: "" },
      dfms_titre:        { type: "diplome", access: "direct", driveUrl: "assets/credentials/01_Diplomes_et_Titres_Officiels/07_Attestation_Admission_DFMS_2026-2027.pdf" },
      des_titre:         { type: "diplome", access: "direct", driveUrl: "assets/credentials/01_Diplomes_et_Titres_Officiels/06_Certificat_Scolarite_DES3_Parakou_2025-2026.pdf" },
      md_diplome:        { type: "diplome", access: "direct", driveUrl: "assets/credentials/01_Diplomes_et_Titres_Officiels/01_Diplome_Doctorat_Etat_Medecine_2024.pdf" },
      internat_laureat:  { type: "diplome", access: "direct", driveUrl: "assets/credentials/01_Diplomes_et_Titres_Officiels/05_Decision_Admission_Internat_Hopitaux_2023.pdf" },
      these_soutenance:  { type: "soutenance", access: "direct", driveUrl: "assets/credentials/01_Diplomes_et_Titres_Officiels/04_PV_Soutenance_These_N1230_2024.pdf" },
      co21_sobeped:      { type: "communication", access: "direct", driveUrl: "assets/credentials/03_Attestations_Communications_Congres/03_Attestation_CO21_SoBePed_2026_Anemie_Neonatale.pdf" },
      co22_sobeped:      { type: "communication", access: "direct", driveUrl: "assets/credentials/03_Attestations_Communications_Congres/04_Attestation_CO22_SoBePed_2026_Bilirubinometrie.pdf" },
      co71_sobeped:      { type: "communication", access: "direct", driveUrl: "assets/credentials/03_Attestations_Communications_Congres/05_Attestation_CO71_SoBePed_2026_Paludisme_Grave.pdf" },
      co72_sobeped:      { type: "communication", access: "direct", driveUrl: "assets/credentials/03_Attestations_Communications_Congres/06_Attestation_CO72_SoBePed_2026_Rougeole.pdf" },
      co73_sobeped:      { type: "communication", access: "direct", driveUrl: "assets/credentials/03_Attestations_Communications_Congres/07_Attestation_CO73_SoBePed_2026_Detresse_Respiratoire_Nourrisson.pdf" },
      jsio_atb_2025:     { type: "communication", access: "direct", driveUrl: "assets/credentials/03_Attestations_Communications_Congres/08_Attestation_JSIO4_IFSIO_2025_Antibiotiques_Paludisme.pdf" },
      jsio_roug_2025:    { type: "communication", access: "direct", driveUrl: "assets/credentials/03_Attestations_Communications_Congres/09_Attestation_JSIO4_IFSIO_2025_Rougeole.pdf" },
      asinaihb_2025:     { type: "communication", access: "direct", driveUrl: "assets/credentials/03_Attestations_Communications_Congres/10_Attestations_AsInAIHB_2025_Participation_et_2_Comms_VSPEP.pdf" },
      poster_rt_2025:    { type: "communication", access: "direct", driveUrl: "assets/credentials/03_Attestations_Communications_Congres/11_Attestation_Communication_Poster_JS1_DMSM_UP_2025_Rougeole_TBC.pdf" },
      cert_reanim_2025:  { type: "certification", access: "direct", driveUrl: "assets/credentials/04_Certifications_et_Formations/01_Attestation_Reanimation_Nouveau_Ne_Salle_Naissance_2025.pdf" },
      cert_du_drepa:     { type: "certification", access: "direct", driveUrl: "assets/credentials/04_Certifications_et_Formations/02_Autorisation_Inscription_DU_Drepanocytose_CHU_Martinique_2026-2027.pdf" },
      cert_jmp_2024:     { type: "certification", access: "direct", driveUrl: "" },
      cert_rech_2024:    { type: "certification", access: "direct", driveUrl: "" },
      cert_abh_2025:     { type: "certification", access: "direct", driveUrl: "assets/credentials/04_Certifications_et_Formations/04_Attestation_Formation_ETP_Hemophilie_ABH_NNHF_2025.pdf" }
    }
  },

  i18n: {
    fr: {
      skipLink: "Aller au contenu principal",
      brandTag: "M.D. · Pédiatrie & Néonatologie",
      navAbout: "À propos",
      navResearch: "Recherche",
      navPubs: "Publications",
      navTeaching: "Enseignement & Clinique",
      navCv: "CV",
      navContact: "Contact",
      ariaMenuOpen: "Ouvrir le menu de navigation",
      ariaMenuClose: "Fermer le menu de navigation",
      ariaThemeToDark: "Passer au thème sombre",
      ariaThemeToLight: "Passer au thème clair",
      ariaLangToggle: "Changer de langue (Français / Anglais)",
      ariaTrajectory: "Parcours hospitalo-universitaire",
      ariaPubFilter: "Filtrer les publications par catégorie",
      footerMeta: "Pédiatrie & Réanimation Néonatale · Fort-de-France & Parakou",
      cvPdfBtn: "Curriculum Vitae & PDF",
      bibBtn: "Exporter BibTeX",
      aboutEyebrow: "Profil académique & clinique",
      aboutTitle: "Pédiatrie, Réanimation Néonatale & Recherche Clinique",
      aboutLead: "Médecin en spécialisation de pédiatrie entre l'Afrique de l'Ouest et les Antilles françaises, engagé dans l'amélioration de la survie néonatale par la ventilation non invasive, l'infectiologie pédiatrique et la standardisation des protocoles d'urgences.",
      bioParagraphs: [
        "Docteur d'État en Médecine de l'Université de Parakou (juin 2024, Thèse N° 1230, Mention Honorable) et lauréat du 2e Concours National d'Internat des Hôpitaux du Bénin (2023), j'effectue mon Diplôme d'Études Spéciales (DES) en Pédiatrie et Génétique Médicale (2023–2028). Depuis novembre 2026, je poursuis ma formation en Diplôme de Formation Médicale Spécialisée (DFMS) au CHU de Martinique (site Maison Femme Mère Enfant, Fort-de-France), en réanimation néonatale et pédiatrique.",
        "Mes travaux portent principalement sur la détresse respiratoire néonatale traitée par pression positive continue (CPAP Dolphin et CPAP à bulles) en contexte à ressources limitées, la morbi-mortalité des pathologies pédiatriques sévères (paludisme grave, rougeole épidémique, anémie du grand prématuré, ictère néonatal) ainsi que l'éthique clinique périnatale et la recherche reproductible sous R."
      ],
      railStatus: "DFMS · CHU de Martinique",
      heroCtaPubs: "Explorer les publications",
      heroCtaCv: "CV officiel PDF (FR)",
      heroCtaContact: "Prendre contact",
      highlightsTitle: "À la une",
      resultsLabelSingular: "référence affichée",
      resultsLabelPlural: "références affichées",
      researchPubLink: "Voir les travaux associés →",
      heroMetrics: [
        { value: "02", label: "Articles", sub: "1 publié · 1 soumis" },
        { value: "09", label: "Communications", sub: "8 orales · 1 poster" },
        { value: "889", label: "Cohorte thèse", sub: "CPAP · Mention Hon." },
        { value: "34", label: "Pièces vérifiées", sub: "Diplômes & certificats" }
      ],
      heroHighlights: [
        { tag: "Thèse de Doctorat · 2024", metric: "889", title: "Thèse N° 1230 — Mention Honorable", desc: "Nouveau-nés analysés sous CPAP · Efficacité et pronostic en réanimation néonatale.", nav: "publications", query: "1230", tone: "ink" },
        { tag: "6e Congrès SoBePed · Déc. 2026", metric: "05", title: "Communications orales certifiées", desc: "CO-21, CO-22, CO-71, CO-72, CO-73 présentées à Cotonou avec QR codes vérifiés.", nav: "publications", query: "SoBePed", tone: "petrol" },
        { tag: "Dossier Officiel · 2026", metric: "34", title: "Titres & certificats archivés", desc: "Diplômes M.D./DES/DFMS, ONMB 4460, stages hospitaliers et 12 attestations de congrès.", nav: "cv", query: "", tone: "ivory" }
      ],
      trajLabels: [
        { period: "2016–2026", place: "Université de Parakou & CHUD-B/A", detail: "M.D. & DES Pédiatrie", region: "Parakou, Bénin", current: false },
        { period: "2026", place: "CNHU-HKM & CHUOP", detail: "Néphrologie & Oncologie pédiatriques", region: "Cotonou · Porto-Novo", current: false },
        { period: "Nov. 2026–Présent", place: "CHU de Martinique (MFME)", detail: "DFMS Réanimation néonatale", region: "Fort-de-France", current: true }
      ],
      interestsTitle: "Domaines de recherche & expertise",
      newsTitle: "Actualités récentes",
      seeAllPubs: "Voir toutes les publications →",
      researchEyebrow: "Programme scientifique",
      researchTitle: "Axes de Recherche",
      researchLead: "Quatre axes complémentaires articulant clinique hospitalière, épidémiologie prospective et recherche d'implémentation en néonatologie et pédiatrie.",
      pubsEyebrow: "Production scientifique",
      pubsTitle: "Publications, Thèse & Communications",
      pubsLead: "Articles évalués par les pairs, manuscrits en cours de valorisation, thèse de doctorat et communications orales ou affichées présentées en congrès.",
      searchPlaceholder: "Filtrer par mot-clé, revue, année...",
      filterAll: "Tout",
      filterArticle: "Articles",
      filterThesis: "Thèse",
      filterManuscript: "En préparation",
      filterOral: "Orales",
      filterPoster: "Posters",
      copyBib: "Copier BibTeX",
      abstractBtn: "Résumé",
      copiedMsg: "Référence BibTeX copiée dans le presse-papiers.",
      noResults: "Aucune référence ne correspond à ce filtre.",
      teachingEyebrow: "Clinique, Pédagogie & Outils",
      teachingTitle: "Enseignement, Réanimation & Méthodologie",
      teachingLead: "Expérience hospitalière en réanimation néonatale et urgences pédiatriques, encadrement clinique, formation des équipes et outils biostatistiques.",
      cvEyebrow: "Parcours complet",
      cvTitle: "Curriculum Vitae Académique",
      cvLead: "Version publique structurée du parcours clinique, académique et scientifique. Les coordonnées complètes des référents sont communiquées sur demande.",
      printCv: "Imprimer / Enregistrer en PDF",
      downloadCvFr: "CV Public PDF (FR)",
      downloadCvEn: "Public CV PDF (EN)",
      credentialsTitle: "Titres & Accréditations",
      credentialsRailLabel: "Titres & Accréditations",
      credentialsRailSub: "34 pièces filigranées · Accès direct",
      credentialsDossierDesc: "Les 34 pièces officielles vérifiées (copies filigranées sans métadonnées) sont intégrées directement au site : ouvrez chaque diplôme, attestation de stage ou certificat de congrès en 1 clic, sans Google Drive ni formulaire.",
      credentialsOpenDrive: "Parcourir les 34 pièces",
      credentialsRequestDossier: "Parcourir les 34 pièces ci-dessous",
      credentialsAccessRestricted: "Ouvrir le PDF filigrané en 1 clic (visionneuse intégrée)",
      credentialsAccessViewOnly: "Ouvrir le certificat PDF filigrané en 1 clic",
      credentialsAccessRequest: "Pièce archivée hors ligne (non encore numérisée)",
      credLabels: {
        diplome: "Voir le diplôme",
        stage: "Voir l'attestation",
        soutenance: "Voir le PV de thèse",
        communication: "Voir le certificat",
        certification: "Voir l'attestation"
      },
      contactEyebrow: "Collaborations & Contacts",
      contactTitle: "Prendre contact",
      contactLead: "Disponible pour collaborations scientifiques en néonatologie/pédiatrie, projets multicentriques, enseignement ou opportunités de fellowship clinique.",
      contactFormTitle: "Envoyer un message direct",
      contactDirectTitle: "Coordonnées académiques & Réseaux",
      formName: "Nom & Titre",
      formEmail: "Adresse courriel",
      formSubject: "Objet",
      formSubjectOptions: [
        "Collaboration scientifique / Recherche",
        "Fellowship / Mobilité clinique",
        "Enseignement / Encadrement",
        "Vérification de titres & justificatifs académiques",
        "Autre demande académique"
      ],
      credSubjectIndex: 3,
      credPrefillTemplate: "Bonjour Dr Djossou,\n\nJe souhaite obtenir un accès vérifié à la pièce suivante ({type}) :\n« {title} »\n\nInstitution / Motif :\nCordialement,",
      toastPrefilled: "Formulaire pré-rempli pour votre demande de vérification académique.",
      formMessage: "Message",
      formSubmit: "Envoyer le message",
      formNote: "Compatible Netlify Forms (envoi direct en ligne) avec ouverture automatique de votre messagerie en aperçu local.",
      toastSent: "Message prêt / envoyé avec succès."
    },
    en: {
      skipLink: "Skip to main content",
      brandTag: "M.D. · Pediatrics & Neonatology",
      navAbout: "About",
      navResearch: "Research",
      navPubs: "Publications",
      navTeaching: "Teaching & Clinical",
      navCv: "CV",
      navContact: "Contact",
      ariaMenuOpen: "Open navigation menu",
      ariaMenuClose: "Close navigation menu",
      ariaThemeToDark: "Switch to dark theme",
      ariaThemeToLight: "Switch to light theme",
      ariaLangToggle: "Switch language (French / English)",
      ariaTrajectory: "Academic and clinical trajectory",
      ariaPubFilter: "Filter publications by category",
      footerMeta: "Pediatrics & Neonatal Intensive Care · Fort-de-France & Parakou",
      cvPdfBtn: "Curriculum Vitae & PDF",
      bibBtn: "Export BibTeX",
      aboutEyebrow: "Academic & Clinical Profile",
      aboutTitle: "Pediatrics, Neonatal Intensive Care & Clinical Research",
      aboutLead: "Pediatric resident training across West Africa and the French Caribbean, focused on improving neonatal survival through non-invasive ventilation, tropical pediatric infectious diseases, and standardized emergency care protocols.",
      bioParagraphs: [
        "I earned my Doctor of Medicine (M.D.) degree from Université de Parakou, Benin (June 2024, Thesis No. 1230, Honorable Mention) after ranking laureate of the 2nd Benin National Hospital Residency Competition (2023). I am completing a 5-year Specialist Diploma (DES) in Pediatrics and Medical Genetics (2023–2028) and, since November 2026, a Diplôme de Formation Médicale Spécialisée (DFMS) in Neonatal and Pediatric Intensive Care at the University Hospital of Martinique (MFME, Fort-de-France).",
        "My clinical research investigates neonatal respiratory distress managed with Continuous Positive Airway Pressure (Dolphin CPAP and bubble CPAP) in resource-limited settings, mortality predictors in severe pediatric conditions (severe malaria, epidemic measles, preterm neonatal anemia, neonatal jaundice), perinatal clinical ethics, and reproducible biostatistics using R."
      ],
      railStatus: "DFMS · CHU de Martinique",
      heroCtaPubs: "Browse publications",
      heroCtaCv: "Public CV PDF (EN)",
      heroCtaContact: "Get in touch",
      highlightsTitle: "Selected Highlights",
      resultsLabelSingular: "reference shown",
      resultsLabelPlural: "references shown",
      researchPubLink: "View related works →",
      heroMetrics: [
        { value: "02", label: "Articles", sub: "1 published · 1 submitted" },
        { value: "09", label: "Congress Talks", sub: "8 oral · 1 poster" },
        { value: "889", label: "Thesis Cohort", sub: "CPAP · Hon. Mention" },
        { value: "34", label: "Verified Files", sub: "Degrees & certificates" }
      ],
      heroHighlights: [
        { tag: "M.D. Thesis · 2024", metric: "889", title: "Thesis No. 1230 — Honorable Mention", desc: "Newborns analyzed on CPAP · Effectiveness and mortality predictors in neonatal ICU.", nav: "publications", query: "1230", tone: "ink" },
        { tag: "6th SoBePed · Dec. 2026", metric: "05", title: "QR-verified oral presentations", desc: "CO-21, CO-22, CO-71, CO-72, CO-73 presented at Palais des Congrès, Cotonou.", nav: "publications", query: "SoBePed", tone: "petrol" },
        { tag: "Verified Dossier · 2026", metric: "34", title: "Official credentials & certificates", desc: "M.D./DES/DFMS degrees, ONMB 4460, clinical rotations, and 12 congress certificates.", nav: "cv", query: "", tone: "ivory" }
      ],
      trajLabels: [
        { period: "2016–2026", place: "Université de Parakou & CHUD-B/A", detail: "M.D. & Pediatrics Residency", region: "Parakou, Benin", current: false },
        { period: "2026", place: "CNHU-HKM & CHUOP", detail: "Pediatric Nephrology & Oncology", region: "Cotonou · Porto-Novo", current: false },
        { period: "Nov. 2026–Present", place: "University Hospital of Martinique (MFME)", detail: "DFMS Neonatal ICU", region: "Fort-de-France", current: true }
      ],
      interestsTitle: "Research Interests & Clinical Focus",
      newsTitle: "Recent News",
      seeAllPubs: "View all publications →",
      researchEyebrow: "Scientific Program",
      researchTitle: "Research Focus",
      researchLead: "Four complementary tracks linking bedside neonatal intensive care, prospective clinical cohorts, and implementation research.",
      pubsEyebrow: "Scholarly Output",
      pubsTitle: "Publications, Thesis & Presentations",
      pubsLead: "Peer-reviewed journal articles, manuscripts in preparation, doctoral thesis, and congress oral and poster presentations.",
      searchPlaceholder: "Filter by keyword, venue, year...",
      filterAll: "All",
      filterArticle: "Articles",
      filterThesis: "Thesis",
      filterManuscript: "In Preparation",
      filterOral: "Oral Talks",
      filterPoster: "Posters",
      copyBib: "Copy BibTeX",
      abstractBtn: "Abstract",
      copiedMsg: "BibTeX entry copied to clipboard.",
      noResults: "No entry matches your current filter.",
      teachingEyebrow: "Clinical Practice, Teaching & Methods",
      teachingTitle: "Teaching, Neonatal Resuscitation & Methodology",
      teachingLead: "Frontline experience in neonatal resuscitation and pediatric emergencies, bedside clinical supervision, staff training, and reproducible R biostatistics.",
      cvEyebrow: "Complete Record",
      cvTitle: "Academic Curriculum Vitae",
      cvLead: "Public academic summary of clinical appointments, medical education, research output, and teaching leadership. Referee contact details are available upon request.",
      printCv: "Print / Save as PDF",
      downloadCvFr: "Public CV PDF (FR)",
      downloadCvEn: "Public CV PDF (EN)",
      credentialsTitle: "Academic Credentials & Certificates",
      credentialsRailLabel: "Verified Credentials",
      credentialsRailSub: "34 watermarked PDFs · Direct view",
      credentialsDossierDesc: "All 34 verified watermarked documents (stripped of metadata) are hosted directly on this site: open any degree, clinical rotation attestation, or congress certificate in 1 click — no Google Drive or request form required.",
      credentialsOpenDrive: "Browse all 34 files",
      credentialsRequestDossier: "Browse all 34 files below",
      credentialsAccessRestricted: "Open watermarked PDF in 1 click (built-in viewer)",
      credentialsAccessViewOnly: "Open watermarked certificate PDF in 1 click",
      credentialsAccessRequest: "Archived offline (scan not yet uploaded)",
      credLabels: {
        diplome: "View Diploma",
        stage: "View Attestation",
        soutenance: "View Defense Record",
        communication: "View Certificate",
        certification: "View Certificate"
      },
      contactEyebrow: "Collaborations & Inquiries",
      contactTitle: "Get in Touch",
      contactLead: "Open to scientific collaborations in neonatology and pediatrics, multicenter studies, clinical teaching, and fellowship inquiries.",
      contactFormTitle: "Send a direct message",
      contactDirectTitle: "Academic Coordinates & Identifiers",
      formName: "Name & Title",
      formEmail: "Email Address",
      formSubject: "Subject",
      formSubjectOptions: [
        "Scientific Collaboration / Research",
        "Clinical Fellowship / Mobility",
        "Teaching & Supervision",
        "Academic Credentials Verification Request",
        "Other Academic Inquiry"
      ],
      credSubjectIndex: 3,
      credPrefillTemplate: "Dear Dr Djossou,\n\nI would like to request verified access to the following document ({type}):\n\"{title}\"\n\nInstitution / Purpose:\nBest regards,",
      toastPrefilled: "Contact form pre-filled for your credential verification request.",
      formMessage: "Message",
      formSubmit: "Send Message",
      formNote: "Netlify Forms ready for live deployment, with automatic email client fallback when previewing locally.",
      toastSent: "Message prepared / sent successfully."
    }
  },

  interests: {
    fr: [
      {
        title: "Ventilation non invasive néonatale (CPAP)",
        desc: "Titration, surveillance et sevrage sous CPAP Dolphin et CPAP à bulles ; facteurs pronostiques de la détresse respiratoire néonatale."
      },
      {
        title: "Néonatologie critique & Prématurité",
        desc: "Prise en charge du grand prématuré (< 1 500 g), maladie des membranes hyalines, anémie néonatale et bilirubinométrie transcutanée."
      },
      {
        title: "Infectiologie & Urgences pédiatriques",
        desc: "Cohortes hospitalières sur le paludisme grave, la rougeole épidémique, le sepsis néonatal et la rationalisation de l'antibiothérapie."
      },
      {
        title: "Méthodologie, R & Protocoles cliniques",
        desc: "Pipelines statistiques reproductibles sous R, audit et standardisation des protocoles d'urgences pédiatriques, éthique périnatale."
      }
    ],
    en: [
      {
        title: "Neonatal Non-Invasive Ventilation (CPAP)",
        desc: "Dolphin CPAP and bubble CPAP titration, monitoring, and weaning; prognostic predictors of neonatal respiratory distress."
      },
      {
        title: "Critical Neonatology & Prematurity",
        desc: "Care of very low birth weight (< 1,500 g) infants, hyaline membrane disease, preterm anemia, and transcutaneous bilirubinometry."
      },
      {
        title: "Pediatric Infectious Diseases & Critical Care",
        desc: "Hospital cohorts on severe pediatric malaria, measles outbreaks, neonatal sepsis, and antibiotic stewardship."
      },
      {
        title: "Biostatistics (R) & Clinical Protocols",
        desc: "Reproducible R analytical workflows, critical audit of pediatric emergency protocols, and perinatal clinical ethics."
      }
    ]
  },

  news: {
    fr: [
      { date: "Déc. 2026", badge: "Congrès", badgeClass: "badge-oral", text: "Présentation de 5 communications orales (CO-21, CO-22, CO-71, CO-72, CO-73) au 6e Congrès de la Société Béninoise de Pédiatrie (SoBePed), Cotonou, et autorisation d'inscription au DU de Drépanocytose (CHU de Martinique)." },
      { date: "Nov. 2026", badge: "DFMS", badgeClass: "badge-thesis", text: "Prise de fonction en DFMS de Pédiatrie (Réanimation néonatale et pédiatrique) au CHU de Martinique — site MFME, Fort-de-France." },
      { date: "Avr.–Juil. 2026", badge: "Stage DES", badgeClass: "badge-poster", text: "Rotation clinique à l'Unité d'Oncologie Pédiatrique (UOP) du CHU Ouémé-Plateau (CHUOP), Porto-Novo." },
      { date: "Fév.–Avr. 2026", badge: "Stage DES", badgeClass: "badge-poster", text: "Rotation clinique en Néphrologie pédiatrique (CUPGM) au CNHU Hubert Koutoukou Maga (CNHU-HKM), Cotonou." },
      { date: "Déc. 2025", badge: "JSIO 4", badgeClass: "badge-oral", text: "Deux communications orales aux 4es Journées des Sciences Infirmières et Obstétricales (Université de Parakou) sur le paludisme grave et la rougeole." },
      { date: "Juin 2024", badge: "Thèse & Article", badgeClass: "badge-published", text: "Soutenance de thèse de Doctorat d'État en Médecine (N° 1230, Mention Honorable) sur la CPAP néonatale et publication dans J Afr Pediatr Genet Med." }
    ],
    en: [
      { date: "Dec. 2026", badge: "Congress", badgeClass: "badge-oral", text: "Presented 5 oral communications (CO-21, CO-22, CO-71, CO-72, CO-73) at the 6th SoBePed Congress, Cotonou; received enrollment authorization for the University Diploma in Sickle Cell Disease (CHU de Martinique)." },
      { date: "Nov. 2026", badge: "DFMS", badgeClass: "badge-thesis", text: "Started DFMS residency in Pediatric and Neonatal Intensive Care at University Hospital of Martinique (MFME), Fort-de-France." },
      { date: "Apr.–Jul. 2026", badge: "Residency", badgeClass: "badge-poster", text: "Clinical rotation in Pediatric Oncology (UOP) at CHU Ouémé-Plateau (CHUOP), Porto-Novo, Benin." },
      { date: "Feb.–Apr. 2026", badge: "Residency", badgeClass: "badge-poster", text: "Clinical rotation in Pediatric Nephrology (CUPGM) at CNHU Hubert Koutoukou Maga (CNHU-HKM), Cotonou." },
      { date: "Dec. 2025", badge: "JSIO 4", badgeClass: "badge-oral", text: "Delivered two oral talks at the 4th Nursing and Obstetrical Sciences Days (Université de Parakou) on severe malaria and measles." },
      { date: "June 2024", badge: "M.D. & Paper", badgeClass: "badge-published", text: "Defended M.D. Thesis (No. 1230, Honorable Mention) on neonatal CPAP at Université de Parakou; co-authored HIV screening article in J Afr Pediatr Genet Med." }
    ]
  },

  researchAxes: {
    fr: [
      {
        title: "1. Ventilation non invasive (CPAP) et détresse respiratoire néonatale",
        status: "Programme principal",
        summary: "Évaluation prospective des performances, des modalités pratiques (Dolphin CPAP, CPAP à bulles) et des déterminants pronostiques de la ventilation spontanée à pression expiratoire positive en unité de néonatologie à ressources limitées.",
        finding: "Cohorte prospective CHUDB/A (2023) : 889 admissions néonatales, dont 335 détresses respiratoires (37,68 %) et 210 nouveau-nés traités par CPAP dans l'analyse princeps (prématurés : 63,8 % ; survie : 56,19 %). Facteurs associés au décès : prématurité (p = 0,016), poids < 1 500 g (p < 0,001), MMH (RP = 1,67 ; p = 0,003), CRP positive (p = 0,004) et Apgar à 5 min < 7 (p = 0,029).",
        tags: ["CPAP néonatale", "Détresse respiratoire", "Prématurité", "Cohorte prospective", "Implémentation"]
      },
      {
        title: "2. Infectiologie pédiatrique, épidémies et pathologies tropicales graves",
        status: "Cohortes 2021–2025",
        summary: "Analyse de grandes séries hospitalières pédiatriques au nord du Bénin portant sur le paludisme grave de l'enfant, la pertinence de la prescription antibiotique concomitante, l'épidémie de rougeole (2022–2025), les co-infections rougeole–tuberculose et le dépistage systématique du VIH.",
        finding: "Travaux présentés au 6e Congrès SoBePed 2026 (CO-71 sur le paludisme grave 2021–2025 ; CO-72 sur la rougeole 2022–2025), aux JSIO 4 (2025) et publiés dans J Afr Pediatr Genet Med (2024).",
        tags: ["Paludisme grave", "Rougeole", "Antibiothérapie", "VIH pédiatrique", "Épidémiologie"]
      },
      {
        title: "3. Hématologie néonatale, ictère et pathologies respiratoires du nourrisson",
        status: "Valorisation en cours",
        summary: "Étude de l'anémie néonatale et de l'évolution de l'hémoglobine chez le grand prématuré (2024–2025), validation des performances diagnostiques de la bilirubinométrie transcutanée non invasive chez le nouveau-né et exploration des détresses respiratoires du nourrisson (1–30 mois).",
        finding: "Trois communications orales dédiées au Congrès SoBePed 2026 (CO-21, CO-22, CO-73), orientées vers l'optimisation du monitorage non invasif et la réduction des prélèvements invasifs en néonatologie.",
        tags: ["Anémie du prématuré", "Bilirubinométrie", "Néonatologie", "Nourrisson"]
      },
      {
        title: "4. Protocoles d'urgences pédiatriques, éthique clinique & biostatistiques",
        status: "Transversal",
        summary: "Audit critique et révision pharmacologique et opérationnelle des protocoles d'urgences pédiatriques (asthme aigu grave, hyperkaliémie néonatale et pédiatrique, états de choc) ; réflexion d'éthique clinique périnatale et développement de workflows statistiques reproductibles sous R.",
        finding: "Recueil officiel révisé des protocoles d'urgences pédiatriques du CHUDB/A et manuscrit d'éthique clinique soumis à Ethics, Medicine and Public Health.",
        tags: ["Protocoles d'urgences", "Éthique périnatale", "R / Biostatistiques", "Qualité des soins"]
      }
    ],
    en: [
      {
        title: "1. Neonatal Non-Invasive Ventilation (CPAP) & Respiratory Distress",
        status: "Core Program",
        summary: "Prospective evaluation of clinical outcomes, implementation workflows (Dolphin CPAP and bubble CPAP), and mortality predictors in resource-limited neonatal intensive care.",
        finding: "Prospective CHUDB/A cohort (2023): 889 neonatal admissions, 335 respiratory distress cases (37.68%), 210 neonates managed on CPAP in the doctoral analysis (63.8% preterm; survival 56.19%). Mortality predictors: prematurity (p = 0.016), birth weight < 1,500 g (p < 0.001), HMD (PR = 1.67; p = 0.003), positive CRP (p = 0.004), and 5-min Apgar < 7 (p = 0.029).",
        tags: ["Neonatal CPAP", "Respiratory Distress", "Prematurity", "Prospective Cohort", "Implementation"]
      },
      {
        title: "2. Pediatric Infectious Diseases & Tropical Critical Care",
        status: "2021–2025 Cohorts",
        summary: "Large hospital-based epidemiological and prognostic cohorts in northern Benin covering severe pediatric malaria, empirical antibiotic stewardship, pediatric measles outbreaks (2022–2025), measles–tuberculosis co-infection, and systematic pediatric HIV screening.",
        finding: "Presented at the 6th SoBePed Congress 2026 (CO-71 on severe malaria 2021–2025; CO-72 on measles 2022–2025), JSIO 4 (2025), and published in J Afr Pediatr Genet Med (2024).",
        tags: ["Severe Malaria", "Measles", "Antibiotic Stewardship", "Pediatric HIV", "Epidemiology"]
      },
      {
        title: "3. Neonatal Hematology, Jaundice & Infant Respiratory Care",
        status: "Active Research",
        summary: "Evaluation of neonatal anemia and hemoglobin trajectories in very preterm infants (2024–2025), diagnostic accuracy of transcutaneous bilirubinometry in newborns, and etiology/prognosis of acute respiratory distress in infants aged 1–30 months.",
        finding: "Three oral presentations at the 2026 SoBePed Congress (CO-21, CO-22, CO-73), advancing non-invasive bedside monitoring in neonatal units.",
        tags: ["Preterm Anemia", "Transcutaneous Bilirubin", "Neonatology", "Infants"]
      },
      {
        title: "4. Pediatric Emergency Protocols, Clinical Ethics & Reproducible Methods",
        status: "Cross-cutting",
        summary: "Critical pharmacological and operational audit of hospital pediatric emergency protocols (acute severe asthma, neonatal/pediatric hyperkalemia, shock states), perinatal ethical deliberation, and reproducible biostatistics in R.",
        finding: "Revised official emergency protocol manual for CHUDB/A pediatrics and clinical ethics manuscript under review at Ethics, Medicine and Public Health.",
        tags: ["Emergency Protocols", "Perinatal Ethics", "R Biostatistics", "Quality of Care"]
      }
    ]
  },

  publications: [
    {
      id: "co21-sobeped-2026",
      year: 2026,
      category: "oral",
      code: "CO-21 · SoBePed 2026",
      credentialKey: "co21_sobeped",
      status: { fr: "Communication orale", en: "Oral presentation" },
      statusClass: "badge-oral",
      title: {
        fr: "Anémie néonatale au Centre Hospitalier Universitaire Départemental du Borgou-Alibori, Parakou (Bénin) en 2024-2025 : fréquence, facteurs associés et évolution de l'hémoglobine chez le grand prématuré.",
        en: "Neonatal anemia at CHUD Borgou-Alibori, Parakou (Benin) in 2024–2025: frequency, associated factors, and hemoglobin evolution in very preterm infants [in French]."
      },
      authors: "Djossou MJL, Kpanidja G, Noudamadjo A",
      venue: {
        fr: "6e Congrès de la Société Béninoise de Pédiatrie (SoBePed), Cotonou, 2–4 décembre 2026",
        en: "6th Congress of the Beninese Society of Pediatrics (SoBePed), Cotonou, Dec. 2–4, 2026"
      },
      bibtex: `@inproceedings{djossou2026co21,
  author    = {Djossou, Mahuna Jean-L{\'e}onardi and Kpanidja, G. and Noudamadjo, A.},
  title     = {An{\'e}mie n{\'e}onatale au Centre Hospitalier Universitaire D{\'e}partemental du Borgou-Alibori, Parakou (B{\'e}nin) en 2024-2025 : fr{\'e}quence, facteurs associ{\'e}s et {\'e}volution de l'h{\'e}moglobine chez le grand pr{\'e}matur{\'e}},
  booktitle = {6e Congr{\`e}s de la Soci{\'e}t{\'e} B{\'e}ninoise de P{\'e}diatrie (SoBePed)},
  year      = {2026},
  address   = {Cotonou, Benin},
  note      = {Communication orale CO-21}
}`
    },
    {
      id: "co22-sobeped-2026",
      year: 2026,
      category: "oral",
      code: "CO-22 · SoBePed 2026",
      credentialKey: "co22_sobeped",
      status: { fr: "Communication orale", en: "Oral presentation" },
      statusClass: "badge-oral",
      title: {
        fr: "Évaluation des performances diagnostiques de la bilirubinométrie transcutanée chez le nouveau-né au Centre Hospitalier Universitaire Départemental de Parakou en 2025, Bénin.",
        en: "Diagnostic performance of transcutaneous bilirubinometry in newborns at CHUD Parakou in 2025, Benin [in French]."
      },
      authors: "Djossou MJL, Noudamadjo A",
      venue: {
        fr: "6e Congrès de la Société Béninoise de Pédiatrie (SoBePed), Cotonou, 2–4 décembre 2026",
        en: "6th Congress of the Beninese Society of Pediatrics (SoBePed), Cotonou, Dec. 2–4, 2026"
      },
      bibtex: `@inproceedings{djossou2026co22,
  author    = {Djossou, Mahuna Jean-L{\'e}onardi and Noudamadjo, A.},
  title     = {{\'E}valuation des performances diagnostiques de la bilirubinom{\'e}trie transcutan{\'e}e chez le nouveau-n{\'e} au Centre Hospitalier Universitaire D{\'e}partemental de Parakou en 2025, B{\'e}nin},
  booktitle = {6e Congr{\`e}s de la Soci{\'e}t{\'e} B{\'e}ninoise de P{\'e}diatrie (SoBePed)},
  year      = {2026},
  address   = {Cotonou, Benin},
  note      = {Communication orale CO-22}
}`
    },
    {
      id: "co71-sobeped-2026",
      year: 2026,
      category: "oral",
      code: "CO-71 · SoBePed 2026",
      credentialKey: "co71_sobeped",
      status: { fr: "Communication orale", en: "Oral presentation" },
      statusClass: "badge-oral",
      title: {
        fr: "Fréquence, présentation clinique et facteurs associés au décès par paludisme grave de l'enfant de 2021 à 2025 au Centre Hospitalier Universitaire Départemental de Parakou, Bénin.",
        en: "Frequency, clinical presentation, and predictors of mortality in pediatric severe malaria from 2021 to 2025 at CHUD Parakou, Benin [in French]."
      },
      authors: "Djossou MJL, Noudamadjo A, Agbeille-Mohamed F, Tossou M",
      venue: {
        fr: "6e Congrès de la Société Béninoise de Pédiatrie (SoBePed), Cotonou, 2–4 décembre 2026",
        en: "6th Congress of the Beninese Society of Pediatrics (SoBePed), Cotonou, Dec. 2–4, 2026"
      },
      bibtex: `@inproceedings{djossou2026co71,
  author    = {Djossou, Mahuna Jean-L{\'e}onardi and Noudamadjo, A. and Agbeille-Mohamed, F. and Tossou, M.},
  title     = {Fr{\'e}quence, pr{\'e}sentation clinique et facteurs associ{\'e}s au d{\'e}c{\`e}s par paludisme grave de l'enfant de 2021 {\`a} 2025 au Centre Hospitalier Universitaire D{\'e}partemental de Parakou, B{\'e}nin},
  booktitle = {6e Congr{\`e}s de la Soci{\'e}t{\'e} B{\'e}ninoise de P{\'e}diatrie (SoBePed)},
  year      = {2026},
  address   = {Cotonou, Benin},
  note      = {Communication orale CO-71}
}`
    },
    {
      id: "co72-sobeped-2026",
      year: 2026,
      category: "oral",
      code: "CO-72 · SoBePed 2026",
      credentialKey: "co72_sobeped",
      status: { fr: "Communication orale", en: "Oral presentation" },
      statusClass: "badge-oral",
      title: {
        fr: "Épidémie de rougeole chez les enfants hospitalisés au Centre Hospitalier Universitaire Départemental de Parakou, Bénin, de 2022 à 2025 : aspects cliniques et facteurs associés au décès.",
        en: "Measles outbreak among hospitalized children at CHUD Parakou, Benin (2022–2025): clinical features and mortality risk factors [in French]."
      },
      authors: "Djossou MJL, Noudamadjo A",
      venue: {
        fr: "6e Congrès de la Société Béninoise de Pédiatrie (SoBePed), Cotonou, 2–4 décembre 2026",
        en: "6th Congress of the Beninese Society of Pediatrics (SoBePed), Cotonou, Dec. 2–4, 2026"
      },
      bibtex: `@inproceedings{djossou2026co72,
  author    = {Djossou, Mahuna Jean-L{\'e}onardi and Noudamadjo, A.},
  title     = {{\'E}pid{\'e}mie de rougeole chez les enfants hospitalis{\'e}s au Centre Hospitalier Universitaire D{\'e}partemental de Parakou, B{\'e}nin, de 2022 {\`a} 2025 : aspects cliniques et facteurs associ{\'e}s au d{\'e}c{\`e}s},
  booktitle = {6e Congr{\`e}s de la Soci{\'e}t{\'e} B{\'e}ninoise de P{\'e}diatrie (SoBePed)},
  year      = {2026},
  address   = {Cotonou, Benin},
  note      = {Communication orale CO-72}
}`
    },
    {
      id: "co73-sobeped-2026",
      year: 2026,
      category: "oral",
      code: "CO-73 · SoBePed 2026",
      credentialKey: "co73_sobeped",
      status: { fr: "Communication orale", en: "Oral presentation" },
      statusClass: "badge-oral",
      title: {
        fr: "Détresse respiratoire chez le nourrisson de 1 à 30 mois : aspects cliniques, étiologiques et pronostiques au Centre Hospitalier Universitaire Départemental de Parakou en 2024, Bénin.",
        en: "Respiratory distress in infants aged 1 to 30 months: clinical, etiological, and prognostic aspects at CHUD Parakou in 2024, Benin [in French]."
      },
      authors: "Djossou MJL, Kpanidja G",
      venue: {
        fr: "6e Congrès de la Société Béninoise de Pédiatrie (SoBePed), Cotonou, 2–4 décembre 2026",
        en: "6th Congress of the Beninese Society of Pediatrics (SoBePed), Cotonou, Dec. 2–4, 2026"
      },
      bibtex: `@inproceedings{djossou2026co73,
  author    = {Djossou, Mahuna Jean-L{\'e}onardi and Kpanidja, G.},
  title     = {D{\'e}tresse respiratoire chez le nourrisson de 1 {\`a} 30 mois : aspects cliniques, {\'e}tiologiques et pronostiques au Centre Hospitalier Universitaire D{\'e}partemental de Parakou en 2024, B{\'e}nin},
  booktitle = {6e Congr{\`e}s de la Soci{\'e}t{\'e} B{\'e}ninoise de P{\'e}diatrie (SoBePed)},
  year      = {2026},
  address   = {Cotonou, Benin},
  note      = {Communication orale CO-73}
}`
    },
    {
      id: "togbenon-ethics-review",
      year: 2026,
      category: "article",
      code: "ISSN 2352-5533",
      status: { fr: "Soumis / En révision", en: "Submitted / Under review" },
      statusClass: "badge-review",
      title: {
        fr: "\"Choosing Death to Avoid Dishonor\": A Clinical Ethics Dilemma Case in a Benin Obstetric Emergency Unit.",
        en: "\"Choosing Death to Avoid Dishonor\": A Clinical Ethics Dilemma Case in a Benin Obstetric Emergency Unit."
      },
      authors: "Togbenon NDL, Atade SR, Klikpezo R, Mfomadjou H, Tamegnon DM, Djossou MJL, Brun LVC",
      venue: {
        fr: "Ethics, Medicine and Public Health [Soumis / en révision]",
        en: "Ethics, Medicine and Public Health [Submitted / under review]"
      },
      bibtex: `@article{togbenon2025choosing,
  author  = {Togbenon, N. D. L. and Atade, S. R. and Klikpezo, R. and Mfomadjou, H. and Tamegnon, D. M. and Djossou, Mahuna Jean-L{\'e}onardi and Brun, L. V. C.},
  title   = {"Choosing Death to Avoid Dishonor": A Clinical Ethics Dilemma Case in a Benin Obstetric Emergency Unit},
  journal = {Ethics, Medicine and Public Health},
  year    = {2025},
  issn    = {2352-5533},
  note    = {Submitted / under review}
}`
    },
    {
      id: "ms-cpap-2026",
      year: 2026,
      category: "manuscript",
      code: "Manuscrit",
      status: { fr: "En préparation", en: "In preparation" },
      statusClass: "badge-review",
      title: {
        fr: "Caractéristiques et résultats de prise en charge des détresses respiratoires néonatales sous CPAP au CHUDB/A en 2023 (valorisation de la thèse).",
        en: "Neonatal respiratory distress managed with CPAP at CHUDB/A in 2023 (doctoral thesis manuscript)."
      },
      authors: "Djossou MJL et al.",
      venue: {
        fr: "Département Mère et Enfant, Université de Parakou — Manuscrit en préparation",
        en: "Department of Mother & Child Health, Université de Parakou — Manuscript in preparation"
      },
      bibtex: `@unpublished{djossou_cpap_ms,
  author = {Djossou, Mahuna Jean-L{\'e}onardi and others},
  title  = {Caract{\'e}ristiques et r{\'e}sultats de prise en charge des d{\'e}tresses respiratoires n{\'e}onatales sous CPAP au CHUDB/A en 2023},
  note   = {Manuscript in preparation, CHUDB/A, Parakou},
  year   = {2026}
}`
    },
    {
      id: "ms-rougeole-2026",
      year: 2026,
      category: "manuscript",
      code: "Manuscrit",
      status: { fr: "En préparation", en: "In preparation" },
      statusClass: "badge-review",
      title: {
        fr: "Aspects épidémiologiques, cliniques et évolutifs de la rougeole pédiatrique au CHUDB/A de 2022 à 2025.",
        en: "Epidemiological, clinical, and outcome trends of pediatric measles at CHUDB/A (2022–2025)."
      },
      authors: "Djossou MJL et al.",
      venue: {
        fr: "Service de Pédiatrie, CHUDB/A, Parakou — Manuscrit en préparation",
        en: "Department of Pediatrics, CHUDB/A, Parakou — Manuscript in preparation"
      },
      bibtex: `@unpublished{djossou_measles_ms,
  author = {Djossou, Mahuna Jean-L{\'e}onardi and others},
  title  = {Aspects {\'e}pid{\'e}miologiques, cliniques et {\'e}volutifs de la rougeole p{\'e}diatrique au CHUDB/A de 2022 {\`a} 2025},
  note   = {Manuscript in preparation, CHUDB/A, Parakou},
  year   = {2026}
}`
    },
    {
      id: "jsio-atb-2025",
      year: 2025,
      category: "oral",
      code: "JSIO 4 · Déc. 2025",
      credentialKey: "jsio_atb_2025",
      status: { fr: "Communication orale", en: "Oral presentation" },
      statusClass: "badge-oral",
      title: {
        fr: "Prescription des antibiotiques dans le paludisme grave en 2023, mythe ou réalité.",
        en: "Antibiotic prescribing in severe malaria in 2023: myth or reality [in French]."
      },
      authors: "Djossou MJL et al.",
      venue: {
        fr: "4es Journées des Sciences Infirmières et Obstétricales (JSIO 4), IFSIO, Université de Parakou, 16–18 déc. 2025",
        en: "4th Nursing and Obstetrical Sciences Days (JSIO 4), IFSIO, Université de Parakou, Dec. 16–18, 2025"
      },
      bibtex: `@inproceedings{djossou2025jsio_atb,
  author    = {Djossou, Mahuna Jean-L{\'e}onardi},
  title     = {Prescription des antibiotiques dans le paludisme grave en 2023, mythe ou r{\'e}alit{\'e}},
  booktitle = {4es Journ{\'e}es des Sciences Infirmi{\`e}res et Obst{\'e}tricales (JSIO 4), IFSIO, Universit{\'e} de Parakou},
  year      = {2025},
  address   = {Parakou, Benin}
}`
    },
    {
      id: "jsio-rougeole-2025",
      year: 2025,
      category: "oral",
      code: "JSIO 4 · Déc. 2025",
      credentialKey: "jsio_roug_2025",
      status: { fr: "Communication orale", en: "Oral presentation" },
      statusClass: "badge-oral",
      title: {
        fr: "Aspects épidémiologiques, cliniques, et évolutifs des enfants atteints de rougeole dans le service de pédiatrie du CHU départemental du Borgou/Alibori de 2022 à 2025.",
        en: "Epidemiological, clinical, and outcome profile of children with measles at CHUD Borgou/Alibori from 2022 to 2025 [in French]."
      },
      authors: "Djossou MJL et al.",
      venue: {
        fr: "4es Journées des Sciences Infirmières et Obstétricales (JSIO 4), IFSIO, Université de Parakou, 16–18 déc. 2025",
        en: "4th Nursing and Obstetrical Sciences Days (JSIO 4), IFSIO, Université de Parakou, Dec. 16–18, 2025"
      },
      bibtex: `@inproceedings{djossou2025jsio_rougeole,
  author    = {Djossou, Mahuna Jean-L{\'e}onardi},
  title     = {Aspects {\'e}pid{\'e}miologiques, cliniques, et {\'e}volutifs des enfants atteints de rougeole dans le service de p{\'e}diatrie du CHU d{\'e}partemental du Borgou/Alibori de 2022 {\`a} 2025},
  booktitle = {4es Journ{\'e}es des Sciences Infirmi{\`e}res et Obst{\'e}tricales (JSIO 4), IFSIO, Universit{\'e} de Parakou},
  year      = {2025},
  address   = {Parakou, Benin}
}`
    },
    {
      id: "asinaihb-cpap-2025",
      year: 2025,
      category: "oral",
      code: "AsInAIHB · Juin 2025",
      credentialKey: "asinaihb_2025",
      status: { fr: "Communication orale", en: "Oral presentation" },
      statusClass: "badge-oral",
      title: {
        fr: "Profils épidémiologique, clinique, thérapeutique et évolutif des détresses respiratoires néonatales sous VSPEP dans le service de pédiatrie du CHUD Borgou en 2023.",
        en: "Epidemiological, clinical, therapeutic, and outcome profiles of neonatal respiratory distress under CPAP at CHUD Borgou in 2023 [in French]."
      },
      authors: "Djossou MJL",
      venue: {
        fr: "1res Journées Scientifiques de l'Interne des Hôpitaux du Bénin (AsInAIHB), FSS/UAC, Cotonou, 26–28 juin 2025",
        en: "1st Scientific Days of Hospital Residents of Benin (AsInAIHB), FSS/UAC, Cotonou, June 26–28, 2025"
      },
      bibtex: `@inproceedings{djossou2025asinaihb,
  author    = {Djossou, Mahuna Jean-L{\'e}onardi},
  title     = {Profils {\'e}pid{\'e}miologique, clinique, th{\'e}rapeutique et {\'e}volutif des d{\'e}tresses respiratoires n{\'e}onatales sous VSPEP dans le service de p{\'e}diatrie du CHUD Borgou en 2023},
  booktitle = {1res Journ{\'e}es Scientifiques de l'Interne des H{\^o}pitaux du B{\'e}nin (AsInAIHB), FSS/UAC},
  year      = {2025},
  address   = {Cotonou, Benin}
}`
    },
    {
      id: "poster-rt-2025",
      year: 2025,
      category: "poster",
      code: "Poster · Mai 2025",
      credentialKey: "poster_rt_2025",
      status: { fr: "Communication affichée", en: "Poster" },
      statusClass: "badge-poster",
      title: {
        fr: "Rougeole-Tuberculose : à propos d'un cas au Centre Hospitalier Universitaire du Borgou en 2024.",
        en: "Measles-Tuberculosis co-infection: a case report at CHUD Borgou in 2024 [in French]."
      },
      authors: "Djossou MJL et al.",
      venue: {
        fr: "1res Journées Scientifiques du Département de Médecine et Spécialités Médicales, CHUDB/A, Parakou, 8–10 mai 2025",
        en: "1st Scientific Days of Medicine & Medical Specialties, CHUDB/A, Parakou, May 8–10, 2025"
      },
      bibtex: `@inproceedings{djossou2025poster_rt,
  author    = {Djossou, Mahuna Jean-L{\'e}onardi},
  title     = {Rougeole-Tuberculose : {\`a} propos d'un cas au Centre Hospitalier Universitaire du Borgou en 2024},
  booktitle = {1res Journ{\'e}es Scientifiques du D{\'e}partement de M{\'e}decine et Sp{\'e}cialit{\'e}s M{\'e}dicales, CHUDB/A},
  year      = {2025},
  address   = {Parakou, Benin},
  note      = {Poster}
}`
    },
    {
      id: "noudamadjo-hiv-2024",
      year: 2024,
      category: "article",
      code: "J Afr Pediatr Genet Med",
      status: { fr: "Article publié", en: "Published article" },
      statusClass: "badge-published",
      title: {
        fr: "Dépistage systématique du VIH chez les enfants admis dans le service de pédiatrie du CHUD-B/A (Bénin) en 2023.",
        en: "Systematic HIV screening among children admitted to the pediatric department of CHUD-B/A (Benin) in 2023 [in French]."
      },
      authors: "Noudamadjo A, Kpanidja MG, Djossou MJ-L, Dohou C, Bagan S, Fado E",
      venue: {
        fr: "Journal Africain de Pédiatrie et de Génétique Médicale (J Afr Pediatr Genet Med). 2024;23:42-45.",
        en: "Journal Africain de Pédiatrie et de Génétique Médicale (J Afr Pediatr Genet Med). 2024;23:42-45."
      },
      bibtex: `@article{noudamadjo2024vih,
  author  = {Noudamadjo, A. and Kpanidja, M. G. and Djossou, M. J.-L. and Dohou, C. and Bagan, S. and Fado, E.},
  title   = {D{\'e}pistage syst{\'e}matique du VIH chez les enfants admis dans le service de p{\'e}diatrie du CHUD-B/A (B{\'e}nin) en 2023},
  journal = {Journal Africain de P{\'e}diatrie et de G{\'e}n{\'e}tique M{\'e}dicale},
  year    = {2024},
  volume  = {23},
  pages   = {42--45}
}`
    },
    {
      id: "these-cpap-2024",
      year: 2024,
      category: "thesis",
      code: "Thèse M.D. · N° 1230",
      credentialKey: "these_soutenance",
      status: { fr: "Thèse de Doctorat · Mention Honorable", en: "M.D. Thesis · Honorable Mention" },
      statusClass: "badge-thesis",
      title: {
        fr: "Caractéristiques et résultats de prise en charge des détresses respiratoires néonatales sous ventilation spontanée à pression expiratoire positive dans l'unité de néonatologie du CHUDB/A en 2023.",
        en: "Characteristics and Outcomes of Neonatal Respiratory Distress Managed with Continuous Positive Airway Pressure in the Neonatology Unit of CHUDB/A in 2023 [in French]."
      },
      authors: "Djossou MJL (Directeur : Pr J. D. ADÉDÉMY)",
      venue: {
        fr: "Thèse pour le Doctorat d'État en Médecine, Faculté de Médecine, Université de Parakou, Bénin. Juin 2024.",
        en: "M.D. Thesis, Faculty of Medicine, Université de Parakou, Benin. June 2024."
      },
      abstract: {
        fr: "Étude prospective descriptive et analytique (15 janv. au 31 août 2023) incluant 889 admissions néonatales au CHUDB/A, dont 335 détresses respiratoires (37,68 %) et 210 nouveau-nés traités par CPAP (prématurés : 63,8 % ; Dolphin CPAP : 71,43 %). Diagnostics dominants : infection néonatale (53,81 %), asphyxie (35,71 %), troubles métaboliques (32,38 %), maladie des membranes hyalines (27,62 %). Survie sous CPAP : 56,19 %. Facteurs associés au décès : prématurité (p = 0,016), poids < 1 500 g (p < 0,001), MMH (RP = 1,67 ; p = 0,003), CRP positive (p = 0,004) et score d'Apgar à 5 min < 7 (p = 0,029).",
        en: "Prospective descriptive and analytical study (Jan 15–Aug 31, 2023) covering 889 neonatal admissions at CHUDB/A, including 335 respiratory distress cases (37.68%) and 210 neonates managed on CPAP (preterm: 63.8%; Dolphin CPAP: 71.43%). Main diagnoses: neonatal infection (53.81%), asphyxia (35.71%), metabolic disorders (32.38%), hyaline membrane disease (27.62%). Survival on CPAP: 56.19%. Mortality predictors: prematurity (p = 0.016), birth weight < 1,500 g (p < 0.001), HMD (PR = 1.67; p = 0.003), positive CRP (p = 0.004), 5-min Apgar < 7 (p = 0.029)."
      },
      bibtex: `@phdthesis{djossou2024these,
  author  = {Djossou, Mahuna Jean-L{\'e}onardi},
  title   = {Caract{\'e}ristiques et r{\'e}sultats de prise en charge des d{\'e}tresses respiratoires n{\'e}onatales sous ventilation spontan{\'e}e {\`a} pression expiratoire positive dans l'unit{\'e} de n{\'e}onatologie du CHUDB/A en 2023},
  school  = {Facult{\'e} de M{\'e}decine, Universit{\'e} de Parakou},
  year    = {2024},
  month   = {jun},
  type    = {Th{\`e}se de Doctorat en M{\'e}decine (N{\textdegree} 1230, Mention Honorable)},
  address = {Parakou, Benin}
}`
    }
  ],

  teaching: {
    fr: {
      clinicalHeading: "Compétences cliniques en réanimation néonatale & pédiatrique",
      clinicalSkills: [
        {
          title: "Ventilation non invasive néonatale",
          desc: "CPAP Dolphin et CPAP à bulles : indication, titration des pressions, surveillance clinique et sevrage."
        },
        {
          title: "Réanimation en salle de naissance",
          desc: "Stabilisation immédiate du nouveau-né à risque (ventilation au masque, massage cardiaque externe ; formation certifiante juin 2025)."
        },
        {
          title: "Néonatologie critique",
          desc: "Prématurité et faible poids de naissance (< 1 500 g), maladie des membranes hyalines, asphyxie périnatale, infections néonatales et troubles métaboliques."
        },
        {
          title: "Urgences & soins intensifs pédiatriques",
          desc: "Paludisme grave, méningites, sepsis, états de choc, dénutrition aiguë sévère et révision des protocoles d'urgences hospitaliers (AAG, hyperkaliémie, chocs)."
        }
      ],
      pedagogyHeading: "Enseignement, Encadrement & Leadership",
      pedagogyItems: [
        "Encadrement clinique au lit du malade d'externes et étudiants en médecine (5e année) au CHUDB/A (Parakou) et au CNHU-HKM (Cotonou).",
        "Animation d'ateliers pratiques de réanimation du nouveau-né en salle de naissance (approche HBB — Helping Babies Breathe) pour les équipes de maternité et étudiants.",
        "Membre de jury d'examens cliniques et de soutenances de Licence des étudiantes sages-femmes (IFSIO, Université de Parakou).",
        "Responsable élu des médecins en spécialisation de Pédiatrie et Génétique Médicale (Faculté de Médecine de Parakou, 2023–2026) : coordination académique et élaboration d'outils d'évaluation de 3e cycle.",
        "Directeur du Comité de Recherche Scientifique et Échanges (IFMSA Parakou, 2020–2026) et animateur d'ateliers d'initiation à la recherche médicale pour internes (2024)."
      ],
      methodsHeading: "Biostatistiques, Protocoles & Outils scientifiques",
      methodsTags: [
        "R (analyses reproductibles & régression logistique)",
        "STATA & SPSS",
        "Quarto & R Markdown",
        "Zotero & BibTeX / Vancouver",
        "Conception de protocoles (STROBE / CLERB-UB)",
        "Audit de protocoles cliniques"
      ]
    },
    en: {
      clinicalHeading: "Clinical Skills in Neonatal Resuscitation & Pediatrics",
      clinicalSkills: [
        {
          title: "Non-Invasive Neonatal Ventilation",
          desc: "Dolphin CPAP and bubble CPAP: clinical indication, pressure titration, monitoring, and weaning protocols."
        },
        {
          title: "Delivery Room Resuscitation",
          desc: "Immediate stabilization of high-risk newborns (bag-mask ventilation, chest compressions; certified practical training, June 2025)."
        },
        {
          title: "Critical Neonatal Conditions",
          desc: "Extreme/very low birth weight (< 1,500 g), hyaline membrane disease, perinatal asphyxia, neonatal sepsis, and metabolic disorders."
        },
        {
          title: "Pediatric Emergencies & Critical Care",
          desc: "Severe malaria, meningitis, sepsis, shock states, severe acute malnutrition, and revision of hospital emergency protocols (severe asthma, hyperkalemia, shock)."
        }
      ],
      pedagogyHeading: "Teaching, Bedside Mentoring & Leadership",
      pedagogyItems: [
        "Bedside clinical teaching and supervision of medical students and externs at CHUDB/A (Parakou) and CNHU-HKM (Cotonou).",
        "Practical workshops on delivery room neonatal resuscitation (Helping Babies Breathe methodology) for maternity staff and medical trainees.",
        "Jury member for clinical exams and Bachelor's thesis defenses of midwifery students (IFSIO, Université de Parakou).",
        "Elected Representative of Pediatric & Medical Genetics Residents (Université de Parakou, 2023–2026): academic coordination and postgraduate evaluation tools.",
        "Director of the Scientific Research & Exchange Committee (IFMSA Parakou, 2020–2026) and facilitator of medical research initiation workshops for hospital residents (2024)."
      ],
      methodsHeading: "Biostatistics, Research Design & Scientific Stack",
      methodsTags: [
        "R (reproducible analysis & logistic regression)",
        "STATA & SPSS",
        "Quarto & R Markdown",
        "Zotero & BibTeX / Vancouver",
        "Clinical Protocol Design (STROBE)",
        "Clinical Guideline Auditing"
      ]
    }
  },

  cv: {
    fr: {
      experienceHeading: "Expérience clinique",
      experience: [
        {
          period: "Nov. 2026 – présent",
          credentialKey: "dfms_stage_mfme",
          title: "Médecin en DFMS de Pédiatrie — Réanimation néonatale et pédiatrique",
          place: "CHU de Martinique (site Maison Femme Mère Enfant, MFME), Fort-de-France",
          bullets: [
            "Prise en charge des nouveau-nés prématurés et à terme et d'enfants en situation critique en unité de réanimation.",
            "Participation aux gardes hospitalières, visites médicales et réunions cliniques pluridisciplinaires."
          ]
        },
        {
          period: "Avr. – Juil. 2026",
          credentialKey: "des_stage_chuop",
          title: "Interne des Hôpitaux — Unité d'Oncologie Pédiatrique (UOP)",
          place: "Centre Hospitalier Universitaire de l'Ouémé-Plateau (CHUOP), Porto-Novo, Bénin",
          bullets: [
            "Suivi clinique de patients atteints de leucémies, lymphomes et tumeurs solides pédiatriques.",
            "Administration, surveillance et gestion des complications des protocoles de chimiothérapie."
          ]
        },
        {
          period: "Fév. – Avr. 2026",
          credentialKey: "des_stage_cnhu",
          title: "Interne des Hôpitaux — Néphrologie pédiatrique (CUPGM)",
          place: "CNHU Hubert Koutoukou Maga (CNHU-HKM), Cotonou, Bénin",
          bullets: [
            "Prise en charge diagnostique et thérapeutique des néphropathies aiguës et chroniques de l'enfant.",
            "Encadrement clinique au lit du malade d'étudiants en médecine."
          ]
        },
        {
          period: "2023 – Nov. 2026",
          credentialKey: "des_stage_chudba",
          title: "Interne des Hôpitaux — Pédiatrie et Néonatologie",
          place: "CHU Départemental du Borgou et de l'Alibori (CHUDB/A), Parakou, Bénin · Superviseurs : Pr J. D. ADÉDÉMY, Pr J. AGOSSOU",
          bullets: [
            "Ventilation non invasive néonatale (CPAP Dolphin, CPAP à bulles : réglage, surveillance, sevrage) et réanimation en salle de naissance.",
            "Prise en charge des urgences néonatales et pédiatriques critiques (prématurité < 1 500 g, asphyxie périnatale, sepsis, paludisme grave, méningites, dénutrition aiguë sévère).",
            "Participation active aux staffs hospitaliers, audits de morbi-mortalité et recherches cliniques du département Mère-Enfant."
          ]
        },
        {
          period: "2022 – 2023",
          credentialKey: "poste_citadelle",
          title: "Faisant fonction de médecin généraliste",
          place: "Clinique Citadelle du Cœur, Parakou, Bénin",
          bullets: [
            "Consultations cliniques générales, prévention, suivi des patients et orientation spécialisée."
          ]
        }
      ],
      educationHeading: "Formation médicale et académique",
      education: [
        {
          period: "2026 – 2027",
          credentialKey: "dfms_titre",
          title: "Diplôme de Formation Médicale Spécialisée (DFMS) en Pédiatrie (1re année)",
          place: "UFR Santé Martinique, Université des Antilles · CHU de Martinique",
          bullets: ["Affectation en réanimation néonatale et pédiatrique depuis novembre 2026."]
        },
        {
          period: "2023 – 2028",
          credentialKey: "des_titre",
          title: "Diplôme d'Études Spéciales (DES) en Pédiatrie et Génétique Médicale",
          place: "Faculté de Médecine, Université de Parakou, Bénin · Coordonnateur : Pr Joseph AGOSSOU",
          bullets: ["Internat hospitalier à temps plein en pédiatrie et néonatologie (cursus de 5 ans)."]
        },
        {
          period: "Juin 2024",
          credentialKey: "md_diplome",
          title: "Doctorat d'État en Médecine (M.D.), Mention Honorable",
          place: "Faculté de Médecine, Université de Parakou, Bénin (études médicales 2016–2024)",
          bullets: ["Thèse N° 1230 sur la CPAP néonatale au CHUDB/A (Directeur : Pr J. D. ADÉDÉMY) · Diplôme N° 26339/2024."]
        },
        {
          period: "Août 2023",
          credentialKey: "internat_laureat",
          title: "Lauréat du 2e Concours National d'Internat des Hôpitaux en Médecine du Bénin",
          place: "Ministère de la Santé & MESRS, Bénin (Décision N° 121/MTFP)",
          bullets: ["Accès aux études de spécialisation en Pédiatrie à l'Université de Parakou."]
        }
      ],
      certificationsHeading: "Certifications & Formations complémentaires",
      certifications: [
        {
          credentialKey: "cert_du_drepa",
          title: "DU de Drépanocytose (2026–2027 — autorisation d'inscription)",
          meta: "Centre de Référence de la Drépanocytose, CHU de Martinique / Université des Antilles (déc. 2026)"
        },
        {
          credentialKey: "cert_reanim_2025",
          title: "Formation pratique à la réanimation du nouveau-né en salle de naissance",
          meta: "Unité de formation du Département Mère-Enfant, Faculté de Médecine / CHUDB/A (13 juin 2025)"
        },
        {
          credentialKey: "cert_abh_2025",
          title: "Sensibilisation communautaire sur l'hémophilie",
          meta: "Association Béninoise des Hémophiles (ABH) · Projet NNHF, Parakou (2025)"
        },
        {
          credentialKey: "cert_rech_2024",
          title: "Atelier d'initiation à la recherche médicale & 6es Journées Médicales",
          meta: "Faculté de Médecine, Université de Parakou (2024)"
        }
      ],
      serviceHeading: "Langues, Affiliations & Références",
      serviceList: [
        "Langues : Français (maternel, C2) · Anglais (scientifique et clinique, B2).",
        "Affiliations : Ordre National des Médecins du Bénin (ONMB N° 4460/ONMB/BOR/2024, validité 2024–2028) · Association des Anciens et Internes des Hôpitaux du Bénin (AsInAIHB).",
        "Références académiques : Pr Julien Didier ADÉDÉMY (Professeur Titulaire, Directeur de thèse) et Pr Joseph AGOSSOU (Professeur Titulaire, Chef de service & Coordonnateur du DES, Université de Parakou) — coordonnées directes disponibles sur demande."
      ]
    },
    en: {
      experienceHeading: "Clinical Experience",
      experience: [
        {
          period: "Nov. 2026 – Present",
          credentialKey: "dfms_stage_mfme",
          title: "Pediatric Resident (DFMS) — Neonatal and Pediatric Intensive Care",
          place: "University Hospital of Martinique (Maison Femme Mère Enfant, MFME), Fort-de-France",
          bullets: [
            "Clinical management of critically ill preterm and term neonates and pediatric ICU patients.",
            "Hospital on-call duties, inpatient rounds, and multidisciplinary perinatal case conferences."
          ]
        },
        {
          period: "Apr. – Jul. 2026",
          credentialKey: "des_stage_chuop",
          title: "Pediatric Resident — Pediatric Oncology Unit (UOP)",
          place: "CHU Ouémé-Plateau (CHUOP), Porto-Novo, Benin",
          bullets: [
            "Inpatient and outpatient follow-up of pediatric leukemia, lymphoma, and solid tumor patients.",
            "Administration, safety monitoring, and complication management of chemotherapy protocols."
          ]
        },
        {
          period: "Feb. – Apr. 2026",
          credentialKey: "des_stage_cnhu",
          title: "Pediatric Resident — Pediatric Nephrology (CUPGM)",
          place: "CNHU Hubert Koutoukou Maga (CNHU-HKM), Cotonou, Benin",
          bullets: [
            "Diagnostic and therapeutic management of acute and chronic pediatric kidney diseases.",
            "Bedside clinical teaching and supervision of medical students."
          ]
        },
        {
          period: "2023 – Nov. 2026",
          credentialKey: "des_stage_chudba",
          title: "Pediatric Resident — General Pediatrics and Neonatology",
          place: "CHUD Borgou-Alibori (CHUDB/A), Parakou, Benin · Supervisors: Prof. J. D. ADÉDÉMY, Prof. J. AGOSSOU",
          bullets: [
            "Frontline management of neonatal respiratory distress using Dolphin and bubble CPAP (setup, titration, monitoring, weaning) and delivery room resuscitation.",
            "Care of critically ill neonates and children: prematurity (< 1,500 g), perinatal asphyxia, neonatal sepsis, severe malaria, meningitis, severe acute malnutrition.",
            "Active contributor to morbidity-mortality conferences and Mother-Child clinical research."
          ]
        },
        {
          period: "2022 – 2023",
          credentialKey: "poste_citadelle",
          title: "Acting General Practitioner",
          place: "Clinique Citadelle du Cœur, Parakou, Benin",
          bullets: [
            "General outpatient care, preventive counseling, follow-up, and specialist referrals."
          ]
        }
      ],
      educationHeading: "Medical Education & Training",
      education: [
        {
          period: "2026 – 2027",
          credentialKey: "dfms_titre",
          title: "Diplôme de Formation Médicale Spécialisée (DFMS) in Pediatrics (Year 1)",
          place: "UFR Santé Martinique, Université des Antilles · University Hospital of Martinique",
          bullets: ["Assigned to Neonatal and Pediatric Intensive Care since November 2026."]
        },
        {
          period: "2023 – 2028",
          credentialKey: "des_titre",
          title: "Specialist Diploma (DES) in Pediatrics and Medical Genetics",
          place: "Faculty of Medicine, Université de Parakou, Benin · Program Director: Prof. Joseph AGOSSOU",
          bullets: ["Full-time 5-year hospital residency in pediatrics and neonatology."]
        },
        {
          period: "June 2024",
          credentialKey: "md_diplome",
          title: "Doctor of Medicine (M.D.), Honorable Mention",
          place: "Faculty of Medicine, Université de Parakou, Benin (Medical School 2016–2024)",
          bullets: ["Thesis No. 1230 on neonatal CPAP outcomes at CHUDB/A (Supervisor: Prof. J. D. ADÉDÉMY) · Diploma No. 26339/2024."]
        },
        {
          period: "Aug. 2023",
          credentialKey: "internat_laureat",
          title: "Laureate: 2nd National Hospital Residency Competition (Internat des Hôpitaux), Benin",
          place: "Ministry of Health & Ministry of Higher Education, Benin (Decision No. 121/MTFP)",
          bullets: ["Competitive national entrance into Pediatric specialty residency training."]
        }
      ],
      certificationsHeading: "Certifications & Additional Training",
      certifications: [
        {
          credentialKey: "cert_du_drepa",
          title: "University Diploma in Sickle Cell Disease (2026–2027 — enrollment authorization)",
          meta: "Sickle Cell Reference Center, University Hospital of Martinique / Université des Antilles (Dec. 2026)"
        },
        {
          credentialKey: "cert_reanim_2025",
          title: "Practical Delivery Room Neonatal Resuscitation Training",
          meta: "Mother-Child Department Training Unit, Faculty of Medicine / CHUDB/A (June 13, 2025)"
        },
        {
          credentialKey: "cert_abh_2025",
          title: "Hemophilia Community Outreach Campaign",
          meta: "Association Béninoise des Hémophiles (ABH) · NNHF Project, Parakou (2025)"
        },
        {
          credentialKey: "cert_rech_2024",
          title: "Medical Research Initiation Workshop & 6th Medical Days",
          meta: "Faculty of Medicine, Université de Parakou (2024)"
        }
      ],
      serviceHeading: "Languages, Affiliations & References",
      serviceList: [
        "Languages: French (Native, C2) · English (Scientific & Clinical, B2).",
        "Affiliations: National Order of Physicians of Benin (ONMB No. 4460/ONMB/BOR/2024, 2024–2028) · Association des Anciens et Internes des Hôpitaux du Bénin (AsInAIHB).",
        "Academic References: Prof. Julien Didier ADÉDÉMY (Full Professor, M.D. Thesis Supervisor) and Prof. Joseph AGOSSOU (Full Professor, Head of Pediatrics & DES Director, Université de Parakou) — direct contact details available upon request."
      ]
    }
  }
};
