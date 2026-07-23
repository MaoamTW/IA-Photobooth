// ============================================================
// CATALOGUE DES TRANSFORMATIONS
// ============================================================
// C'est ICI qu'on ajoute, modifie ou retire les exemples du catalogue.
// Aucune autre modification n'est nécessaire : les galeries des 3
// catégories se construisent automatiquement à partir de cette liste.
//
// Pour ajouter un nouvel exemple :
//   1. Placer les deux photos (avant et après) dans le dossier
//      correspondant à la catégorie, par exemple :
//        assets/images/fond/12-avant.jpg
//        assets/images/fond/12-apres.jpg
//   2. Ajouter un objet à la liste TRANSFORMATIONS ci-dessous.
//
// Pour retirer un exemple : supprimer simplement son objet de la liste
// (ou l'ignorer en mettant "// " devant chaque ligne).
//
// Chaque exemple est décrit par :
//   - category : "fond", "costume" ou "cadre" (uniquement ces 3 valeurs)
//   - id       : identifiant unique de l'exemple, ex. "fond-01"
//   - label    : texte affiché sous la photo (facultatif)
//   - before   : chemin ou URL de la photo "avant"
//   - after    : chemin ou URL de la photo "après"
// ============================================================

const TRANSFORMATIONS = [

  // ----- IA générative de fond -----
  { category: 'fond', id: 'fond-01', label: 'Exemple 1', before: 'https://picsum.photos/seed/fond1/600/800', after: 'https://picsum.photos/seed/fond1after/600/800' },
  { category: 'fond', id: 'fond-02', label: 'Exemple 2', before: 'https://picsum.photos/seed/fond2/600/800', after: 'https://picsum.photos/seed/fond2after/600/800' },
  { category: 'fond', id: 'fond-03', label: 'Exemple 3', before: 'https://picsum.photos/seed/fond3/600/800', after: 'https://picsum.photos/seed/fond3after/600/800' },
  { category: 'fond', id: 'fond-04', label: 'Exemple 4', before: 'https://picsum.photos/seed/fond4/600/800', after: 'https://picsum.photos/seed/fond4after/600/800' },
  { category: 'fond', id: 'fond-05', label: 'Exemple 5', before: 'https://picsum.photos/seed/fond5/600/800', after: 'https://picsum.photos/seed/fond5after/600/800' },
  { category: 'fond', id: 'fond-06', label: 'Exemple 6', before: 'https://picsum.photos/seed/fond6/600/800', after: 'https://picsum.photos/seed/fond6after/600/800' },
  { category: 'fond', id: 'fond-07', label: 'Exemple 7', before: 'https://picsum.photos/seed/fond7/600/800', after: 'https://picsum.photos/seed/fond7after/600/800' },
  { category: 'fond', id: 'fond-08', label: 'Exemple 8', before: 'https://picsum.photos/seed/fond8/600/800', after: 'https://picsum.photos/seed/fond8after/600/800' },
  { category: 'fond', id: 'fond-09', label: 'Exemple 9', before: 'https://picsum.photos/seed/fond9/600/800', after: 'https://picsum.photos/seed/fond9after/600/800' },

  // ----- IA générative de costume -----
  { category: 'costume', id: 'costume-01', label: 'Exemple 1', before: 'https://picsum.photos/seed/costume1/600/800', after: 'https://picsum.photos/seed/costume1after/600/800' },
  { category: 'costume', id: 'costume-02', label: 'Exemple 2', before: 'https://picsum.photos/seed/costume2/600/800', after: 'https://picsum.photos/seed/costume2after/600/800' },
  { category: 'costume', id: 'costume-03', label: 'Exemple 3', before: 'https://picsum.photos/seed/costume3/600/800', after: 'https://picsum.photos/seed/costume3after/600/800' },
  { category: 'costume', id: 'costume-04', label: 'Exemple 4', before: 'https://picsum.photos/seed/costume4/600/800', after: 'https://picsum.photos/seed/costume4after/600/800' },
  { category: 'costume', id: 'costume-05', label: 'Exemple 5', before: 'https://picsum.photos/seed/costume5/600/800', after: 'https://picsum.photos/seed/costume5after/600/800' },
  { category: 'costume', id: 'costume-06', label: 'Exemple 6', before: 'https://picsum.photos/seed/costume6/600/800', after: 'https://picsum.photos/seed/costume6after/600/800' },
  { category: 'costume', id: 'costume-07', label: 'Exemple 7', before: 'https://picsum.photos/seed/costume7/600/800', after: 'https://picsum.photos/seed/costume7after/600/800' },
  { category: 'costume', id: 'costume-08', label: 'Exemple 8', before: 'https://picsum.photos/seed/costume8/600/800', after: 'https://picsum.photos/seed/costume8after/600/800' },
  { category: 'costume', id: 'costume-09', label: 'Exemple 9', before: 'https://picsum.photos/seed/costume9/600/800', after: 'https://picsum.photos/seed/costume9after/600/800' },

  // ----- IA avec cadre -----
  { category: 'cadre', id: 'cadre-01', label: 'Exemple 1', before: 'https://picsum.photos/seed/cadre1/600/800', after: 'https://picsum.photos/seed/cadre1after/600/800' },
  { category: 'cadre', id: 'cadre-02', label: 'Exemple 2', before: 'https://picsum.photos/seed/cadre2/600/800', after: 'https://picsum.photos/seed/cadre2after/600/800' },
  { category: 'cadre', id: 'cadre-03', label: 'Exemple 3', before: 'https://picsum.photos/seed/cadre3/600/800', after: 'https://picsum.photos/seed/cadre3after/600/800' },
  { category: 'cadre', id: 'cadre-04', label: 'Exemple 4', before: 'https://picsum.photos/seed/cadre4/600/800', after: 'https://picsum.photos/seed/cadre4after/600/800' },
  { category: 'cadre', id: 'cadre-05', label: 'Exemple 5', before: 'https://picsum.photos/seed/cadre5/600/800', after: 'https://picsum.photos/seed/cadre5after/600/800' },
  { category: 'cadre', id: 'cadre-06', label: 'Exemple 6', before: 'https://picsum.photos/seed/cadre6/600/800', after: 'https://picsum.photos/seed/cadre6after/600/800' },
  { category: 'cadre', id: 'cadre-07', label: 'Exemple 7', before: 'https://picsum.photos/seed/cadre7/600/800', after: 'https://picsum.photos/seed/cadre7after/600/800' },
  { category: 'cadre', id: 'cadre-08', label: 'Exemple 8', before: 'https://picsum.photos/seed/cadre8/600/800', after: 'https://picsum.photos/seed/cadre8after/600/800' },
  { category: 'cadre', id: 'cadre-09', label: 'Exemple 9', before: 'https://picsum.photos/seed/cadre9/600/800', after: 'https://picsum.photos/seed/cadre9after/600/800' },

];
