import React, { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Download,
  User,
  ClipboardList,
  FileText,
  Settings,
  AlertCircle,
  TrendingUp,
  Zap,
} from "lucide-react";

const BilanGolfeur = () => {
  const [step, setStep] = useState(1);
  const [selectedAssessments, setSelectedAssessments] = useState({
    tpi: true, // Valeurs par défaut mises à true pour le test
    power: true,
  });

  const [examinerInfo, setExaminerInfo] = useState({
    nom: "Dupont",
    prenom: "Marie",
    titre: "Physiothérapeute du Sport",
    telephone: "555-1234",
    email: "marie.dupont@clinic.com",
    adresse: "",
  });

  const [patientInfo, setPatientInfo] = useState({
    nom: "Martin",
    prenom: "Louis",
    age: "35",
    handicap: "12",
    lateralite: "droitier",
  });

  // Résultats de mobilité TPI (sélections multiples possibles pour une section, ex: 'faible' ET 'douloureux')
  const [testResults, setTestResults] = useState({});
  // Résultats de force/puissance (une seule sélection possible par test)
  const [powerTestResults, setPowerTestResults] = useState({});

  // ----------------------------------------------------
  // I. DONNÉES DES TESTS ET EXERCICES
  // ----------------------------------------------------

  // Tests de force et puissance complets (14 tests) - (Votre code original)
  const powerTests = [
    {
      id: "single_arm_press",
      name: "Single-Arm Press",
      category: "Force - Poussée unilatérale",
      description:
        "Pousser une charge bras par bras en maintenant stabilité du tronc.",
      normeMasculin: {
        excellent: ">25kg",
        bon: "20-25kg",
        moyen: "15-20kg",
        faible: "<15kg",
      },
      normeFeminin: {
        excellent: ">15kg",
        bon: "12-15kg",
        moyen: "8-12kg",
        faible: "<8kg",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "single_arm_pull",
      name: "Single-Arm Pull",
      category: "Force - Tirage unilatéral",
      description:
        "Tirer avec élastique/poulie bras par bras sans compenser avec le tronc.",
      normeMasculin: {
        excellent: ">30kg",
        bon: "25-30kg",
        moyen: "18-25kg",
        faible: "<18kg",
      },
      normeFeminin: {
        excellent: ">20kg",
        bon: "15-20kg",
        moyen: "10-15kg",
        faible: "<10kg",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "split_squat",
      name: "Split Squat Test",
      category: "Force - Membre inférieur",
      description:
        "Fente statique contrôlée, descendre à 90° de flexion. Comparer droite/gauche.",
      normeMasculin: {
        excellent: ">12 reps",
        bon: "8-12 reps",
        moyen: "5-8 reps",
        faible: "<5 reps",
      },
      normeFeminin: {
        excellent: ">10 reps",
        bon: "6-10 reps",
        moyen: "4-6 reps",
        faible: "<4 reps",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "deadlift_hinge",
      name: "Deadlift / Hinge",
      category: "Force - Chaîne postérieure",
      description:
        "Déplacement de hanche propre (hip hinge) puis avec charge légère.",
      normeMasculin: {
        excellent: ">1.5x poids corps",
        bon: "1.2-1.5x",
        moyen: "1-1.2x",
        faible: "<1x",
      },
      normeFeminin: {
        excellent: ">1.2x poids corps",
        bon: "1-1.2x",
        moyen: "0.8-1x",
        faible: "<0.8x",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "grip_strength",
      name: "Grip Strength",
      category: "Force - Force globale",
      description:
        "Test au dynamomètre de préhension, 2-3 essais par main. Moyenne des meilleurs.",
      normeMasculin: {
        excellent: ">50kg",
        bon: "40-50kg",
        moyen: "30-40kg",
        faible: "<30kg",
      },
      normeFeminin: {
        excellent: ">35kg",
        bon: "28-35kg",
        moyen: "20-28kg",
        faible: "<20kg",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "vertical_jump",
      name: "Vertical Jump",
      category: "Puissance - Membres inférieurs",
      description:
        "Saut vertical maximal, mesurer la différence entre position debout bras levés et hauteur du saut.",
      normeMasculin: {
        excellent: ">60cm",
        bon: "50-60cm",
        moyen: "40-50cm",
        faible: "<40cm",
      },
      normeFeminin: {
        excellent: ">50cm",
        bon: "40-50cm",
        moyen: "30-40cm",
        faible: "<30cm",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "cmj_squat_jump",
      name: "CMJ / Squat Jump",
      category: "Puissance - Concentrique vs Pliométrique",
      description:
        "SJ (squat jump) sans élan, CMJ (countermovement jump) avec élan vers le bas. Comparer les deux.",
      normeMasculin: {
        excellent: "CMJ >65cm",
        bon: "CMJ 55-65cm",
        moyen: "CMJ 45-55cm",
        faible: "CMJ <45cm",
      },
      normeFeminin: {
        excellent: "CMJ >55cm",
        bon: "CMJ 45-55cm",
        moyen: "35-45cm",
        faible: "CMJ <35cm",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "med_ball_chest_pass",
      name: "Med Ball Chest Pass",
      category: "Puissance - Linéaire haut du corps",
      description:
        "Assis dos au mur, lancer un medicine ball de 3kg bras tendus aussi loin que possible.",
      normeMasculin: {
        excellent: ">3.5m",
        bon: "3-3.5m",
        moyen: "2.5-3m",
        faible: "<2.5m",
      },
      normeFeminin: {
        excellent: ">2.5m",
        bon: "2-2.5m",
        moyen: "1.8-2m",
        faible: "<1.8m",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "sit_up_throw",
      name: "Sit-Up and Throw",
      category: "Puissance - Transfert tronc",
      description:
        "Sit-up explosif avec lancer de medicine ball vers l'avant. Mesurer la distance.",
      normeMasculin: {
        excellent: ">4m",
        bon: "3.5-4m",
        moyen: "3-3.5m",
        faible: "<3m",
      },
      normeFeminin: {
        excellent: ">3m",
        bon: "2.5-3m",
        moyen: "2-2.5m",
        faible: "<2m",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "rotational_throw",
      name: "Rotational Med Ball Throw",
      category: "Puissance - Rotatoire",
      description:
        "Position de golf, lancer un medicine ball de 3kg latéralement en rotation complète. Tester droite et gauche.",
      normeMasculin: {
        excellent: ">4m",
        bon: "3.5-4m",
        moyen: "3-3.5m",
        faible: "<3m",
      },
      normeFeminin: {
        excellent: ">3m",
        bon: "2.5-3m",
        moyen: "2-2.5m",
        faible: "<2m",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "speed_training",
      name: "Speed Training Test",
      category: "Puissance - Vitesse de swing",
      description:
        "3 swings à effort maximal, mesure de la vitesse au radar (club head speed).",
      normeMasculin: {
        excellent: ">110 mph",
        bon: "100-110 mph",
        moyen: "90-100 mph",
        faible: "<90 mph",
      },
      normeFeminin: {
        excellent: ">90 mph",
        bon: "80-90 mph",
        moyen: "70-80 mph",
        faible: "<70 mph",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "plank_hold",
      name: "Plank Hold",
      category: "Force - Core",
      description:
        "Maintenir une position de planche (gainage) sur les avant-bras, corps aligné.",
      normeMasculin: {
        excellent: ">120s",
        bon: "90-120s",
        moyen: "60-90s",
        faible: "<60s",
      },
      normeFeminin: {
        excellent: ">90s",
        bon: "60-90s",
        moyen: "45-60s",
        faible: "<45s",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "side_plank",
      name: "Side Plank Hold",
      category: "Force - Core latéral",
      description:
        "Maintenir une position de planche latérale, corps aligné, sur l'avant-bras. Tester les deux côtés.",
      normeMasculin: {
        excellent: ">90s",
        bon: "60-90s",
        moyen: "45-60s",
        faible: "<45s",
      },
      normeFeminin: {
        excellent: ">60s",
        bon: "45-60s",
        moyen: "30-45s",
        faible: "<30s",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
    {
      id: "push_up",
      name: "Push-Up Test",
      category: "Force - Haut du corps",
      description:
        "Nombre maximum de pompes complètes réalisées sans pause (technique correcte).",
      normeMasculin: {
        excellent: ">40",
        bon: "30-40",
        moyen: "20-30",
        faible: "<20",
      },
      normeFeminin: {
        excellent: ">25",
        bon: "15-25",
        moyen: "10-15",
        faible: "<10",
      },
      options: [
        { value: "excellent", label: "Excellent", color: "green" },
        { value: "bon", label: "Bon", color: "blue" },
        { value: "moyen", label: "Moyen", color: "yellow" },
        { value: "faible", label: "Faible", color: "red" },
      ],
    },
  ];

  const powerExercises = {
    single_arm_press: [
      {
        name: "Single-arm dumbbell press",
        desc: "Debout ou assis, 8-12kg, 3x10/bras",
      },
      {
        name: "Landmine press unilatéral",
        desc: "Barre landmine, poussée explosive, 4x8/bras",
      },
      {
        name: "Push-ups sur genoux",
        desc: "Développer la base de force, 3x10",
      },
    ],
    single_arm_pull: [
      {
        name: "Single-arm dumbbell row",
        desc: "Genou sur banc, 12-16kg, 3x10/bras",
      },
      {
        name: "Single-arm cable row",
        desc: "Poulie basse, rotation légère, 4x10/bras",
      },
      {
        name: "Band-assisted pull",
        desc: "Tirage avec élastique léger, 3x12/bras",
      },
    ],
    split_squat: [
      {
        name: "Bulgarian split squat",
        desc: "Pied arrière surélevé, 3x10/jambe avec poids",
      },
      {
        name: "Walking lunges",
        desc: "Fentes marchées avec haltères, 3x10/jambe",
      },
      {
        name: "Assisted split squat",
        desc: "Tenir support pour équilibre, 3x10/jambe",
      },
    ],
    deadlift_hinge: [
      { name: "Romanian deadlift", desc: "Barre 40-60kg, 4x8 reps" },
      {
        name: "Single-leg RDL",
        desc: "Haltère léger, 3x8/jambe pour équilibre",
      },
      {
        name: "Hip hinge au poids du corps",
        desc: "Pattern movement sans charge, 3x15",
      },
    ],
    grip_strength: [
      {
        name: "Heavy farmer carries",
        desc: "Charges lourdes (50% poids corps/main), 3x40m",
      },
      { name: "Dead hangs", desc: "Suspension à la barre, 3x30-45s" },
      { name: "Grip squeezes", desc: "Presser une balle, 3x15 reps/main" },
    ],
    vertical_jump: [
      { name: "Jump squats", desc: "Squat suivi d'un saut explosif, 3x10" },
      { name: "Box jumps", desc: "Sauter sur une box de 40-60cm, 4x8" },
      {
        name: "Squats au poids du corps",
        desc: "Descente contrôlée, remontée explosive, 3x15",
      },
    ],
    cmj_squat_jump: [
      { name: "CMJ avec charge légère", desc: "Gilet lesté 5-10kg, 3x8 sauts" },
      {
        name: "Depth jumps",
        desc: "Descendre box 40cm puis sauter maximum, 3x6",
      },
      {
        name: "Squat jumps au poids du corps",
        desc: "Position squat, sauter verticalement, 3x8",
      },
    ],
    med_ball_chest_pass: [
      {
        name: "Plyometric push-ups",
        desc: "Pompes explosives avec décollage des mains, 3x8",
      },
      {
        name: "Medicine ball slams",
        desc: "Claquer le ball au sol avec force, 3x10",
      },
      {
        name: "Chest press explosif",
        desc: "Développé couché avec phase explosive, 4x6-8",
      },
    ],
    sit_up_throw: [
      {
        name: "V-ups explosifs",
        desc: "Toucher les pieds en position V, 3x12",
      },
      {
        name: "Sit-up and throw progressif",
        desc: "Augmenter distance et poids du ball, 3x10",
      },
      { name: "Sit-ups classiques", desc: "Renforcer le core, 3x15 reps" },
    ],
    rotational_throw: [
      {
        name: "Rotational slams",
        desc: "Claquer le medicine ball en rotation complète, 3x10/côté",
      },
      {
        name: "Landmine rotations",
        desc: "Rotation explosive avec barre landmine, 4x8/côté",
      },
      {
        name: "Cable woodchops explosifs",
        desc: "Rotation explosive haut-bas avec câble, 3x10/côté",
      },
    ],
    speed_training: [
      {
        name: "Overspeed protocol",
        desc: "Alterner club léger/normal/lourd, 3x5 de chaque",
      },
      { name: "Plyometric swings", desc: "Swings explosifs avec pause, 3x8" },
      {
        name: "Med ball rotational throws",
        desc: "Développer puissance rotatoire, 3x8/côté",
      },
    ],
    plank_hold: [
      {
        name: "Plank avec variations",
        desc: "Lever alternativement un bras ou une jambe, 3x30s",
      },
      { name: "RKC plank", desc: "Planche avec contraction maximale, 3x20s" },
      {
        name: "Plank sur genoux",
        desc: "Maintenir 30-45s, progresser vers complète, 3x",
      },
    ],
    side_plank: [
      {
        name: "Side plank avec rotation",
        desc: "Rotation du tronc en position planche latérale, 3x10/côté",
      },
      {
        name: "Side plank avec leg lift",
        desc: "Lever la jambe du dessus en maintenant position, 3x8/côté",
      },
      {
        name: "Side plank sur genoux",
        desc: "Maintenir 20-30s/côté, progresser vers complète, 3x",
      },
    ],
    push_up: [
      {
        name: "Diamond push-ups",
        desc: "Mains rapprochées formant un diamant, 3x10",
      },
      {
        name: "Archer push-ups",
        desc: "Pompes en transférant le poids d'un côté, 3x8/côté",
      },
      {
        name: "Incline push-ups",
        desc: "Pompes sur un support surélevé, 3x12",
      },
    ],
  };

  // Exercices de correction TPI (Nouveau Dictionnaire)
  const tpiExercises = {
    posture_s: [
      {
        name: "Pelvic Tilt Drill",
        desc: "Debout, bascule antéro-postérieure du bassin, 3x10 reps",
      },
      {
        name: "Supine Bridge Hold",
        desc: "Pont fessier, maintenir le bassin en position neutre/légère rétroversion, 3x45s",
      },
      {
        name: "Dead Bug (Alternating)",
        desc: "Exercice de gainage au sol avec mouvement des membres, 3x10/côté",
      },
    ],
    posture_c: [
      {
        name: "Thoracic Extension Mobilization",
        desc: "Extension thoracique sur rouleau en mousse (foam roller), 3x10 reps",
      },
      {
        name: "Wall Slide/Angel",
        desc: "Épaule/dos contre le mur, glisser les bras vers le haut, 3x10 reps",
      },
      {
        name: "Seated Torso Rotation",
        desc: "Rotation du tronc assis pour améliorer la dissociation, 3x10/côté",
      },
    ],
    pelvic_tilt_limitation: [
      {
        name: "Hip Flexor Stretch (Kneeling)",
        desc: "Étirement du psoas en fente avant, 3x30s/côté",
      },
      {
        name: "Cat-Cow",
        desc: "Mobilisation du bassin et de la colonne en quadrupédie, 3x10 reps",
      },
      {
        name: "Bridge avec Rétroversion Accentée",
        desc: "Pont fessier en insistant sur la rétroversion finale, 3x12 reps",
      },
    ],
    faible_bridge: [
      {
        name: "Glute Bridge (Accentuated Hold)",
        desc: "Maintenir la position haute du pont fessier avec une contraction maximale, 3x15 reps",
      },
      {
        name: "Single-Leg Bridge (Progressive)",
        desc: "Pont fessier sur une seule jambe, 3x8/jambe",
      },
      {
        name: "Clamshells (avec bande)",
        desc: "Renforcement des rotateurs externes avec élastique, 3x15/côté",
      },
    ],
    faible_balance: [
      {
        name: "Balance T-Stance (lent)",
        desc: "Équilibre sur une jambe avec mouvement lent de la jambe libre (T), 3x10/jambe",
      },
      {
        name: "Single Leg RDL (léger)",
        desc: "Soulevé de terre roumain sur une jambe avec charge très légère, 3x8/jambe",
      },
      {
        name: "Chaussure en T (3 points)",
        desc: "Équilibre sur une jambe, toucher 3 points au sol avec l'autre pied, 3x10/jambe",
      },
    ],
    rotation_limitation: [
      // Utilisé pour LQR, Torso et Thoracic rotation limitées
      {
        name: "Seated Thoracic Rotation",
        desc: "Rotation du tronc assis avec bâton sur les épaules, 3x10/côté",
      },
      {
        name: "Side Lying Windmill",
        desc: "Mobilisation rotatoire du haut du dos au sol, 3x10/côté",
      },
      {
        name: "Cable Woodchops (léger)",
        desc: "Rotation du tronc avec poulie (faible résistance), 3x10/côté",
      },
    ],
    tight_lat: [
      {
        name: "Lat Stretch (Door Frame)",
        desc: "Étirement du grand dorsal à l'aide d'un cadre de porte, 3x45s/côté",
      },
      {
        name: "Overhead Flexion sur genoux",
        desc: "Flexion de l'épaule en position agenouillée (pour éviter l'hyperextension lombaire), 3x10 reps",
      },
      {
        name: "Dead Hang (assistance)",
        desc: "Suspension à une barre avec assistance ou légère, 3x20s",
      },
    ],
    hip_internal_rotation_limitation: [
      {
        name: "90/90 Internal Rotation Stretch",
        desc: "Étirement statique en position 90/90 avec inclinaison avant, 3x45s/côté",
      },
      {
        name: "Pigeon Pose",
        desc: "Étirement du fessier/rotateurs externes, 3x45s/côté",
      },
      {
        name: "Knee-to-Knee Drill",
        desc: "Mouvement de rotation interne de hanche au sol (genoux joints), 3x15 reps",
      },
    ],
    douloureux: [
      {
        name: "Consulter un spécialiste (URGENT)",
        desc: "Arrêter tout exercice impliquant la zone douloureuse et consulter un professionnel.",
      },
      {
        name: "Mouvement léger et sans impact",
        desc: "Se concentrer sur des étirements dynamiques légers et lents, sans douleur.",
      },
      {
        name: "Repos actif",
        desc: "Marche légère ou vélo stationnaire à faible intensité.",
      },
    ],
  };

  // Tests TPI (Votre code original)
  const tpiTests = [
    {
      id: "posture",
      name: "Posture",
      fonction: "Core control",
      description: "Observer la posture globale du patient de profil.",
      criteres: "Alignement neutre de la colonne",
      sections: [
        {
          id: "posture_type",
          label: "Type de posture",
          options: [
            { value: "neutre", label: "Neutre" },
            { value: "posture_s", label: "Posture en S" },
            { value: "posture_c", label: "Posture en C" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "pelvic_tilt",
      name: "Pelvic Tilt Test",
      fonction: "Core control",
      description:
        "Allongé sur le dos, genoux pliés, alterner entre antéversion et rétroversion du bassin.",
      criteres: "Capacité à bouger le bassin dans les deux directions",
      sections: [
        {
          id: "pelvic_movement",
          label: "Mouvement du bassin",
          options: [
            {
              value: "aucune_direction",
              label: "Ne peut aller dans aucune direction",
            },
            { value: "pas_lordose", label: "Ne peut aller en lordose" },
            { value: "pas_cyphose", label: "Ne peut aller en cyphose" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "bridge",
      name: "Bridge Test",
      fonction: "Core control",
      description: "Soulever les hanches, maintenir la position.",
      criteres: "Tenue > 10 secondes sans compensation",
      sections: [
        {
          id: "bridge_droite",
          label: "Côté droit",
          options: [
            { value: "normal", label: "Normal (>10 sec)" },
            { value: "faible", label: "Faible (<10 sec)" },
            { value: "crampe", label: "Crampe" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
        {
          id: "bridge_gauche",
          label: "Côté gauche",
          options: [
            { value: "normal", label: "Normal (>10 sec)" },
            { value: "faible", label: "Faible (<10 sec)" },
            { value: "crampe", label: "Crampe" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "single_leg_balance",
      name: "Single Leg Balance Test",
      fonction: "Core control",
      description: "Tenir en équilibre sur une jambe.",
      criteres: "Stabilité et durée de maintien",
      sections: [
        {
          id: "balance_droite",
          label: "Jambe droite",
          options: [
            { value: ">15sec", label: "Supérieur à 15 sec" },
            { value: "11-15sec", label: "11-15 sec" },
            { value: "6-10sec", label: "6-10 sec" },
            { value: "0-5sec", label: "0-5 sec" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
        {
          id: "balance_gauche",
          label: "Jambe gauche",
          options: [
            { value: ">15sec", label: "Supérieur à 15 sec" },
            { value: "11-15sec", label: "11-15 sec" },
            { value: "6-10sec", label: "6-10 sec" },
            { value: "0-5sec", label: "0-5 sec" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "pelvic_rotation",
      name: "Pelvic Rotation Test",
      fonction: "Dissociation du bassin",
      description: "Évaluer la rotation du bassin sans assistance.",
      criteres: "Rotation bilatérale sans assistance",
      sections: [
        {
          id: "pelvic_rot",
          label: "Rotation pelvienne",
          options: [
            { value: "bon_bilateral", label: "Bon bilatéral sans assistance" },
            {
              value: "limite_bilateral",
              label: "Limité bilatéral sans assistance",
            },
            {
              value: "limite_droite",
              label: "Limité à droite sans assistance",
            },
            {
              value: "limite_gauche",
              label: "Limité à gauche sans assistance",
            },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "toe_touch",
      name: "Toe Touch Test",
      fonction: "Dissociation du bassin",
      description: "Se pencher pour toucher les orteils.",
      criteres: "Atteindre les orteils sans douleur",
      sections: [
        {
          id: "toe_reach",
          label: "Capacité à toucher",
          options: [
            { value: "touche", label: "Touche les orteils" },
            { value: "limite", label: "Limité" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "lower_quarter_rotation",
      name: "Lower Quarter Rotation Test",
      fonction: "Dissociation du bassin",
      criteres: "Rotation > 60° bilatéral",
      sections: [
        {
          id: "lqr_backswing",
          label: "Backswing",
          options: [
            { value: ">60_bilateral", label: "Supérieur à 60° bilatéral" },
            { value: "limite_droite", label: "Limité en rotation côté droit" },
            { value: "limite_gauche", label: "Limité en rotation côté gauche" },
            { value: "limite_bilateral", label: "Limité bilatéralement" },
          ],
        },
        {
          id: "lqr_downswing",
          label: "Downswing",
          options: [
            { value: ">60_bilateral", label: "Supérieur à 60° bilatéral" },
            { value: "limite_droite", label: "Limité en rotation côté droit" },
            { value: "limite_gauche", label: "Limité en rotation côté gauche" },
            { value: "limite_bilateral", label: "Limité bilatéralement" },
          ],
        },
      ],
    },
    {
      id: "torso_rotation",
      name: "Torso Rotation Test",
      fonction: "Dissociation du bassin",
      description: "Rotation du tronc assis.",
      criteres: "Rotation bilatérale sans assistance",
      sections: [
        {
          id: "torso_rot",
          label: "Rotation du tronc",
          options: [
            { value: "bon_bilateral", label: "Bon bilatéral sans assistance" },
            {
              value: "limite_bilateral",
              label: "Limité bilatéral sans assistance",
            },
            {
              value: "limite_droite",
              label: "Limité à droite sans assistance",
            },
            {
              value: "limite_gauche",
              label: "Limité à gauche sans assistance",
            },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "seated_thoracic",
      name: "Seated Thoracic Rotation",
      fonction: "Quadrant supérieur",
      description: "Rotation thoracique isolée.",
      criteres: "Rotation > 45° chaque côté",
      sections: [
        {
          id: "thoracic_droite",
          label: "Côté droit",
          options: [
            { value: ">45", label: "Rotation supérieure à 45°" },
            { value: "=45", label: "Rotation égale à 45°" },
            { value: "<45", label: "Rotation inférieure à 45°" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
        {
          id: "thoracic_gauche",
          label: "Côté gauche",
          options: [
            { value: ">45", label: "Rotation supérieure à 45°" },
            { value: "=45", label: "Rotation égale à 45°" },
            { value: "<45", label: "Rotation inférieure à 45°" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "neck_rotation",
      name: "Neck Rotation Test",
      fonction: "Posture",
      description: "Rotation cervicale.",
      criteres: "Rotation complète sans limitation",
      sections: [
        {
          id: "neck_droite",
          label: "Rotation droite",
          options: [
            { value: "normal", label: "Normal" },
            {
              value: "limite",
              label: "Limité (ne dépasse pas moitié clavicule)",
            },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
        {
          id: "neck_gauche",
          label: "Rotation gauche",
          options: [
            { value: "normal", label: "Normal" },
            {
              value: "limite",
              label: "Limité (ne dépasse pas moitié clavicule)",
            },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "overhead_squat",
      name: "Overhead Deep Squat",
      fonction: "Release",
      description: "Squat complet avec bras au-dessus de la tête.",
      criteres: "Squat complet avec distribution équilibrée",
      sections: [
        {
          id: "squat_type",
          label: "Type de squat",
          options: [
            { value: "squat_entier", label: "Squat entier" },
            { value: "bras_bas_complet", label: "Bras en bas squat complet" },
            {
              value: "bras_bas_incomplet",
              label: "Bras en bas squat incomplet",
            },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
        {
          id: "poids_distribution",
          label: "Distribution du poids",
          options: [
            { value: "egalement_reparti", label: "Également réparti" },
            { value: "lateralise_droite", label: "Latéralisé à droite" },
            { value: "lateralise_gauche", label: "Latéralisé à gauche" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "lat_test",
      name: "Lat Test",
      fonction: "Release",
      description: "Lever les bras derrière sans cambrer.",
      criteres: "Bras touchent le sol",
      sections: [
        {
          id: "lat_reach",
          label: "Amplitude",
          options: [
            { value: "touche_sol", label: "Touche le sol" },
            { value: "proche_sol", label: "Proche du sol" },
            { value: "loin_sol", label: "Loin du sol" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "90_90",
      name: "90/90 Test",
      fonction: "Release",
      description: "Test de rotation interne/externe de hanche à 90°.",
      criteres: "Amplitude par rapport à l'axe de la colonne",
      sections: [
        {
          id: "90_90_droite",
          label: "Hanche droite",
          options: [
            {
              value: "superieur_axe",
              label: "Supérieur à l'angle de la colonne",
            },
            {
              value: "equivalent_axe",
              label: "Équivalent à l'axe de la colonne",
            },
            {
              value: "inferieur_axe",
              label: "Inférieur à l'axe de la colonne",
            },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
        {
          id: "90_90_gauche",
          label: "Hanche gauche",
          options: [
            {
              value: "superieur_axe",
              label: "Supérieur à l'angle de la colonne",
            },
            {
              value: "equivalent_axe",
              label: "Équivalent à l'axe de la colonne",
            },
            {
              value: "inferieur_axe",
              label: "Inférieur à l'axe de la colonne",
            },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "wrist_flexion_extension",
      name: "Flexion/Extension Poignet",
      fonction: "Problème poignets",
      criteres: "Amplitude > 60° bilatérale",
      sections: [
        {
          id: "flexion",
          label: "Flexion",
          options: [
            { value: "normal", label: "Normal (>60°)" },
            { value: "limite_bilateral", label: "Limité bilatéralement" },
            { value: "limite_droite", label: "Limité à droite" },
            { value: "limite_gauche", label: "Limité à gauche" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
        {
          id: "extension",
          label: "Extension",
          options: [
            { value: "normal", label: "Normal (>60°)" },
            { value: "limite_bilateral", label: "Limité bilatéralement" },
            { value: "limite_droite", label: "Limité à droite" },
            { value: "limite_gauche", label: "Limité à gauche" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "forearm_rotation",
      name: "Rotation Avant-Bras",
      fonction: "Problème poignets",
      criteres: "Amplitude > 80° bilatérale",
      sections: [
        {
          id: "supination",
          label: "Supination",
          options: [
            { value: "normal", label: "Normal (>80°)" },
            { value: "limite_bilateral", label: "Limité bilatéralement" },
            { value: "limite_droite", label: "Limité à droite" },
            { value: "limite_gauche", label: "Limité à gauche" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
        {
          id: "pronation",
          label: "Pronation",
          options: [
            { value: "normal", label: "Normal (>80°)" },
            { value: "limite_bilateral", label: "Limité bilatéralement" },
            { value: "limite_droite", label: "Limité à droite" },
            { value: "limite_gauche", label: "Limité à gauche" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
    {
      id: "wrist_deviation",
      name: "Inclinaison Radiale/Ulnaire Poignet",
      fonction: "Problème poignets",
      criteres: "Amplitude normale bilatérale",
      sections: [
        {
          id: "radiale",
          label: "Inclinaison radiale",
          options: [
            { value: "normal_bilateral", label: "Normale bilatérale" },
            { value: "limite_bilateral", label: "Limitée bilatérale" },
            { value: "limite_droite", label: "Limitée à droite" },
            { value: "limite_gauche", label: "Limitée à gauche" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
        {
          id: "ulnaire",
          label: "Inclinaison ulnaire/cubitale",
          options: [
            { value: "normal_bilateral", label: "Normale bilatérale" },
            { value: "limite_bilateral", label: "Limitée bilatérale" },
            { value: "limite_droite", label: "Limitée à droite" },
            { value: "limite_gauche", label: "Limitée à gauche" },
            { value: "douloureux", label: "Douloureux", isPain: true },
          ],
        },
      ],
    },
  ];

  // ----------------------------------------------------
  // II. FONCTIONS DE GESTION ET D'UTILITÉ
  // ----------------------------------------------------

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const totalSteps =
    4 + (selectedAssessments.tpi ? 1 : 0) + (selectedAssessments.power ? 1 : 0);

  const getColorClass = (level) => {
    switch (level) {
      case "excellent":
        return "bg-green-100 text-green-800 border-green-500";
      case "bon":
        return "bg-blue-100 text-blue-800 border-blue-500";
      case "moyen":
        return "bg-yellow-100 text-yellow-800 border-yellow-500";
      case "faible":
        return "bg-red-100 text-red-800 border-red-500";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const handleTestResult = (testId, sectionId, value) => {
    setTestResults((prev) => {
      const currentSection = prev[testId]?.[sectionId] || [];
      // Pour les options de douleur et autres qui devraient être exclusives
      const isPainOption = tpiTests
        .find((t) => t.id === testId)
        ?.sections.find((s) => s.id === sectionId)
        ?.options.find((o) => o.value === value)?.isPain;
      const isExclusive =
        isPainOption ||
        testId === "posture" ||
        testId === "toe_touch" ||
        testId === "pelvic_rotation";

      let newSection;

      if (isExclusive) {
        // Pour les tests exclusifs ou douleur, on remplace
        newSection = currentSection.includes(value) ? [] : [value];
      } else {
        // Pour les tests multiples (bilatéraux, limitations)
        newSection = currentSection.includes(value)
          ? currentSection.filter((v) => v !== value)
          : [...currentSection, value];
      }

      return {
        ...prev,
        [testId]: {
          ...prev[testId],
          [sectionId]: newSection,
        },
      };
    });
  };

  const handlePowerTestResult = (testId, result) => {
    setPowerTestResults((prev) => ({ ...prev, [testId]: result }));
  };

  // ----------------------------------------------------
  // III. FONCTIONS DE RENDU DES ÉTAPES
  // ----------------------------------------------------

  const renderPatientInfo = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <User className="w-8 h-8 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Informations Patient
        </h2>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom
            </label>
            <input
              type="text"
              value={patientInfo.nom}
              onChange={(e) =>
                setPatientInfo({ ...patientInfo, nom: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Prénom
            </label>
            <input
              type="text"
              value={patientInfo.prenom}
              onChange={(e) =>
                setPatientInfo({ ...patientInfo, prenom: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Âge
            </label>
            <input
              type="number"
              value={patientInfo.age}
              onChange={(e) =>
                setPatientInfo({ ...patientInfo, age: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Handicap
            </label>
            <input
              type="text"
              value={patientInfo.handicap}
              onChange={(e) =>
                setPatientInfo({ ...patientInfo, handicap: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Latéralité
          </label>
          <select
            value={patientInfo.lateralite}
            onChange={(e) =>
              setPatientInfo({ ...patientInfo, lateralite: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="droitier">Droitier</option>
            <option value="gaucher">Gaucher</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderExaminerInfo = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <ClipboardList className="w-8 h-8 text-indigo-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Informations Examinateur
        </h2>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom
            </label>
            <input
              type="text"
              value={examinerInfo.nom}
              onChange={(e) =>
                setExaminerInfo({ ...examinerInfo, nom: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Prénom
            </label>
            <input
              type="text"
              value={examinerInfo.prenom}
              onChange={(e) =>
                setExaminerInfo({ ...examinerInfo, prenom: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Titre/Profession
          </label>
          <input
            type="text"
            value={examinerInfo.titre}
            onChange={(e) =>
              setExaminerInfo({ ...examinerInfo, titre: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Téléphone
            </label>
            <input
              type="tel"
              value={examinerInfo.telephone}
              onChange={(e) =>
                setExaminerInfo({ ...examinerInfo, telephone: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={examinerInfo.email}
              onChange={(e) =>
                setExaminerInfo({ ...examinerInfo, email: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Settings className="w-8 h-8 text-purple-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Sélection des Évaluations
        </h2>
      </div>

      <p className="text-gray-600">
        Choisissez les types d'évaluation à inclure dans le bilan pour le
        patient **{patientInfo.prenom} {patientInfo.nom}**.
      </p>

      <div className="space-y-4">
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-1">
              <Zap className="w-5 h-5 text-orange-500" /> Tests de Mobilité
              (TPI)
            </h3>
            <p className="text-sm text-gray-500">
              Évaluation de la mobilité fonctionnelle spécifique au swing de
              golf.
            </p>
          </div>
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={selectedAssessments.tpi}
              onChange={(e) =>
                setSelectedAssessments({
                  ...selectedAssessments,
                  tpi: e.target.checked,
                })
              }
              className="w-6 h-6 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500"
            />
          </label>
        </div>

        <div className="p-4 border border-gray-200 rounded-lg shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-1">
              <TrendingUp className="w-5 h-5 text-teal-500" /> Tests de Force &
              Puissance
            </h3>
            <p className="text-sm text-gray-500">
              Évaluation des capacités de force et puissance explosives
              essentielles au drive.
            </p>
          </div>
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={selectedAssessments.power}
              onChange={(e) =>
                setSelectedAssessments({
                  ...selectedAssessments,
                  power: e.target.checked,
                })
              }
              className="w-6 h-6 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500"
            />
          </label>
        </div>
      </div>

      {!selectedAssessments.tpi && !selectedAssessments.power && (
        <div className="p-3 bg-red-50 border border-red-300 text-red-700 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          <p className="text-sm font-medium">
            Attention : Veuillez sélectionner au moins une évaluation pour
            continuer.
          </p>
        </div>
      )}
    </div>
  );

  const renderTPITests = () => (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <Zap className="w-8 h-8 text-orange-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Tests de Mobilité Fonctionnelle (TPI)
        </h2>
      </div>

      {tpiTests.map((test) => (
        <div
          key={test.id}
          className="p-6 border border-gray-200 rounded-xl shadow-lg bg-white"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {test.name}{" "}
            <span className="text-sm font-normal text-orange-500">
              ({test.fonction})
            </span>
          </h3>
          <p className="text-gray-600 mb-4">{test.description}</p>
          <p className="text-sm text-gray-500 mb-4">
            **Critères:** {test.criteres}
          </p>

          <div className="space-y-4">
            {test.sections.map((section) => (
              <div
                key={section.id}
                className="p-3 bg-gray-50 rounded-lg border border-gray-100"
              >
                <p className="text-sm font-medium text-gray-700 mb-2">
                  {section.label} :
                </p>
                <div className="flex flex-wrap gap-2">
                  {section.options.map((option) => {
                    const isSelected = testResults[test.id]?.[
                      section.id
                    ]?.includes(option.value);
                    const isPainOption = option.isPain;

                    let baseClass = isPainOption
                      ? "bg-red-200 hover:bg-red-300 text-red-800 border-red-500"
                      : "bg-white hover:bg-gray-100 text-gray-700 border-gray-300";
                    let selectedClass = isPainOption
                      ? "bg-red-500 text-white border-red-700"
                      : "bg-orange-500 text-white border-orange-700";

                    return (
                      <button
                        key={option.value}
                        onClick={() =>
                          handleTestResult(test.id, section.id, option.value)
                        }
                        className={`px-3 py-1 text-xs font-medium rounded-full border transition-colors ${
                          isSelected ? selectedClass : baseClass
                        }`}
                      >
                        {option.isPain && (
                          <AlertCircle className="inline w-3 h-3 mr-1" />
                        )}
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderPowerTests = () => (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="w-8 h-8 text-teal-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Tests de Force et Puissance
        </h2>
      </div>

      {powerTests.map((test) => {
        const currentResult = powerTestResults[test.id];
        // NOTE: Faute de donnée sur le sexe, on utilise les normes masculines par défaut pour simplifier.
        const normes = test.normeMasculin;

        return (
          <div
            key={test.id}
            className="p-6 border border-gray-200 rounded-xl shadow-lg bg-white"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {test.name}{" "}
              <span className="text-sm font-normal text-teal-500">
                ({test.category})
              </span>
            </h3>
            <p className="text-gray-600 mb-4">{test.description}</p>

            <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-800 mb-4">
              **Normes de Référence (H)** :
              <ul className="list-disc list-inside mt-1 ml-2">
                <li>**Excellent:** {normes.excellent}</li>
                <li>**Bon:** {normes.bon}</li>
                <li>**Moyen:** {normes.moyen}</li>
                <li>**Faible:** {normes.faible}</li>
              </ul>
            </div>

            <p className="text-sm font-medium text-gray-700 mb-2">
              Résultat du test :
            </p>
            <div className="flex flex-wrap gap-2">
              {test.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handlePowerTestResult(test.id, option.value)}
                  className={`px-4 py-2 text-sm font-medium rounded-full border transition-all ${
                    currentResult === option.value
                      ? `${getColorClass(option.value)
                          .replace("100", "500")
                          .replace(
                            "text",
                            "border-white text"
                          )} text-white shadow-md`
                      : `${getColorClass(option.value)} hover:bg-opacity-70`
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderSummary = () => {
    const tpiWeaknesses = [];
    const tpiRecommendations = [];

    // 1. ANALYSE ET RECOMMANDATIONS TPI
    tpiTests.forEach((test) => {
      const results = testResults[test.id];
      if (!results) return;

      // Détection de la douleur (Priorité absolue)
      Object.keys(results).forEach((sectionId) => {
        if (
          results[sectionId]?.includes("douloureux") &&
          !tpiWeaknesses.some((w) => w.key === "douloureux")
        ) {
          tpiWeaknesses.push({
            name: `${test.name} (Douleur)`,
            key: "douloureux",
          });
        }
      });
      if (tpiWeaknesses.some((w) => w.key === "douloureux")) return; // Ne pas analyser d'autres faiblesses si douleur détectée

      // Détection des limitations fonctionnelles
      switch (test.id) {
        case "posture":
          const postureType = results.posture_type?.[0];
          if (postureType === "posture_s" || postureType === "posture_c") {
            tpiWeaknesses.push({ name: test.name, key: postureType });
          }
          break;
        case "pelvic_tilt":
          const pelvicMovement = results.pelvic_movement?.[0];
          if (
            pelvicMovement === "pas_lordose" ||
            pelvicMovement === "pas_cyphose" ||
            pelvicMovement === "aucune_direction"
          ) {
            tpiWeaknesses.push({
              name: test.name,
              key: "pelvic_tilt_limitation",
            });
          }
          break;
        case "bridge":
          const isWeakBridge =
            results.bridge_droite?.includes("faible") ||
            results.bridge_gauche?.includes("faible");
          if (isWeakBridge) {
            tpiWeaknesses.push({ name: test.name, key: "faible_bridge" });
          }
          break;
        case "single_leg_balance":
          const isPoorBalance =
            results.balance_droite?.includes("0-5sec") ||
            results.balance_gauche?.includes("0-5sec");
          if (isPoorBalance) {
            tpiWeaknesses.push({ name: test.name, key: "faible_balance" });
          }
          break;
        case "lower_quarter_rotation":
          const isLQRlimited =
            results.lqr_backswing?.some((v) => v.includes("limite")) ||
            results.lqr_downswing?.some((v) => v.includes("limite"));
          if (isLQRlimited) {
            tpiWeaknesses.push({ name: test.name, key: "rotation_limitation" });
          }
          break;
        case "torso_rotation":
          const isTorsoLimited = results.torso_rot?.some((v) =>
            v.includes("limite")
          );
          if (isTorsoLimited) {
            tpiWeaknesses.push({ name: test.name, key: "rotation_limitation" });
          }
          break;
        case "seated_thoracic":
          const isThoracicLimited =
            results.thoracic_droite?.includes("<45") ||
            results.thoracic_gauche?.includes("<45");
          if (isThoracicLimited) {
            tpiWeaknesses.push({ name: test.name, key: "rotation_limitation" });
          }
          break;
        case "lat_test":
          if (results.lat_reach?.includes("loin_sol")) {
            tpiWeaknesses.push({ name: test.name, key: "tight_lat" });
          }
          break;
        case "90_90":
          const isHipRotLimited =
            results["90_90_droite"]?.includes("inferieur_axe") ||
            results["90_90_gauche"]?.includes("inferieur_axe");
          if (isHipRotLimited) {
            tpiWeaknesses.push({
              name: test.name,
              key: "hip_internal_rotation_limitation",
            });
          }
          break;
        // Note: Le Toe Touch est principalement un indicateur, souvent adressé par les corrections de posture ou tilt pelvien
      }
    });

    // Collecter les recommandations TPI uniques
    const uniqueTPIWeaknessKeys = Array.from(
      new Set(tpiWeaknesses.map((w) => w.key))
    );
    uniqueTPIWeaknessKeys.forEach((key) => {
      const exercises = tpiExercises[key];
      if (exercises) {
        exercises.forEach((ex) => {
          if (!tpiRecommendations.some((r) => r.name === ex.name)) {
            tpiRecommendations.push(ex);
          }
        });
      }
    });

    // 2. ANALYSE ET RECOMMANDATIONS FORCE/PUISSANCE
    const powerWeaknesses = Object.keys(powerTestResults)
      .filter(
        (testId) =>
          powerTestResults[testId] === "faible" ||
          powerTestResults[testId] === "moyen"
      )
      .map((testId) => powerTests.find((t) => t.id === testId));

    const powerRecommendations = powerWeaknesses.flatMap(
      (test) => powerExercises[test.id] || []
    );

    // 3. Rendu
    return (
      <div className="space-y-8">
        <div className="flex items-center gap-3 mb-6">
          <Download className="w-8 h-8 text-green-600" />
          <h2 className="text-2xl font-bold text-gray-800">
            Résumé et Plan d'Action Personnalisé
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 border-l-4 border-orange-500 bg-orange-50 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold text-orange-700 mb-3">
              ⚠️ Déficits de Mobilité (TPI)
            </h3>
            {tpiWeaknesses.length > 0 ? (
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {/* Afficher les faiblesses trouvées (les doublons sont gérés par la recherche de clés unique) */}
                {tpiWeaknesses.map((weakness, index) => (
                  <li key={index} className="font-medium">
                    {weakness.name.replace(" (Douleur)", "")} :{" "}
                    <span className="font-normal text-sm">
                      {weakness.key === "douloureux"
                        ? "**Douleur détectée**"
                        : "Limitation fonctionnelle (" +
                          (weakness.key.includes("rotation")
                            ? "Rotation"
                            : weakness.key.includes("posture")
                            ? "Posture"
                            : "Force/Stabilité") +
                          ")"}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-600">
                ✅ Aucune limitation majeure de mobilité fonctionnelle détectée.
              </p>
            )}
          </div>

          <div className="p-5 border-l-4 border-teal-500 bg-teal-50 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold text-teal-700 mb-3">
              💪 Faiblesses Force/Puissance
            </h3>
            {powerWeaknesses.length > 0 ? (
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {powerWeaknesses.map((test) => (
                  <li key={test.id} className="font-medium">
                    {test.name} :{" "}
                    <span className={`font-normal text-sm text-teal-700`}>
                      Résultat : **{powerTestResults[test.id]?.toUpperCase()}**
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-600">
                🎉 Excellents résultats de force et puissance!
              </p>
            )}
          </div>
        </div>

        {/* NOUVELLE SECTION POUR LES RECOMMANDATIONS TPI */}
        {tpiRecommendations.length > 0 && (
          <div className="p-5 border-t-2 border-orange-300 rounded-lg bg-white shadow-md mt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-orange-600" /> Plan d'Action -
              Mobilité (TPI)
            </h3>
            <p className="text-gray-600 mb-4">
              Ces exercices sont recommandés pour corriger les **limitations
              fonctionnelles** identifiées (Mobilité / Stabilité du Core) :
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tpiRecommendations.map((rec, index) => (
                <div
                  key={`tpi-${index}`}
                  className="p-3 border border-orange-200 rounded-lg bg-orange-50"
                >
                  <p className="font-semibold text-sm text-gray-800">
                    {rec.name}
                  </p>
                  <p className="text-xs text-gray-500">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION POUR LES RECOMMANDATIONS FORCE/PUISSANCE */}
        {powerWeaknesses.length > 0 && (
          <div className="p-5 border-t-2 border-teal-300 rounded-lg bg-white shadow-md mt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-teal-600" /> Plan d'Action -
              Force & Puissance
            </h3>
            <p className="text-gray-600 mb-4">
              Ces exercices sont recommandés pour augmenter la **Force et la
              Puissance** dans les domaines jugés faibles/moyens :
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {powerRecommendations.map((rec, index) => (
                <div
                  key={`power-${index}`}
                  className="p-3 border border-teal-200 rounded-lg bg-teal-50"
                >
                  <p className="font-semibold text-sm text-gray-800">
                    {rec.name}
                  </p>
                  <p className="text-xs text-gray-500">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // ----------------------------------------------------
  // IV. RENDER PRINCIPAL
  // ----------------------------------------------------

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return renderPatientInfo();
      case 2:
        return renderExaminerInfo();
      case 3:
        return renderSettings();
      default:
        const assessmentsSteps = [];
        if (selectedAssessments.tpi) {
          assessmentsSteps.push({
            index: assessmentsSteps.length + 4,
            component: renderTPITests,
          });
        }
        if (selectedAssessments.power) {
          assessmentsSteps.push({
            index: assessmentsSteps.length + 4,
            component: renderPowerTests,
          });
        }

        const currentAssessmentStep = assessmentsSteps.find(
          (s) => s.index === step
        );

        if (currentAssessmentStep) {
          return currentAssessmentStep.component();
        }

        return renderSummary();
    }
  };

  const isLastStep = step >= totalSteps;
  const isNextDisabled =
    step === 3 && !selectedAssessments.tpi && !selectedAssessments.power;
  const isPatientInfoIncomplete =
    step === 1 && (!patientInfo.nom || !patientInfo.prenom || !patientInfo.age);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold text-center text-gray-900 mb-8 flex items-center justify-center gap-2">
        <ClipboardList className="w-8 h-8 text-blue-600" />
        Bilan Physio-Sportif Golf 🏌️‍♂️
      </h1>

      <div className="mb-8">
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          ></div>
        </div>
        <p className="text-center mt-2 text-sm text-gray-600">
          Étape **{step}** sur **{totalSteps}**
        </p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-xl">
        {renderStepContent()}
      </div>

      <div className="mt-8 flex justify-between">
        <button
          onClick={prevStep}
          disabled={step === 1}
          className={`px-6 py-2 rounded-full font-semibold transition-colors flex items-center gap-2 ${
            step === 1
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          Précédent
        </button>

        <button
          onClick={nextStep}
          disabled={isNextDisabled || isPatientInfoIncomplete || isLastStep}
          className={`px-6 py-2 rounded-full font-semibold transition-all flex items-center gap-2 ${
            isNextDisabled || isPatientInfoIncomplete || isLastStep
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl"
          }`}
        >
          {isLastStep ? "Terminer & Télécharger" : "Suivant"}
          {isLastStep ? (
            <Download className="w-5 h-5" />
          ) : (
            <ChevronRight className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
};

// CETTE LIGNE EST CRUCIALE POUR L'IMPORTATION DEPUIS index.js
export default BilanGolfeur;
