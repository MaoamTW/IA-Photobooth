# Site catalogue IA — Photobooth

## Structure du projet

```
photobooth-site/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── transformations-data.js   → LE fichier à modifier pour gérer le catalogue
│   ├── gallery.js                 → génère les galeries à partir des données (ne pas modifier)
│   ├── contact-form.js            → validation + envoi du formulaire de contact
│   ├── scroll-reveal.js           → apparition légère des sections au scroll
│   └── main.js                    → header masquant/affichant, année du footer
└── assets/
    └── images/
        ├── logo/
        ├── fond/
        ├── costume/
        └── cadre/
```

## Ajouter ou retirer une transformation du catalogue

Tout se passe dans **`js/transformations-data.js`**. C'est le seul fichier à
modifier — aucune retouche du HTML n'est nécessaire.

1. Déposer les deux photos (avant et après) dans le dossier de la catégorie
   concernée, par exemple :
   ```
   assets/images/fond/12-avant.jpg
   assets/images/fond/12-apres.jpg
   ```
2. Ajouter une ligne dans la liste `TRANSFORMATIONS` du fichier :
   ```js
   { category: 'fond', id: 'fond-12', label: 'Exemple 12',
     before: 'assets/images/fond/12-avant.jpg',
     after:  'assets/images/fond/12-apres.jpg' },
   ```
3. Enregistrer — l'exemple apparaît automatiquement dans la bonne galerie.

Pour **retirer** un exemple : supprimer simplement sa ligne dans la liste.

Chaque exemple comporte :
- `category` : `fond`, `costume` ou `cadre` (uniquement ces 3 valeurs)
- `id` : identifiant unique
- `label` : texte affiché sous la photo (facultatif)
- `before` / `after` : chemins ou URLs des deux photos

## État actuel

- Structure complète de la page : header, intro, 3 sections IA, zone contact, footer.
- Header fixe qui se masque au scroll vers le bas et réapparaît vers le haut.
- Les 3 galeries sont désormais **générées automatiquement** depuis
  `js/transformations-data.js` — actuellement remplies avec quelques exemples
  temporaires (photos de démonstration), pas encore les 130 photos définitives.
- **Affichage progressif** : chaque galerie n'affiche d'abord qu'une partie des
  exemples, avec un bouton "Voir plus" pour révéler la suite par lots. Le
  bouton disparaît automatiquement quand il n'y a plus rien à afficher — pensé
  pour rester fluide même avec l'ensemble des ~130 photos.
- Interaction Avant/Après fonctionnelle au clic/tap et au clavier, avec un
  indicateur d'état discret ("Avant" / "Après").
- Formulaire de contact (prénom, nom, téléphone, e-mail, date de l'événement)
  avec validation complète. Une fois validé, le site prépare un e-mail avec
  toutes les informations (+ date et heure d'envoi) et redirige le visiteur
  vers son application mail pour qu'il n'ait plus qu'à appuyer sur "Envoyer".
  Aucun serveur ni service externe : pas de clé ou donnée sensible dans le code.

  **À compléter :** ouvrir `js/contact-form.js` et remplacer la valeur de
  `CONTACT_EMAIL` (tout en haut du fichier) par l'adresse e-mail qui doit
  recevoir les demandes.
- Footer finalisé : coordonnées (adresse, téléphone cliquable, e-mail cliquable),
  réseaux sociaux, lien mentions légales. Compact et organisé verticalement sur
  mobile, avec des liens confortablement cliquables au doigt.

  **À compléter :** dans `index.html`, remplacer l'adresse, le numéro de
  téléphone (`tel:`), l'e-mail (`mailto:`), les liens des réseaux sociaux et
  le lien vers la page des mentions légales (actuellement `#`).
- Design sobre et provisoire : à ajuster lors des prochaines instructions.
- Animations discrètes : apparition légère des sections au scroll, fondu des
  cartes de galerie à leur apparition, transitions douces des boutons et du
  formulaire (bascule vers la confirmation). Toutes respectent la préférence
  système "réduire les animations".
- Métadonnées de partage et référencement : titre, description, favicon
  provisoire, Open Graph et Twitter Card (avec une image de partage 1200x630
  provisoire dans `assets/images/og/`), structure HTML sémantique (sections
  reliées à leurs titres, coordonnées dans une balise `<address>`).

  **À compléter :** dans `index.html`, remplacer :
  - `https://www.exemple-a-completer.fr/` (canonical + `og:url` + images
    Open Graph/Twitter) par l'URL réelle une fois le site en ligne ;
  - l'image `assets/images/og/og-image-placeholder.png` par un vrai visuel
    de l'entreprise (toujours au format 1200x630 si possible) ;
  - le favicon `assets/images/logo/favicon.svg` par le vrai logo.

## Pas encore fait (prochaines étapes)

- Intégration des ~130 photos définitives.
- Organisation avancée du catalogue si besoin (chargement progressif, filtres, etc.).
- Renseigner l'adresse e-mail définitive dans `js/contact-form.js` (`CONTACT_EMAIL`).
- Compléter les vraies coordonnées, réseaux sociaux et le lien des mentions légales dans le footer.
- Renseigner l'URL réelle, le vrai favicon et une vraie image de partage (Open Graph) une fois le site en ligne.
- Design définitif.

