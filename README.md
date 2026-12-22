# Iqra', l'islam pas à pas

Application web en français pour découvrir, pratiquer et étudier l'islam : Coran (arabe, traduction et récitation audio), horaires de prière, mosquées proches, invocations, la sîra du Prophète en 24 épisodes, 24 portraits de compagnons, les histoires des prophètes, les 99 beaux noms de Dieu, le bon comportement en 25 fiches, le fiqh des quatre écoles, un parcours en 16 étapes pour les nouveaux musulmans, un guide pour préparer son hajj, l'espace érudit (sciences du Coran et du hadith, fondements du fiqh, histoire de l'islam, croyance et pensée : 58 leçons, avec le fiqh comparé des quatre écoles, la frise des dynasties et le schéma du juste milieu), la synchronisation entre appareils sans compte, le parcours du Ramadan, les invocations du Coran, 40 hadiths de Nawawî, cours d'arabe, tafsir, et une recherche dans toutes les pages. L'interface suit le ciel de l'heure, calculé d'après les horaires de prière : de l'aube à la nuit, chaque page s'ouvre sur un ciel où un grand mot arabe se pose sur l'horizon (design « Horizon »).

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/cetinovamurat-spec/iqra)

Le site est un simple ensemble de fichiers statiques, dans le dossier `public/`. Le fichier `render.yaml` décrit le site pour Render : chaque modification envoyée sur la branche principale est mise en ligne automatiquement.

---

# Iqra' — version installable

Ce dossier contient l'application complète. Mise en ligne sur un hébergement gratuit, elle s'installe sur l'écran d'accueil d'un téléphone comme une vraie application, sans passer par les stores.

## Ce que cette version ajoute par rapport au lien claude.ai

- Fonctionne hors connexion après la première visite. Les 114 sourates peuvent aussi être gardées sur l'appareil (Profil, Réglages, « Lire hors connexion »).
- Un bouton « Partager » envoie un verset, un hadith, un nom de Dieu, une invocation ou une question fréquente, avec le lien vers la page.
- S'installe d'un geste sur Android (Profil), avec des raccourcis vers les horaires, le Coran, les invocations et la recherche.
- Prévient quand une nouvelle version est prête.
- Bouton « Me localiser » pour les horaires de prière.
- Boussole du téléphone pour la qibla.
- La progression est enregistrée sur l'appareil. Pour la retrouver sur un autre appareil, ouvrir Profil › Mes appareils : elle part dans un lien, un code ou un fichier (sans compte, rien n'est envoyé à un serveur), et l'autre appareil la fusionne avec la sienne après un aperçu de ce qui change. Le journal privé n'est inclus que si on le demande.
- Les polices sont fournies avec l'application (dossier `fonts/`) : aucun appel à un service extérieur.
- La récitation du Coran, verset par verset, avec le verset en cours surligné, la répétition (3 fois ou en boucle) et cinq récitateurs au choix (Profil, Réglages). Le son vient d'Islamic Network (alquran.cloud) : il faut une connexion.
- Les mosquées proches de ta ville ou de ta position, d'après OpenStreetMap, avec l'itinéraire. Il faut une connexion.

## Mettre à jour une version déjà en ligne

Remplace tous les fichiers par ceux de ce dossier. À chaque mise en ligne, change le numéro de version au début de `sw.js` (la ligne `const V`) : c'est lui qui prévient les téléphones. L'application récupère alors la nouvelle version en entier, puis propose « Actualiser ». Si un fichier du dossier `quran/` change, augmente aussi le nombre de `?e=2` dans `app.js` (la ligne `const EDC`) : les sourates gardées sur les téléphones sont alors remplacées.

## Les fichiers

- `index.html` : la page, et l'écran de départ. `app.js` : l'application. `styles.css` : l'apparence. `content.json` : tous les textes. `quran/` : les 114 sourates.
- `adhan.min.js` : le calcul des horaires de prière. `cities.json` : les villes. `fonts/` : les polices.
- `sw.js` : le fonctionnement hors connexion. `manifest.webmanifest`, `icon-*.png` : l'installation. `apercu.png` : l'image des liens partagés ; son adresse est écrite dans `index.html` (`og:image`), à changer si le site déménage.

## Mettre en ligne (au choix)

