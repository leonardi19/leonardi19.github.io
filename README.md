# Portfolio Académique — Dr Mahuna Jean-Léonardi DJOSSOU, M.D.

Site portfolio académique bilingue (**Français / Anglais**), inspiré des modèles universitaires GitHub (`al-folio` / `AcademicPages`), sans aucune dépendance serveur ni compilation requise.

---

## 1. Déploiement sécurisé sur Netlify (dossier filtré ou `.zip`)

> **IMPORTANT — SÉCURITÉ** : Le sous-dossier local `Academic_Credentials_Dr_DJOSSOU/` contient vos diplômes et attestations à téléverser **uniquement sur Google Drive**. Or Netlify Drop et `netlify-cli --dir=.` ignorent `.gitignore`.
> **Ne glissez-déposez jamais le dossier `portfolio_djossou` entier sur Netlify tant que `Academic_Credentials_Dr_DJOSSOU/` s'y trouve.**
> Déployez exclusivement le dossier épuré **`d:\Projets_Developpement\portfolio_djossou_NETLIFY\`** ou l'archive **`d:\Projets_Developpement\portfolio_djossou_netlify.zip`** (tous deux sans `.nojekyll`, sans `netlify.toml`, sans `README.md` et sans justificatifs privés).

### Méthode A — Glisser-déposer (*Netlify Drop*) — la plus fiable
1. Ouvrez [app.netlify.com/drop](https://app.netlify.com/drop).
2. Glissez-déposez directement le **dossier** **`d:\Projets_Developpement\portfolio_djossou_NETLIFY\`** (sans le zipper).
   *(Si vous préférez le `.zip`, passez par **Sites → Add new site → Deploy manually → browse to upload** et choisissez **`d:\Projets_Developpement\portfolio_djossou_netlify.zip`**.)*
3. Renommez le site dans **Site configuration → General → Change site name** (ex. `dr-djossou.netlify.app`).
4. Le formulaire **Contact** (incluant la pré-sélection *Vérification de titres & justificatifs académiques*) fonctionne automatiquement via *Netlify Forms*.

### Méthode B — En 1 commande via Netlify CLI (si le glisser-déposer bloque)
```powershell
npx netlify-cli deploy --prod --dir="d:\Projets_Developpement\portfolio_djossou_NETLIFY"
```

---

## 2. Déploiement sur GitHub Pages (recommandé en parallèle de Netlify)
Le dépôt Git local est déjà initialisé sur `main`. Grâce à `.gitignore`, les originaux bruts de `Academic_Credentials_Dr_DJOSSOU/` ne sont **jamais** envoyés sur GitHub (seules les 34 copies filigranées de `assets/credentials/` sont publiées).
```powershell
cd d:\Projets_Developpement\portfolio_djossou
git remote add origin https://github.com/<votre-identifiant>/<votre-identifiant>.github.io.git
git push -u origin main
```
Dans GitHub : **Settings → Pages → Source : Deploy from a branch (`main` / `(root)`)**.
*(Bonus : vous pouvez aussi relier ce même dépôt GitHub à Netlify via **Add new site → Import an existing project** pour des mises à jour automatiques à chaque `git push` !)*

---

## 3. Justificatifs intégrés en direct (« Titres & Accréditations »)
Les **34 PDFs filigranés et sans métadonnées** (copiés depuis `Academic_Credentials_Dr_DJOSSOU/_FILIGRANES_POUR_DRIVE/`) sont **directement intégrés dans `assets/credentials/`** :
* Chaque diplôme, attestation de stage, PV de thèse et certificat de congrès s'ouvre en **1 clic** dans la visionneuse PDF intégrée *(aucun Google Drive ni formulaire requis)*.
* Protection anti-indexation configurée dans **`robots.txt`** (`Disallow: /assets/credentials/`) et **`_headers`** (`X-Robots-Tag: noindex, nofollow, noarchive` + `X-Frame-Options: SAMEORIGIN` pour autoriser la visionneuse intégrée).
* Avec les scans HD (~42 Mo), privilégiez le **glisser-déposer du dossier** `portfolio_djossou_NETLIFY/` ou **`npx netlify-cli deploy --prod --dir="d:\Projets_Developpement\portfolio_djossou_NETLIFY"`** plutôt qu'un gros `.zip`.
* Pour régénérer le dossier et l'archive Netlify après toute modification :
```powershell
python d:\Projets_Developpement\build_portfolio_zip.py
```

---

## 4. Import ORCID
Connectez-vous sur [orcid.org](https://orcid.org/0009-0003-9573-1518) → **Works → Add → Add BibTeX** et importez `publications.bib`.
