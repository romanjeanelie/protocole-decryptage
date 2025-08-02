// État du jeu
// Séquence de cristaux Kyber initiale
let piles = [
  [2, 1, 4, 3], // Easy
  [3, 5, 1, 4, 2], // Medium
  [6, 2, 4, 1, 5, 3], // Hard
];
let sequence = []; // Séquence de commandes droïde
let attempts = 0; // Nombre de tentatives
let unlockedHints = [false, false, false]; // Suivi des indices débloqués

// Éléments DOM
const pileElement = document.getElementById("pile");
const sequenceElement = document.getElementById("sequence");
const messageElement = document.getElementById("message");

// Boutons
const saButton = document.getElementById("sa");
const raButton = document.getElementById("ra");
const rraButton = document.getElementById("rra");
const validateButton = document.getElementById("validate");
const resetButton = document.getElementById("reset");

// Boutons d'indices
const hint1Button = document.getElementById("hint1-btn");
const hint2Button = document.getElementById("hint2-btn");
const hint3Button = document.getElementById("hint3-btn");

// Éléments d'indices
const hint1Element = document.getElementById("hint1");
const hint2Element = document.getElementById("hint2");
const hint3Element = document.getElementById("hint3");

// Config
// const maxAttempts = 5;

// Get level
const urlParams = new URLSearchParams(window.location.search);
const difficulty = urlParams.get("difficulty"); // 'easy', 'medium', 'hard'
let pile;

switch (difficulty) {
  case "medium":
    pile = [...piles[1]];
    break;
  case "hard":
    pile = [...piles[2]];
    break;
  case "easy":
  default:
    pile = [...piles[0]];
    break;
}

// Initialisation de l'affichage
function updateDisplay() {
  pileElement.textContent = JSON.stringify(pile);
  sequenceElement.textContent = sequence.join(" ");
}

// Opérations sur la pile
function sa(array) {
  // Swap les deux premiers éléments s'ils existent
  if (array.length >= 2) {
    const copy = [...array];
    [copy[0], copy[1]] = [copy[1], copy[0]];
    return copy;
  }
  return array;
}

function ra(array) {
  // Rotate tous les éléments vers le haut (le premier devient dernier)
  if (array.length >= 2) {
    const copy = [...array];
    const first = copy.shift();
    copy.push(first);
    return copy;
  }
  return array;
}

function rra(array) {
  // Rotate tous les éléments vers le bas (le dernier devient premier)
  if (array.length >= 2) {
    const copy = [...array];
    const last = copy.pop();
    copy.unshift(last);
    return copy;
  }
  return array;
}

// Vérifier si la pile est triée
function isSorted(array) {
  for (let i = 0; i < array.length - 1; i++) {
    if (array[i] > array[i + 1]) {
      return false;
    }
  }
  return true;
}

// Exécuter une séquence d'opérations sur la pile
function executeSequence(array, sequence) {
  let result = [...array];
  console.log("État initial:", JSON.stringify(result));

  for (let i = 0; i < sequence.length; i++) {
    const operation = sequence[i];
    let newResult;
    switch (operation) {
      case "sa":
      case "SX": // SX - Protocole d'Échange X
        newResult = sa(result);
        break;
      case "ra":
      case "RX": // RX - Protocole de Rotation X
        newResult = ra(result);
        break;
      case "rra":
      case "RRX": // RRX - Protocole de Rotation Inverse X
        newResult = rra(result);
        break;
      default:
        newResult = [...result];
    }

    result = newResult;
    console.log(`Après ${operation} (étape ${i + 1}/${sequence.length}):`, JSON.stringify(result));
  }

  console.log("État final:", JSON.stringify(result));
  return result;
}

// Gérer la validation
function validate() {
  const result = executeSequence(pile, sequence);
  if (isSorted(result)) {
    messageElement.textContent =
      "Séquence après exécution: " +
      JSON.stringify(result) +
      "\n ✅ Décryptage Réussi ! Bien joué jeune Padawan !\n Tu as su déjouer les mystères informatiques pour obtenir l'indice sur l'emplacement de ton précieux sabre laser :\n\n LA TETE DANS LES ETOILES\n\n";
    messageElement.style.color = "green";
  } else {
    messageElement.textContent =
      "Séquence après exécution: " +
      JSON.stringify(result) +
      "\n ❌ Échec du Décryptage ! L'Empire exige la perfection.";
    messageElement.style.color = "red";
    attempts++;

    // resetGame(false);

    // if (attempts >= maxAttempts) {
    //   resetGame(true);
    // }
  }
}

// Réinitialiser le jeu
function resetGame(newPile = false) {
  if (newPile) {
    // Générer une nouvelle pile aléatoire

    const newIndex = (Number(localStorage.getItem("puzzlesIndex") || 0) + 1) % puzzles.length;
    localStorage.setItem("puzzlesIndex", newIndex);
    pile = puzzles[newIndex];

    attempts = 0;
    alert("Nouvelle Séquence de Cristaux Kyber Détectée");
  }

  sequence = [];
  updateDisplay();

  setTimeout(() => {
    messageElement.textContent = "";
  }, 1000);
}

// Révéler un indice
function revealHint(hintIndex) {
  // Si l'indice n'a pas encore été débloqué
  if (!unlockedHints[hintIndex]) {
    // Marquer comme débloqué
    unlockedHints[hintIndex] = true;

    // Afficher l'élément d'indice
    const hintElement = document.getElementById(`hint${hintIndex + 1}`);
    if (hintElement) {
      hintElement.style.display = "block";
    }

    // Désactiver le bouton correspondant
    const hintButton = document.getElementById(`hint${hintIndex + 1}-btn`);
    if (hintButton) {
      hintButton.disabled = true;
      hintButton.textContent = `Indice ${hintIndex + 1} Débloqué`;
    }
  }
}

// Event listeners pour les boutons
saButton.addEventListener("click", () => {
  sequence.push("SX"); // Commande SX
  updateDisplay();
});

raButton.addEventListener("click", () => {
  sequence.push("RX"); // Commande RX
  updateDisplay();
});

rraButton.addEventListener("click", () => {
  sequence.push("RRX"); // Commande RRX
  updateDisplay();
});

validateButton.addEventListener("click", validate);
resetButton.addEventListener("click", () => resetGame(false));

// Initialisation au chargement
document.addEventListener("DOMContentLoaded", () => {
  resetGame(false);
});

// Initialiser immédiatement si le DOM est déjà chargé
if (document.readyState === "interactive" || document.readyState === "complete") {
  resetGame(false);
}

// Event listeners pour les boutons d'indices
hint1Button.addEventListener("click", () => revealHint(0));
hint2Button.addEventListener("click", () => revealHint(1));
hint3Button.addEventListener("click", () => revealHint(2));