**GitHub Pages**
1. Crée un dépôt sur GitHub et dépose tous les fichiers de ce dossier, avec le dossier `quran`.
2. Dans le dépôt : Settings, puis Pages, puis « Deploy from a branch », branche `main`, dossier racine.
3. L'adresse s'affiche après une ou deux minutes, du type `https://ton-nom.github.io/iqra/`.

**Netlify Drop**
1. Ouvre app.netlify.com/drop dans un navigateur.
2. Fais glisser ce dossier dans la page : l'adresse est créée immédiatement.

## Installer sur un téléphone

- iPhone (Safari) : ouvre l'adresse, touche Partager, puis « Sur l'écran d'accueil ».
- Android (Chrome) : ouvre l'adresse, menu ⋮, puis « Installer l'application ».

## Sources et licences

- Texte arabe du Coran : Tanzil Project (tanzil.net), CC BY 3.0, reproduit sans modification ; les 6 236 versets ont été comparés, consonne par consonne, au texte 'outhmânî publié par QuranEnc.
- Traduction : Muhammad Hamidullah, publiée par QuranEnc (quranenc.com), version 1.0.0, reproduite mot pour mot à partir du fichier d'origine (avec ses signes de fin de verset et ses renvois aux notes) ; à l'affichage, seule la ponctuation (espaces, guillemets, tirets, signes doublés) suit l'usage français.
- Invocations : recueil Hisn al-Mouslim de Sa'îd al-Qahtânî.
- Les 40 hadiths : texte arabe de l'édition numérique hadith-api (fawazahmed0, Unlicense) ; le sens en français est une reformulation de l'application.
- Vocabulaire du Coran : fréquences calculées sur le texte de Tanzil.
- Cours « Comprendre l'arabe du Coran » : leçons rédigées pour l'application, exemples tirés du texte de Tanzil.
- Tafsir des sourates : explications rédigées pour l'application d'après at-Tabarî, al-Qurtubî, Ibn Kathîr et as-Sa'dî ; références des hadiths vérifiées.
- La sîra en 24 épisodes : récit rédigé pour l'application d'après les sources classiques de la sîra (Ibn Hichâm, Ibn Kathîr) et les recueils de hadiths ; références des hadiths vérifiées, dates de l'ère commune approximatives.
- Les compagnons du Prophète en 24 portraits : rédigés pour l'application d'après la sîra d'Ibn Hichâm, les Tabaqât d'Ibn Sa'd, al-Isâba d'Ibn Hajar et les recueils de hadiths ; références des hadiths vérifiées, dates de l'ère commune approximatives.
- Les histoires des prophètes (24 récits, d'Adam à Jésus, et le sceau des prophètes) : rédigées pour l'application à partir du Coran (traduction Hamidullah) et de hadiths authentiques ; références vérifiées, détails des commentateurs et des historiens signalés comme tels.
- Les beaux noms de Dieu (99 noms) : 88 noms tirés du Coran, dont la présence dans le verset cité est vérifiée automatiquement sur le texte Tanzil, et 11 noms tirés de hadiths authentiques (références vérifiées) ; sens et explications rédigés pour l'application.
- Le parcours du Ramadan (30 jours, plus « Se préparer » et « Après le Ramadan ») : leçons rédigées pour l'application ; versets en traduction Hamidullah (QuranEnc) ; hadiths tirés d'al-Boukhârî, Mouslim, Abû Dâwoud et at-Tirmidhî, références vérifiées sur sunnah.com ; dates estimées selon le calendrier Umm al-Qura.
- Les invocations du Coran (43 invocations en 10 thèmes) : texte arabe et traduction extraits mot pour mot de Tanzil et de la traduction Hamidullah ; phonétique et contexte rédigés pour l'application ; hadiths cités (Abû Dâwoud 1479, al-Boukhârî 5009 et 6389, at-Tirmidhî 3505) vérifiés sur sunnah.com.
- Le bon comportement (25 fiches en 6 thèmes, et un quiz) : fiches rédigées pour l'application ; versets en traduction Hamidullah (QuranEnc) ; hadiths tirés d'al-Boukhârî et de Mouslim, et d'Abû Dâwoud, at-Tirmidhî et Ibn Mâjah quand al-Albânî les juge authentiques ou bons ; numéros vérifiés sur le texte des recueils (numérotation de sunnah.com).
- Le fiqh de ton école (23 questions de purification, de prière, de jeûne et de zakât) : positions retenues dans les écoles hanafite, malikite, chaféite et hanbalite, résumées pour l'application d'après les ouvrages de référence des quatre écoles ; hadiths cités avec leur numéro (sunnah.com) ; à relire par des savants de chaque école.
- Nouveau musulman (16 étapes en quatre temps, du premier jour aux mois suivants, et 36 actions à cocher) : étapes rédigées pour l'application ; versets en traduction Hamidullah (QuranEnc) ; hadiths tirés d'al-Boukhârî et de Mouslim, et d'Abû Dâwoud, at-Tirmidhî, an-Nasâ'î et Ibn Mâjah quand al-Albânî les juge authentiques ou bons ; numéros vérifiés sur le texte des recueils ; à relire par un imam qui accompagne des nouveaux musulmans.
- Préparer son hajj (17 étapes en quatre temps, des démarches au retour, 55 actions à cocher, trajet des jours du hajj, compte à rebours vers 'Arafa) : étapes rédigées pour l'application ; versets en traduction Hamidullah (QuranEnc) ; hadiths tirés d'al-Boukhârî et de Mouslim, et d'Abû Dâwoud, at-Tirmidhî et Ibn Mâjah quand al-Albânî les juge authentiques ou bons ; numéros vérifiés sur le texte des recueils, texte arabe des invocations comparé à l'édition arabe de hadith-api ; démarches vérifiées le 17 déc. 2026 (plateforme Nusuk Hajj, Conseil des grands savants d'Arabie saoudite, ministère français des Affaires étrangères) ; dates estimées d'après le calendrier Umm al-Qura ; à relire par un imam qui accompagne des pèlerins.
- L'espace érudit, sciences du Coran (11 leçons), sciences du hadith (10 leçons), fondements du fiqh (13 leçons), histoire de l'islam (12 leçons) et croyance et pensée (12 leçons), avec la chaîne de transmission du premier hadith d'al-Boukhârî, le fiqh comparé (les questions du fiqh, les quatre écoles côte à côte), la frise des dynasties et le schéma du juste milieu (pour chaque grande question de croyance, la position des savants sunnites entre les deux excès) : leçons rédigées pour l'application d'après les ouvrages classiques (az-Zarkachî, as-Souyoûtî, Ibn as-Salâh, Ibn Hajar, ach-Châfi'î, al-Ghazâlî, Ibn Qudâma, ach-Châtibî), les grands textes de la croyance sunnite (at-Tahâwî et ses commentateurs, Ibn Taymiyya), avec les divergences entre écoles présentées sans être tranchées, et les historiens classiques (at-Tabarî, Ibn Kathîr, Ibn Khaldoûn), dates de l'ère commune parfois approchées ; versets en traduction Hamidullah (QuranEnc), fragments cités vérifiés mot pour mot au moment de la construction ; hadiths tirés d'al-Boukhârî et de Mouslim, et d'Abû Dâwoud, at-Tirmidhî et Ibn Mâjah quand al-Albânî les juge authentiques ou bons (un hadith à l'authenticité discutée est présenté comme tel) ; numéros et chaîne vérifiés sur le texte des recueils (hadith-api) ; à relire par un imam ou un enseignant des sciences islamiques.
- Horaires de prière : bibliothèque adhan-js (MIT, Batoul Apps), dans `adhan.min.js`.
- Villes : GeoNames (CC BY 4.0).
- Récitations : fichiers audio d'Islamic Network (cdn.islamic.network, API alquran.cloud), lus en direct et jamais copiés dans l'application : Mishary Alafasy, Mahmoud Al-Husary, Abdul Basit Abd as-Samad, Mohamed Al-Minshawi, Maher Al-Muaiqly.
- Mosquées : données © contributeurs OpenStreetMap (ODbL), interrogées en direct par le service Overpass (position arrondie à une centaine de mètres), gardées 7 jours sur l'appareil.
- Polices : Bricolage Grotesque (Mathieu Triay), Noto Naskh Arabic (projet Noto, Google) et Rakkas (Zeynep Akay), sous licence SIL Open Font License 1.1 (textes et retouches dans `fonts/`).
- Design « Horizon » (le ciel de l'heure, le soleil, la lune, les étoiles, les grands mots arabes sur l'horizon) et icône : dessinés pour l'application, sans représentation d'êtres vivants.

Les contenus doivent être relus par des imams et des enseignants avant une diffusion large.
