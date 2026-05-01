export type Sous = { id: string; nom: string };
export type Ville = { id: string; nom: string; sous?: Sous[] };
export type Region = { id: string; nom: string; lettre: string; villes: Ville[] };

export const regions: Region[] = [
  {
    id: "nord",
    nom: "Nord",
    lettre: "N",
    villes: [
      { id: "tunis", nom: "Tunis", sous: [{ id: "tunis-centre", nom: "Tunis Centre" }, { id: "ariana", nom: "Ariana" }] },
      { id: "bizerte", nom: "Bizerte", sous: [{ id: "bizerte-ville", nom: "Bizerte Ville" }] },
      { id: "nabeul", nom: "Nabeul", sous: [{ id: "nabeul-ville", nom: "Nabeul Ville" }, { id: "hammamet", nom: "Hammamet" }] },
    ],
  },
  {
    id: "centre",
    nom: "Centre",
    lettre: "C",
    villes: [
      { id: "sousse", nom: "Sousse", sous: [{ id: "kalaa-kbira", nom: "Kalaa kbira" }, { id: "zaouia", nom: "Zaouia" }, { id: "msaken", nom: "Msaken" }] },
      { id: "sidi-bouzid", nom: "Sidi Bouzid", sous: [{ id: "sidi-bouzid-ville", nom: "Sidi Bouzid Ville" }] },
      { id: "gasserine", nom: "Gasserine", sous: [{ id: "gasserine-ville", nom: "Gasserine Ville" }] },
    ],
  },
  {
    id: "sud",
    nom: "Sud",
    lettre: "S",
    villes: [
      { id: "gabes", nom: "Gabes", sous: [{ id: "gabes-ville", nom: "Gabes Ville" }] },
      { id: "sfax", nom: "Sfax", sous: [{ id: "sfax-ville", nom: "Sfax Ville" }, { id: "sakiet", nom: "Sakiet Ezzit" }] },
      { id: "mednine", nom: "Mednine", sous: [{ id: "mednine-ville", nom: "Mednine Ville" }] },
      { id: "tataouine", nom: "Tataouine", sous: [{ id: "tataouine-ville", nom: "Tataouine Ville" }] },
    ],
  },
];
