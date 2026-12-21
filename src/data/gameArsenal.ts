// Généré par scripts/generate-arsenal.mjs depuis game-src/src/game/weapons/weapons.ts.
// Ne pas modifier à la main : relancer `npm run arsenal` (ou `npm run build`).

export interface GameArsenalMode {
  id: string;
  name: string;
  color: number;
  cooldown: number;
  altCooldown: number;
  desc: string;
  primary: string[];
  alt: string[];
}

export interface GameArsenalFamily {
  id: string;
  index: number;
  name: string;
  modes: GameArsenalMode[];
}

/** Les 7 familles et leurs modes, dans l'ordre des touches du jeu (0 à 6). */
export const arsenalFamilies: GameArsenalFamily[] = [
  {
    "id": "revolver",
    "index": 0,
    "name": "REVOLVER",
    "modes": [
      {
        "id": "revolver-piercer",
        "name": "PIERCER",
        "color": 4892384,
        "cooldown": 0.26,
        "altCooldown": 0.85,
        "desc": "PRÉCIS. ALT : RAYON TRAVERSANT CHARGÉ.",
        "primary": [
          "Dégâts 5",
          "Portée 80 m"
        ],
        "alt": [
          "Faisceau 14 dégâts par cible",
          "10 cibles max · 90 m"
        ]
      },
      {
        "id": "revolver-marksman",
        "name": "MARKSMAN",
        "color": 4898938,
        "cooldown": 0.24,
        "altCooldown": 0.5,
        "desc": "ALT : LANCE UNE PIÈCE. TIRE LA PIÈCE POUR RICOCHER VERS LA TÊTE.",
        "primary": [
          "Dégâts 4",
          "Portée 80 m"
        ],
        "alt": [
          "Pièce : vie 8 s",
          "Ricochet tête 6 dégâts × chaîne (max ×4)",
          "Fenêtre de chaîne 1,6 s"
        ]
      },
      {
        "id": "revolver-sharpshooter",
        "name": "SHARPSHOOTER",
        "color": 14178888,
        "cooldown": 0.3,
        "altCooldown": 1.1,
        "desc": "ALT : CARREAU QUI REBONDIT SUR LES MURS VERS LES ENNEMIS.",
        "primary": [
          "Dégâts 4,5",
          "Portée 80 m"
        ],
        "alt": [
          "Carreau 7 dégâts · 4 rebonds",
          "Vitesse 48 m/s · guidage tête 22 m"
        ]
      },
      {
        "id": "revolver-slab",
        "name": "SLAB",
        "color": 14733472,
        "cooldown": 0.85,
        "altCooldown": 1.2,
        "desc": "LENT, LOURD, RECUL VIOLENT. BON POUR LE RECUL-JUMP.",
        "primary": [
          "Tir perçant 9 dégâts · 90 m",
          "Recul -7,5 puis +2,5 vers le haut"
        ],
        "alt": [
          "Faisceau 14 dégâts par cible",
          "10 cibles max · 90 m"
        ]
      }
    ]
  },
  {
    "id": "shotgun",
    "index": 1,
    "name": "SHOTGUN",
    "modes": [
      {
        "id": "shotgun-core-eject",
        "name": "CORE EJECT",
        "color": 14196808,
        "cooldown": 0.72,
        "altCooldown": 1.1,
        "desc": "ALT : NOYAU GRENADE. TIRE DESSUS POUR L’EXPLOSION.",
        "primary": [
          "Gerbe 0,9 × 10 plombs",
          "Portée 26 m"
        ],
        "alt": [
          "Noyau 12 dégâts · vitesse 26 m/s",
          "Explosion : rayon 6 m · 2 rebonds"
        ]
      },
      {
        "id": "shotgun-pump-charge",
        "name": "PUMP CHARGE",
        "color": 12617784,
        "cooldown": 0.7,
        "altCooldown": 0.34,
        "desc": "ALT : POMPE. 4e CRAN = EXPLOSION DANS LA MAIN, MAIS TE PROPULSE.",
        "primary": [
          "Gerbe 0,9 + 0,35 par cran × 10 plombs",
          "Portée 26 m"
        ],
        "alt": [
          "Pompe ×4 : explosion 12 dégâts dans la main",
          "Propulsion : recul 6 · saut +13"
        ]
      },
      {
        "id": "shotgun-sawed-on",
        "name": "SAWED-ON",
        "color": 11558976,
        "cooldown": 0.62,
        "altCooldown": 0.9,
        "desc": "ALT : SCIE CIRCULAIRE COLLANTE.",
        "primary": [
          "Gerbe 0,85 × 9 plombs",
          "Portée 26 m"
        ],
        "alt": [
          "Scie 2,5 dégâts · 4 à l'impact",
          "Collée : 25,6 dégâts/s (3,2 × 8)",
          "6 rebonds · vitesse 30 m/s"
        ]
      },
      {
        "id": "shotgun-jackhammer",
        "name": "JACKHAMMER",
        "color": 16760896,
        "cooldown": 0.5,
        "altCooldown": 0.08,
        "desc": "ALT MAINTENU : LASER CONTINU QUI PERCE.",
        "primary": [
          "Gerbe 1,1 × 8 plombs",
          "Portée 26 m"
        ],
        "alt": [
          "Laser 2,2 dégâts toutes les 0,08 s",
          "Portée 40 m · 27,5 dégâts/s"
        ]
      }
    ]
  },
  {
    "id": "nailgun",
    "index": 2,
    "name": "NAILGUN",
    "modes": [
      {
        "id": "nailgun-attractor",
        "name": "ATTRACTOR",
        "color": 6342872,
        "cooldown": 0.065,
        "altCooldown": 2.4,
        "desc": "ALT : AIMANT QUI ATTIRE ET BROIE LES ENNEMIS.",
        "primary": [
          "Clou 0,9 dégâts · portée 55 m",
          "Chaleur +3,2 % par clou (max 100)"
        ],
        "alt": [
          "Aimant 3 dégâts · rayon 9 m · attire (force 9)",
          "Portée 45 m (12 m sans cible)"
        ]
      },
      {
        "id": "nailgun-overheat",
        "name": "OVERHEAT",
        "color": 14180416,
        "cooldown": 0.075,
        "altCooldown": 0.2,
        "desc": "CADENCE QUI MONTE JUSQU’À LA SURCHAUFFE.",
        "primary": [
          "Clou 0,85 dégâts · portée 55 m",
          "Cadence ×1 à ×1,83 selon la chaleur (100 % = surchauffe)"
        ],
        "alt": [
          "Clou 0,9 dégâts · portée 55 m",
          "Chaleur +3,2 % par clou (max 100)"
        ]
      },
      {
        "id": "nailgun-jumpstart",
        "name": "JUMPSTART",
        "color": 8970495,
        "cooldown": 0.08,
        "altCooldown": 1.6,
        "desc": "ALT : CÂBLE ÉLECTRIQUE QUI ÉLECTROCUTE UNE CHAÎNE.",
        "primary": [
          "Clou 0,85 dégâts · portée 55 m",
          "Chaleur +3,2 % par clou (max 100)"
        ],
        "alt": [
          "Câble 4 dégâts · portée 40 m",
          "3 sauts (14 m) · ×0,8 par saut"
        ]
      },
      {
        "id": "nailgun-sawblade",
        "name": "SAWBLADE",
        "color": 10537152,
        "cooldown": 0.3,
        "altCooldown": 0.45,
        "desc": "ALT : SCIES REBONDISSANTES.",
        "primary": [
          "Scie 2,5 dégâts · 4 à l'impact",
          "Collée : 25,6 dégâts/s (3,2 × 8)",
          "6 rebonds · vitesse 30 m/s"
        ],
        "alt": [
          "Scie 2,5 dégâts · 4 à l'impact",
          "Collée : 25,6 dégâts/s (3,2 × 8)",
          "6 rebonds · vitesse 30 m/s"
        ]
      }
    ]
  },
  {
    "id": "railcannon",
    "index": 3,
    "name": "RAILCANNON",
    "modes": [
      {
        "id": "railcannon-electric",
        "name": "ELECTRIC",
        "color": 9099519,
        "cooldown": 0.5,
        "altCooldown": 0.5,
        "desc": "RAYON TRAVERSANT. RECHARGE 16 S.",
        "primary": [
          "40 dégâts par cible · 8 cibles",
          "Portée 120 m · recharge 16 s"
        ],
        "alt": []
      },
      {
        "id": "railcannon-screwdriver",
        "name": "SCREWDRIVER",
        "color": 13148384,
        "cooldown": 0.5,
        "altCooldown": 0.5,
        "desc": "FOREUSE QUI S’ENFONCE ET FAIT GICLER DU SANG : SOIN AU CONTACT.",
        "primary": [
          "34 dégâts par cible · 8 cibles",
          "Soin +16 par cible (10 + 6 au contact)",
          "Portée 120 m · recharge 16 s"
        ],
        "alt": []
      },
      {
        "id": "railcannon-malicious",
        "name": "MALICIOUS",
        "color": 16742984,
        "cooldown": 0.5,
        "altCooldown": 0.5,
        "desc": "OBUS À TÊTE CHERCHEUSE QUI EXPLOSE EN CERCLE.",
        "primary": [
          "Obus guidé 38 dégâts, rayon 8 m",
          "Guidage 26 m · vitesse 34 m/s · recharge 16 s"
        ],
        "alt": []
      }
    ]
  },
  {
    "id": "rocket",
    "index": 4,
    "name": "ROCKET LAUNCHER",
    "modes": [
      {
        "id": "rocket-freezeframe",
        "name": "FREEZEFRAME",
        "color": 8964351,
        "cooldown": 0.8,
        "altCooldown": 0.3,
        "desc": "ALT : FIGE LA ROQUETTE EN L’AIR. ALT À NOUVEAU : RELÂCHE.",
        "primary": [
          "Roquette 20 dégâts · explosion rayon 5,5 m",
          "Vitesse 32 m/s"
        ],
        "alt": [
          "Fige la roquette 6 s",
          "Relâche : chute verticale à 2 m/s, vie 3 s"
        ]
      },
      {
        "id": "rocket-s-r-s-cannonball",
        "name": "S.R.S. CANNONBALL",
        "color": 16752704,
        "cooldown": 0.9,
        "altCooldown": 0.3,
        "desc": "FRAPPE LE BOULET AU CORPS À CORPS POUR LE CHANGER EN BOULE DE FEU.",
        "primary": [
          "Boulet 26 dégâts · 2 rebonds",
          "Explosion au contact : rayon 4,5 m · vitesse 24 m/s",
          "Coup de poing au contact : 30 dégâts, rayon 7 m"
        ],
        "alt": []
      },
      {
        "id": "rocket-firestarter",
        "name": "FIRESTARTER",
        "color": 16738864,
        "cooldown": 0.85,
        "altCooldown": 0.3,
        "desc": "LA ROQUETTE ENFLAMME LE SOL À L’IMPACT.",
        "primary": [
          "Roquette 18 dégâts · explosion rayon 5,5 m · vitesse 32 m/s",
          "Zone de feu : rayon 4,4 m · 5 s · 3,2 dégâts/s"
        ],
        "alt": []
      }
    ]
  },
  {
    "id": "arc",
    "index": 5,
    "name": "ARC",
    "modes": [
      {
        "id": "arc-tesla",
        "name": "TESLA",
        "color": 8055039,
        "cooldown": 0.33,
        "altCooldown": 2.4,
        "desc": "ÉCLAIR COURT QUI SAUTE AUX ENNEMIS PROCHES. ALT : DÉCHARGE AUTOUR DE TOI.",
        "primary": [
          "Éclair 6 dégâts · 26 m",
          "3 sauts (9 m) · ×0,7 par saut"
        ],
        "alt": [
          "Nova 12 dégâts · rayon 8,5 m"
        ]
      },
      {
        "id": "arc-orage",
        "name": "ORAGE",
        "color": 11569919,
        "cooldown": 0.62,
        "altCooldown": 1.8,
        "desc": "FOUDRE LONGUE PORTÉE. ALT : ORAGE RAMIFIÉ SUR UN GROUPE.",
        "primary": [
          "Éclair 13 dégâts · 44 m",
          "1 saut (10 m) · ×0,6 par saut"
        ],
        "alt": [
          "Éclair 9 dégâts · 40 m",
          "6 sauts (12 m) · ×0,8 par saut"
        ]
      }
    ]
  },
  {
    "id": "arms",
    "index": 6,
    "name": "BRAS",
    "modes": [
      {
        "id": "arms-feedbacker",
        "name": "FEEDBACKER",
        "color": 14891570,
        "cooldown": 0.36,
        "altCooldown": 0.36,
        "desc": "POING RAPIDE ET PRÉCIS. TOUCHE UN ENNEMI POUR TE SOIGNER. PARRY LES ATTAQUES AU CONTACT.",
        "primary": [
          "Coup 2,4 dégâts · portée 3,15 m",
          "Soin +4 au contact · poussée 7",
          "Parade (recharge 0,4 s) : renvoie projectiles et attaques au contact"
        ],
        "alt": []
      },
      {
        "id": "arms-knuckleblaster",
        "name": "KNUCKLEBLASTER",
        "color": 16751142,
        "cooldown": 0.85,
        "altCooldown": 0.85,
        "desc": "POING LOURD. GROS DÉGÂTS, FORTE POUSSÉE. ÉBRÈCHE AUSSI LES BARILS ET LES GRILLES.",
        "primary": [
          "Coup 3,5 dégâts · portée 3,7 m",
          "Poussée 26 · pas de soin",
          "Décor : 2,2 dégâts (caisses, barils, grilles)"
        ],
        "alt": []
      },
      {
        "id": "arms-whiplash",
        "name": "WHIPLASH",
        "color": 5232895,
        "cooldown": 0.42,
        "altCooldown": 0.42,
        "desc": "POING + GRAPPIN. VISE UN ENNEMI OU UN MUR POUR T’Y TIRER, SINON FRAPPE.",
        "primary": [
          "Coup 2 dégâts · portée 3,15 m",
          "Soin +4 au contact · poussée 11",
          "Grappin : attire un ennemi léger ou tire V1 vers un point d’accroche"
        ],
        "alt": []
      }
    ]
  }
];
