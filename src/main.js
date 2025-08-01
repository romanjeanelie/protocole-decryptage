// État du jeu
let pile = [3, 2, 5, 1, 4]; // Séquence de cristaux Kyber initiale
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
const maxAttempts = 5;

const puzzles = [
  [3, 2, 5, 1, 4],
  [4, 1, 3, 2],
  [5, 3, 1, 4, 2],
  [2, 4, 5, 1, 3],
  [6, 2, 4, 1, 5, 3],
  [5, 1, 4, 3, 2],
  [4, 3, 2, 6, 1, 5],
  [3, 5, 2, 4, 1],
  [5, 2, 4, 1, 3],
  [6, 3, 2, 5, 1, 4],
  [4, 5, 1, 6, 3, 2],
  [3, 1, 5, 4, 2],
  [2, 5, 4, 1, 3],
  [4, 2, 6, 1, 3, 5],
  [3, 6, 2, 5, 1, 4],
];

// Local storage
const puzzlesIndex = Number(localStorage.getItem("puzzlesIndex") || 0) % puzzles.length;
pile = puzzles[puzzlesIndex];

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
      case "sa": // SX - Protocole d'Échange X
        newResult = sa(result);
        break;
      case "ra": // RX - Protocole de Rotation X
        newResult = ra(result);
        break;
      case "rra": // RRX - Protocole de Rotation Inverse X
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
    messageElement.textContent = "✅ Décryptage Réussi ! L'Empire est satisfait.";
    messageElement.style.color = "green";
  } else {
    messageElement.textContent = "❌ Échec du Décryptage ! L'Empire exige la perfection.";
    messageElement.style.color = "red";
    attempts++;

    // resetGame(false);

    if (attempts >= maxAttempts) {
      resetGame(true);
    }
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
  sequence.push("sa"); // Commande SX
  updateDisplay();
});

raButton.addEventListener("click", () => {
  sequence.push("ra"); // Commande RX
  updateDisplay();
});

rraButton.addEventListener("click", () => {
  sequence.push("rra"); // Commande RRX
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
