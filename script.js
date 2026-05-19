// =========================================
//   FlashEnglish — Logique de l'application
// =========================================

// --- Liste des flashcards (anglais / français) ---
const flashcards = [
  { english: "Apple",       french: "Pomme" },
  { english: "Dog",         french: "Chien" },
  { english: "Cat",         french: "Chat" },
  { english: "House",       french: "Maison" },
  { english: "Car",         french: "Voiture" },
  { english: "Book",        french: "Livre" },
  { english: "Water",       french: "Eau" },
  { english: "Sun",         french: "Soleil" },
  { english: "Friend",      french: "Ami(e)" },
  { english: "Food",        french: "Nourriture" },
  { english: "School",      french: "École" },
  { english: "Happy",       french: "Heureux / Heureuse" },
  { english: "Tree",        french: "Arbre" },
  { english: "Bird",        french: "Oiseau" },
  { english: "Music",       french: "Musique" },
  { english: "Moon",        french: "Lune" },
  { english: "Bread",       french: "Pain" },
  { english: "Family",      french: "Famille" },
  { english: "Work",        french: "Travail" },
  { english: "Love",        french: "Amour" },
];

// --- Messages d'encouragement selon le score ---
function getMessage(bon, total) {
  const pourcentage = (bon / total) * 100;

  if (pourcentage === 100) {
    return { emoji: "🏆", titre: "Parfait !", message: "Tu as tout bon ! Tu es incroyable !" };
  } else if (pourcentage >= 80) {
    return { emoji: "🎉", titre: "Excellent !", message: "Très bien joué, continue comme ça !" };
  } else if (pourcentage >= 60) {
    return { emoji: "😊", titre: "Bien joué !", message: "Tu progresses ! Encore un peu de pratique." };
  } else if (pourcentage >= 40) {
    return { emoji: "💪", titre: "Courage !", message: "Continue à t'entraîner, tu vas y arriver !" };
  } else {
    return { emoji: "📚", titre: "On continue !", message: "La pratique rend parfait. Réessaie !" };
  }
}

// --- Mélanger les cartes aléatoirement ---
function melangerTableau(tableau) {
  const copie = [...tableau];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

// --- État de l'application ---
let cartes = [];
let indexActuel = 0;
let scorebon = 0;
let scoreMauvais = 0;
let carteRetournee = false;

// --- Récupération des éléments HTML ---
const carte         = document.getElementById('card');
const motAnglais    = document.getElementById('word-english');
const motFrancais   = document.getElementById('word-french');
const progressBar   = document.getElementById('progress-bar');
const progressText  = document.getElementById('progress-text');
const scoreBonEl    = document.getElementById('score-good');
const scoreMauvaisEl = document.getElementById('score-bad');
const answerButtons = document.getElementById('answer-buttons');
const instruction   = document.getElementById('instruction');
const gameScreen    = document.getElementById('game-screen');
const resultScreen  = document.getElementById('result-screen');
const btnGood       = document.getElementById('btn-good');
const btnBad        = document.getElementById('btn-bad');
const btnRestart    = document.getElementById('btn-restart');

// --- Afficher la carte courante ---
function afficherCarte() {
  const carteActuelle = cartes[indexActuel];

  // Mettre à jour le contenu
  motAnglais.textContent = carteActuelle.english;
  motFrancais.textContent = carteActuelle.french;

  // Réinitialiser l'état de retournement
  carteRetournee = false;
  carte.classList.remove('is-flipped');

  // Cacher les boutons de réponse, montrer l'instruction
  answerButtons.classList.add('hidden');
  instruction.classList.remove('hidden');

  // Mettre à jour la barre de progression
  const progression = (indexActuel / cartes.length) * 100;
  progressBar.style.width = progression + '%';
  progressText.textContent = `Carte ${indexActuel + 1} / ${cartes.length}`;
}

// --- Retourner la carte au clic ---
carte.addEventListener('click', function () {
  // Ne rien faire si la carte est déjà retournée
  if (carteRetournee) return;

  carteRetournee = true;
  carte.classList.add('is-flipped');

  // Montrer les boutons de réponse, cacher l'instruction
  answerButtons.classList.remove('hidden');
  instruction.classList.add('hidden');
});

// --- L'utilisateur clique sur "Je savais !" ---
btnGood.addEventListener('click', function () {
  scorebon++;
  scoreBonEl.textContent = scorebon;
  cartesSuivante();
});

// --- L'utilisateur clique sur "Je ne savais pas" ---
btnBad.addEventListener('click', function () {
  scoreMauvais++;
  scoreMauvaisEl.textContent = scoreMauvais;
  cartesSuivante();
});

// --- Passer à la carte suivante ou afficher le résultat ---
function cartesSuivante() {
  indexActuel++;

  if (indexActuel < cartes.length) {
    afficherCarte();
  } else {
    afficherResultat();
  }
}

// --- Afficher l'écran de résultat final ---
function afficherResultat() {
  // Cacher l'écran de jeu, montrer le résultat
  gameScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');

  // Obtenir le message selon le score
  const resultat = getMessage(scorebon, cartes.length);

  // Remplir les informations de résultat
  document.getElementById('result-emoji').textContent = resultat.emoji;
  document.getElementById('result-title').textContent = resultat.titre;
  document.getElementById('result-message').textContent =
    `${resultat.message} Tu as réussi ${scorebon} carte${scorebon > 1 ? 's' : ''} sur ${cartes.length} !`;
  document.getElementById('final-good').textContent = scorebon;
  document.getElementById('final-bad').textContent = scoreMauvais;
}

// --- Recommencer le jeu ---
btnRestart.addEventListener('click', function () {
  demarrerJeu();
});

// --- Initialiser et démarrer le jeu ---
function demarrerJeu() {
  // Réinitialiser le score
  scorebon = 0;
  scoreMauvais = 0;
  indexActuel = 0;
  scoreBonEl.textContent = '0';
  scoreMauvaisEl.textContent = '0';

  // Mélanger les cartes
  cartes = melangerTableau(flashcards);

  // Afficher l'écran de jeu
  gameScreen.classList.remove('hidden');
  resultScreen.classList.add('hidden');

  // Afficher la première carte
  afficherCarte();
}

// --- Lancer l'application au chargement de la page ---
demarrerJeu();
