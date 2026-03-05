/* =============================================
   🌟 SCRIPT - Mis Quehaceres
   Página educativa para niños de 3 años
   ============================================= */

// =============================================
// ESTADO GLOBAL
// =============================================
const state = {
  stars: 0,
  completedChores: [],
  soundEnabled: true,
  currentChore: null,
  stepsCompleted: [],
  speaking: false
};

// =============================================
// DATOS DE LOS QUEHACERES
// =============================================
const choresData = {
  tender: {
    name: "Tender la Cama",
    emoji: "🛏️",
    color: "#FF6B9D",
    starsReward: 3,
    badge: "🛏️",
    badgeTitle: "¡Campeón de la cama!",
    intro: "¡Vamos a tender la cama! Cuando tendemos la cama, nuestro cuarto se ve muy bonito y ordenado. ¡Tú puedes hacerlo!",
    importance: "Tender la cama nos ayuda a tener un cuarto limpio y ordenado. ¡Te hace sentir súper bien cuando llegas a descansar!",
    steps: [
      {
        emoji: "🧍",
        text: "Párate junto a tu cama",
        detail: "¡Aquí empieza la aventura!",
        voice: "Primero, párate bien juntito a tu cama. ¡Como un superhéroe!"
      },
      {
        emoji: "🛌",
        text: "Estira la sábana",
        detail: "Jálala despacito",
        voice: "Ahora, con tus dos manitas, estira la sábana para que no tenga arrugas. ¡Jálala despacito!"
      },
      {
        emoji: "🧸",
        text: "Pon tu almohada",
        detail: "En la cabecera",
        voice: "Toma tu almohada y ponla en la parte de arriba de la cama. ¡Así está perfecta!"
      },
      {
        emoji: "🌸",
        text: "Acomoda el cobertor",
        detail: "Que quede bien estirado",
        voice: "Ahora estira el cobertor o cobija por encima. ¡Que quede bien estiradito!"
      },
      {
        emoji: "😊",
        text: "¡Admira tu trabajo!",
        detail: "¡Lo lograste!",
        voice: "¡Mira qué cama tan hermosa hiciste! Eres increíble. ¡Aplaude para ti!"
      }
    ],
    miniGame: {
      type: "sort",
      title: "🎮 ¡Ordena lo que va en la cama!",
      instruction: "Toca las cosas que SÍ van en la cama",
      items: [
        { emoji: "🛌", name: "sábana", correct: true },
        { emoji: "🧸", name: "almohada", correct: true },
        { emoji: "🛁", name: "bañera", correct: false },
        { emoji: "🌸", name: "cobertor", correct: true },
        { emoji: "🚗", name: "carro", correct: false }
      ]
    }
  },

  recoger: {
    name: "Recoger Juguetes",
    emoji: "🧸",
    color: "#FFB347",
    starsReward: 2,
    badge: "🧸",
    badgeTitle: "¡Guardián de Juguetes!",
    intro: "¡Hora de recoger los juguetes! Cuando recogemos los juguetes, podemos encontrarlos fácil la próxima vez. ¡Y no nos tropezamos!",
    importance: "Recoger los juguetes ayuda a mantener el piso libre. ¡Así nadie se lastima y los juguetes duran más tiempo!",
    steps: [
      {
        emoji: "👀",
        text: "Mira todos los juguetes",
        detail: "¡Encuentra dónde están!",
        voice: "Primero, mira bien dónde están todos los juguetes. ¡Como un detective!"
      },
      {
        emoji: "📦",
        text: "Busca la caja o canasta",
        detail: "¿Dónde guardan los juguetes?",
        voice: "Ahora busca la cajita o canasta donde guardas los juguetes. ¡Ahí los vamos a poner!"
      },
      {
        emoji: "🤲",
        text: "Recoge los juguetes uno a uno",
        detail: "¡Despacito!",
        voice: "Con mucho cuidado, recoge los juguetes uno por uno y ponlos en la caja. ¡Tú puedes!"
      },
      {
        emoji: "🎯",
        text: "¡Cierra la caja!",
        detail: "Así no se salen",
        voice: "¡Muy bien! Ahora cierra la cajita para que los juguetes estén seguros adentro."
      },
      {
        emoji: "🌟",
        text: "¡Piso limpio!",
        detail: "¡Eres genial!",
        voice: "¡Mira el piso qué limpio quedó! ¡Eres un campeón recogiendo juguetes!"
      }
    ],
    miniGame: {
      type: "tap",
      title: "🎮 ¡Recoge todos los juguetes!",
      instruction: "Toca todos los juguetes para guardarlos",
      items: [
        { emoji: "🧸", name: "oso" },
        { emoji: "🎪", name: "pelota" },
        { emoji: "🚂", name: "tren" },
        { emoji: "🎭", name: "muñeca" },
        { emoji: "🎮", name: "control" }
      ]
    }
  },

  regar: {
    name: "Regar las Plantas",
    emoji: "🌱",
    color: "#7FD8BE",
    starsReward: 2,
    badge: "🌿",
    badgeTitle: "¡Amigo de las plantas!",
    intro: "¡Las plantas tienen sed! Vamos a darles agüita para que crezcan grandes y bonitas. ¡Las plantas son seres vivos como tú!",
    importance: "Las plantas necesitan agua para vivir. Cuando las regamos, nos dan aire limpio y hacen nuestra casa más bonita.",
    steps: [
      {
        emoji: "🪣",
        text: "Toma la regadera",
        detail: "Con cuidado",
        voice: "Toma la regadera con mucho cuidado. ¡Es tu varita mágica para las plantas!"
      },
      {
        emoji: "💧",
        text: "Llénala con agua",
        detail: "No mucha, poquita",
        voice: "Ponle poquita agua. ¡Las plantas quieren agua, pero no demasiada!"
      },
      {
        emoji: "🌿",
        text: "Ve con tu planta",
        detail: "Despacito, sin correr",
        voice: "Ahora camina despacito hasta donde está tu planta. ¡Sin correr para no derramar el agua!"
      },
      {
        emoji: "💦",
        text: "Riega la tierra",
        detail: "No las hojitas",
        voice: "Con cuidado, riega la tierra alrededor de la planta. ¡La tierra es la que bebe el agua!"
      },
      {
        emoji: "🌸",
        text: "¡Tu planta dice gracias!",
        detail: "¡Eres su amigo!",
        voice: "¡Tu planta está muy feliz! Gracias a ti va a crecer grande y hermosa. ¡Eres su mejor amigo!"
      }
    ],
    miniGame: {
      type: "tap",
      title: "🎮 ¡Dale agua a todas las plantas!",
      instruction: "Toca cada planta para regarla",
      items: [
        { emoji: "🌵", name: "cactus" },
        { emoji: "🌷", name: "tulipán" },
        { emoji: "🌻", name: "girasol" },
        { emoji: "🍀", name: "trébol" },
        { emoji: "🌹", name: "rosa" }
      ]
    }
  },

  poner: {
    name: "Poner la Mesa",
    emoji: "🍽️",
    color: "#A78BFA",
    starsReward: 3,
    badge: "🍽️",
    badgeTitle: "¡Chef de la familia!",
    intro: "¡Vamos a preparar la mesa para comer! Cuando ponemos la mesa, ayudamos a toda la familia y la comida es más especial.",
    importance: "Poner la mesa ayuda a que toda la familia esté lista para comer junta. ¡Comer en familia es muy importante y especial!",
    steps: [
      {
        emoji: "🧹",
        text: "Limpia la mesa primero",
        detail: "Con un trapito",
        voice: "Primero limpiamos la mesa con un trapito húmedo. ¡Así la dejamos limpia para comer!"
      },
      {
        emoji: "🍽️",
        text: "Pon los platos",
        detail: "Uno para cada persona",
        voice: "Ahora pon un plato para cada persona de la familia. ¡Cuéntalos con tus dedos!"
      },
      {
        emoji: "🥄",
        text: "Pon los cubiertos",
        detail: "Cuchara y tenedor",
        voice: "A cada lado del plato pon una cuchara y un tenedor. ¡Tú decides de qué lado!"
      },
      {
        emoji: "🥤",
        text: "Pon los vasos",
        detail: "Arriba del plato",
        voice: "Pon un vaso encima de cada plato. ¡Ahí vamos a poner el jugo o el agua!"
      },
      {
        emoji: "🌟",
        text: "¡La mesa está lista!",
        detail: "¡Qué ayudante tan grande!",
        voice: "¡WOW! Mira qué mesa tan bonita pusiste. ¡Toda la familia va a estar orgullosa de ti!"
      }
    ],
    miniGame: {
      type: "sort",
      title: "🎮 ¿Qué va en la mesa?",
      instruction: "Toca lo que SÍ se pone en la mesa para comer",
      items: [
        { emoji: "🍽️", name: "plato", correct: true },
        { emoji: "🥄", name: "cuchara", correct: true },
        { emoji: "🚌", name: "bus", correct: false },
        { emoji: "🥤", name: "vaso", correct: true },
        { emoji: "🎾", name: "pelota", correct: false }
      ]
    }
  },

  basura: {
    name: "Botar la Basura",
    emoji: "🗑️",
    color: "#F9A8D4",
    starsReward: 2,
    badge: "♻️",
    badgeTitle: "¡Héroe del planeta!",
    intro: "¡Vamos a botar la basura! Cuando botamos la basura en su lugar, mantenemos la casa limpia y cuidamos el planeta.",
    importance: "Botar la basura en el lugar correcto mantiene nuestra casa y el planeta limpios. ¡Eres un superhéroe del medio ambiente!",
    steps: [
      {
        emoji: "🔍",
        text: "Busca los papeles y basura",
        detail: "¿Ves algo tirado?",
        voice: "Primero busca los papeles, empaques y basura que hay en el piso o en la mesa."
      },
      {
        emoji: "🤲",
        text: "Recógela con cuidado",
        detail: "Con tus manitas",
        voice: "Recoge la basura con cuidado. ¡Recuerda lavarte las manos después!"
      },
      {
        emoji: "🗑️",
        text: "Busca el basurero",
        detail: "¿Dónde está el tarro?",
        voice: "Ahora busca el tarro de basura. ¡Ahí vive toda la basura!"
      },
      {
        emoji: "🎯",
        text: "¡Adentro del tarro!",
        detail: "¡Buen tiro!",
        voice: "¡Pon la basura dentro del tarro! ¡Como un jugador de básquet, pon un punto!"
      },
      {
        emoji: "🌍",
        text: "¡El planeta te agradece!",
        detail: "¡Eres increíble!",
        voice: "¡El planeta Tierra y tu casa están muy felices contigo! ¡Eres un héroe del medio ambiente!"
      }
    ],
    miniGame: {
      type: "tap",
      title: "🎮 ¡Recoge toda la basura!",
      instruction: "Toca la basura para botarla al tarro",
      items: [
        { emoji: "📄", name: "papel" },
        { emoji: "🧃", name: "jugo vacío" },
        { emoji: "🍬", name: "envoltorio" },
        { emoji: "📦", name: "caja" },
        { emoji: "🧻", name: "servilleta" }
      ]
    }
  },

  lavar: {
    name: "Lavar las Manos",
    emoji: "🧼",
    color: "#93C5FD",
    starsReward: 1,
    badge: "🧼",
    badgeTitle: "¡Manos Súper Limpias!",
    intro: "¡Vamos a lavarnos las manos! Lavarse las manos nos protege de los gérmenes. ¡Es el superpoder más fácil del mundo!",
    importance: "Lavarnos las manos elimina los gérmenes que nos pueden enfermar. ¡Manos limpias, niños sanos y felices!",
    steps: [
      {
        emoji: "🚿",
        text: "Abre el grifo",
        detail: "El agua tibia es mejor",
        voice: "Abre el grifo del lavamanos. ¡Recuerda que el agua no muy caliente ni muy fría!"
      },
      {
        emoji: "💧",
        text: "Moja tus manos",
        detail: "¡Las dos manos!",
        voice: "Moja bien las dos manos con el agua. ¡Que se mojen todos los deditos!"
      },
      {
        emoji: "🧼",
        text: "Pon jabón",
        detail: "Un poquito es suficiente",
        voice: "Pon un poquito de jabón en tus manos. ¡Solo un poquito es suficiente!"
      },
      {
        emoji: "🙌",
        text: "Frota por 20 segundos",
        detail: "¡Cuenta conmigo!",
        voice: "Ahora frota tus manos fuertecito por veinte segundos. ¡Canta el cumpleaños feliz para contar!"
      },
      {
        emoji: "🌊",
        text: "Enjuaga y seca",
        detail: "¡Limpias y secas!",
        voice: "Enjuaga el jabón con agua y sécate con la toalla. ¡Tus manos están súper limpias!"
      }
    ],
    miniGame: {
      type: "sequence",
      title: "🎮 ¡El orden del lavado!",
      instruction: "Toca los pasos en el orden correcto",
      items: [
        { emoji: "💧", name: "Mojar manos", order: 1 },
        { emoji: "🧼", name: "Poner jabón", order: 2 },
        { emoji: "🙌", name: "Frotar manos", order: 3 },
        { emoji: "🌊", name: "Enjuagar", order: 4 }
      ]
    }
  }
};

// =============================================
// FRASES DE IMPORTANCIA
// =============================================
const importancePhrases = [
  "Cuando ayudo en casa, me vuelvo más responsable y mi familia me quiere mucho.",
  "¡Ayudar en casa me hace sentir importante y parte del equipo familiar!",
  "Cuando hago mis quehaceres, aprendo a cuidar las cosas y a ser ordenado.",
  "¡Cada vez que ayudo en casa, gano puntos para ser un superhéroe de verdad!",
  "Mis papás se ponen muy felices cuando los ayudo. ¡Eso me hace sentir genial!"
];

// =============================================
// INICIALIZACIÓN
// =============================================
window.addEventListener('DOMContentLoaded', () => {
  if (!window.speechSynthesis) {
    console.warn('Este navegador no soporta síntesis de voz.');
  }

  setTimeout(() => {
    speak("¡Hola amiguito! ¡Bienvenido a Mis Quehaceres! ¡Aquí vas a aprender a ayudar en casa como un campeón! ¡Toca el botón de empezar!");
  }, 1000);
});

// =============================================
// NAVEGACIÓN
// =============================================
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
  window.scrollTo(0, 0);
}

function startApp() {
  showScreen('main-screen');
  updateStarCount();
  updateProgress();

  setTimeout(() => {
    speakGreeting();
  }, 500);
}

function goHome() {
  stopSpeaking();
  showScreen('welcome-screen');
  speak("¡Volviste al inicio! ¿Quieres empezar de nuevo?");
}

function backToMain() {
  stopSpeaking();
  state.currentChore = null;
  state.stepsCompleted = [];
  showScreen('main-screen');
  updateStarCount();
  updateProgress();
  speak("¡Muy bien! ¿Qué otro quehacer quieres aprender?");
}

// =============================================
// SÍNTESIS DE VOZ
// =============================================
function speak(text, onEnd) {
  if (!state.soundEnabled || !window.speechSynthesis) return;

  stopSpeaking();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  utterance.rate = 0.85;
  utterance.pitch = 1.3;
  utterance.volume = 1;

  const voices = window.speechSynthesis.getVoices();
  const spanishVoice = voices.find(v =>
    v.lang.startsWith('es') && (
      v.name.includes('Female') ||
      v.name.includes('Paulina') ||
      v.name.includes('Monica') ||
      v.name.includes('Google')
    )
  ) || voices.find(v => v.lang.startsWith('es'));

  if (spanishVoice) utterance.voice = spanishVoice;

  utterance.onstart = () => {
    state.speaking = true;
  };

  utterance.onend = () => {
    state.speaking = false;
    if (onEnd) onEnd();
  };

  utterance.onerror = () => {
    state.speaking = false;
  };

  window.speechSynthesis.speak(utterance);
}

function stopSpeaking() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
    state.speaking = false;
  }
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  const btn = document.getElementById('sound-toggle');
  btn.textContent = state.soundEnabled ? '🔊' : '🔇';

  if (state.soundEnabled) {
    speak("¡El sonido está activado!");
  } else {
    stopSpeaking();
  }
}

if (window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

// =============================================
// FRASES DEL SALUDO
// =============================================
const greetings = [
  "¡Hola amiguito! ¿Qué quehacer quieres aprender hoy?",
  "¡Bienvenido! Hoy vas a aprender a ser un súper ayudante en casa.",
  "¡Elige un quehacer y gana estrellas! ¿Cuál te gusta más?",
  "¡Cada vez que ayudas en casa, te vuelves más grande y especial!",
  "¡Tú puedes hacerlo! Elige tu quehacer favorito."
];

let greetingIndex = 0;

function speakGreeting() {
  const greetingEl = document.getElementById('greeting-text');
  const text = greetings[greetingIndex % greetings.length];
  greetingIndex++;
  greetingEl.textContent = text;
  speak(text);

  const bubble = document.querySelector('.greeting-bubble');
  bubble.classList.add('speaking');
  setTimeout(() => bubble.classList.remove('speaking'), 2000);
}

function speakImportance() {
  const idx = Math.floor(Math.random() * importancePhrases.length);
  speak(importancePhrases[idx]);

  const card = document.querySelector('.importance-card');
  card.style.transform = 'scale(1.05)';
  setTimeout(() => {
    card.style.transform = '';
  }, 300);
}

// =============================================
// ABRIR UN QUEHACER
// =============================================
function openChore(choreId) {
  const chore = choresData[choreId];
  if (!chore) return;

  state.currentChore = choreId;
  state.stepsCompleted = new Array(chore.steps.length).fill(false);

  playSound('click');

  document.getElementById('chore-big-emoji').textContent = chore.emoji;
  document.getElementById('chore-detail-title').textContent = chore.name;
  document.getElementById('chore-header-title').textContent = chore.emoji + ' ' + chore.name;
  document.getElementById('star-count2').textContent = state.stars;
  document.getElementById('step-text').textContent = chore.intro;

  renderSteps(chore);
  renderMiniGame(chore);

  document.getElementById('complete-btn').style.display = 'none';
  showScreen('chore-screen');

  setTimeout(() => {
    speak(chore.intro);
  }, 400);
}

// =============================================
// RENDERIZAR PASOS
// =============================================
function renderSteps(chore) {
  const container = document.getElementById('steps-container');
  container.innerHTML = '';

  chore.steps.forEach((step, index) => {
    const item = document.createElement('div');
    item.className = 'step-item';
    item.id = `step-${index}`;
    item.onclick = () => toggleStep(index, step.voice);

    item.innerHTML = `
      <div class="step-number">${index + 1}</div>
      <div class="step-emoji">${step.emoji}</div>
      <div class="step-text-content">
        <strong>${step.text}</strong>
        <span>${step.detail}</span>
      </div>
      <div class="step-check" id="check-${index}">✓</div>
    `;

    container.appendChild(item);
  });
}

function toggleStep(index, voiceText) {
  state.stepsCompleted[index] = !state.stepsCompleted[index];

  const item = document.getElementById(`step-${index}`);
  const check = document.getElementById(`check-${index}`);

  if (state.stepsCompleted[index]) {
    item.classList.add('done');
    check.style.background = '#6BCB77';
    check.style.color = 'white';
    speak(voiceText);
    playSound('complete');
  } else {
    item.classList.remove('done');
    check.style.background = '';
    check.style.color = '';
  }

  document.getElementById('step-text').textContent = voiceText;

  const allDone = state.stepsCompleted.every(Boolean);
  document.getElementById('complete-btn').style.display = allDone ? 'flex' : 'none';
}

function speakCurrentStep() {
  const text = document.getElementById('step-text').textContent;
  speak(text);
}

// =============================================
// MINI JUEGOS
// =============================================
function renderMiniGame(chore) {
  const container = document.getElementById('mini-game');
  container.innerHTML = '';

  const game = chore.miniGame;

  if (game.type === 'tap') {
    renderTapGame(container, game);
  } else if (game.type === 'sort') {
    renderSortGame(container, game);
  } else if (game.type === 'sequence') {
    renderSequenceGame(container, game);
  }
}

function renderTapGame(container, game) {
  let tapped = new Set();
  const total = game.items.length;

  const div = document.createElement('div');
  div.className = 'mini-game-container';
  div.innerHTML = `
    <h3>${game.title}</h3>
    <p style="color:#888;margin-bottom:12px;font-weight:600">${game.instruction}</p>
    <div class="items-row" id="tap-items" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;"></div>
    <p id="tap-counter" style="margin-top:12px;color:#888;font-weight:700">0 / ${total}</p>
  `;

  container.appendChild(div);

  const itemsRow = div.querySelector('#tap-items');
  const counter = div.querySelector('#tap-counter');

  game.items.forEach((item, i) => {
    const chip = document.createElement('div');
    chip.className = 'item-chip';
    chip.textContent = item.emoji;
    chip.title = item.name;

    chip.onclick = () => {
      if (tapped.has(i)) return;
      tapped.add(i);

      chip.classList.add('placed');
      chip.style.transform = 'scale(1.3) rotate(10deg)';
      setTimeout(() => {
        chip.style.transform = '';
      }, 300);

      counter.textContent = `${tapped.size} / ${total}`;
      speak(`¡Bien! Recogiste el ${item.name}`);
      playSound('pop');

      if (tapped.size === total) {
        counter.textContent = '¡Lo hice todo! 🎉';
        counter.style.color = '#6BCB77';
        speak('¡Fantástico! ¡Recogiste todo! ¡Eres un campeón!');
        showCompleteButton();
      }
    };

    itemsRow.appendChild(chip);
  });
}

function renderSortGame(container, game) {
  let score = 0;
  const total = game.items.filter(i => i.correct).length;

  const div = document.createElement('div');
  div.className = 'mini-game-container';
  div.innerHTML = `
    <h3>${game.title}</h3>
    <p style="color:#888;margin-bottom:12px;font-weight:600">${game.instruction}</p>
    <div id="sort-items" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;"></div>
    <p id="sort-result" style="margin-top:12px;font-weight:700;color:#888"></p>
  `;

  container.appendChild(div);

  const itemsRow = div.querySelector('#sort-items');
  const result = div.querySelector('#sort-result');

  game.items.forEach((item) => {
    const chip = document.createElement('div');
    chip.className = 'item-chip';
    chip.innerHTML = `${item.emoji}<br><span style="font-size:0.7rem">${item.name}</span>`;
    chip.style.display = 'flex';
    chip.style.flexDirection = 'column';
    chip.style.alignItems = 'center';
    chip.style.padding = '10px';
    chip.style.minWidth = '70px';

    chip.onclick = () => {
      if (item.correct) {
        score++;
        chip.style.background = 'linear-gradient(135deg, #6BCB77, #48BB78)';
        chip.style.pointerEvents = 'none';
        speak(`¡Correcto! El ${item.name} sí va aquí. ¡Muy bien!`);
        playSound('correct');
        result.textContent = `✅ ¡${score} de ${total}! ¡Sigue así!`;
        result.style.color = '#6BCB77';

        if (score === total) {
          speak('¡Perfecto! ¡Encontraste todo lo correcto! ¡Eres muy inteligente!');
          showCompleteButton();
        }
      } else {
        chip.style.background = 'linear-gradient(135deg, #FF6B6B, #FC8181)';
        chip.style.animation = 'shake 0.3s ease-in-out';
        setTimeout(() => {
          chip.style.background = '';
          chip.style.animation = '';
        }, 800);
        speak(`El ${item.name} no va aquí. ¡Inténtalo de nuevo!`);
        playSound('wrong');
      }
    };

    itemsRow.appendChild(chip);
  });
}

function renderSequenceGame(container, game) {
  const div = document.createElement('div');
  div.className = 'mini-game-container';
  div.innerHTML = `
    <h3>${game.title}</h3>
    <p style="color:#888;margin-bottom:12px;font-weight:600">${game.instruction}</p>
    <div id="sequence-items" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-bottom:10px;"></div>
    <p id="seq-result" style="font-weight:700;color:#888"></p>
  `;

  container.appendChild(div);

  const itemsRow = div.querySelector('#sequence-items');
  const result = div.querySelector('#seq-result');

  const shuffled = [...game.items].sort(() => Math.random() - 0.5);
  let nextExpected = 1;

  shuffled.forEach((item) => {
    const chip = document.createElement('div');
    chip.className = 'item-chip';
    chip.innerHTML = `${item.emoji}<br><span style="font-size:0.65rem;font-weight:700">${item.name}</span>`;
    chip.style.cssText = 'display:flex;flex-direction:column;align-items:center;padding:12px;min-width:75px;';
    chip.dataset.order = item.order;

    chip.onclick = () => {
      if (parseInt(chip.dataset.order) === nextExpected) {
        chip.style.background = 'linear-gradient(135deg, #6BCB77, #48BB78)';
        chip.style.pointerEvents = 'none';
        speak(`¡Paso ${nextExpected}! ${item.name}. ¡Excelente!`);
        playSound('correct');
        nextExpected++;
        result.textContent = `✅ Paso ${nextExpected - 1} correcto`;
        result.style.color = '#6BCB77';

        if (nextExpected > game.items.length) {
          speak('¡Increíble! ¡Sabes el orden perfecto para lavarte las manos! ¡Eres un genio!');
          showCompleteButton();
        }
      } else {
        chip.style.animation = 'shake 0.3s ease-in-out';
        setTimeout(() => {
          chip.style.animation = '';
        }, 500);
        speak('¡Ese no es el primero! ¡Piensa cuál va primero!');
        playSound('wrong');
      }
    };

    itemsRow.appendChild(chip);
  });
}

function showCompleteButton() {
  const btn = document.getElementById('complete-btn');
  btn.style.display = 'flex';
  btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// =============================================
// COMPLETAR QUEHACER
// =============================================
function completeChore() {
  const chore = choresData[state.currentChore];
  if (!chore) return;

  state.stars += chore.starsReward;

  if (!state.completedChores.includes(state.currentChore)) {
    state.completedChores.push(state.currentChore);
  }

  updateStarCount();
  updateProgress();
  showCelebration(chore);
}

function showCelebration(chore) {
  document.getElementById('celebration-msg').textContent = `¡Completaste "${chore.name}"! ¡Eres un campeón!`;

  const starsEl = document.getElementById('earned-stars');
  starsEl.textContent = '⭐'.repeat(chore.starsReward);

  createConfetti();
  showScreen('celebration-screen');

  setTimeout(() => {
    speak(`¡Fantástico! ¡Completaste ${chore.name}! ¡Ganaste ${chore.starsReward} estrellas! ¡Eres un campeón increíble! ¡Tu familia está muy orgullosa de ti!`);
  }, 300);

  addBadge(chore.badge, chore.badgeTitle);
}

function createConfetti() {
  const container = document.getElementById('confetti-container');
  container.innerHTML = '';

  const emojis = ['🎉', '⭐', '🌟', '✨', '🎊', '🏆', '🌈', '💫', '🎈'];

  for (let i = 0; i < 20; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDuration = `${2 + Math.random() * 3}s`;
    piece.style.animationDelay = `${Math.random() * 2}s`;
    piece.style.fontSize = `${1.5 + Math.random() * 2}rem`;
    container.appendChild(piece);
  }
}

// =============================================
// ACTUALIZAR UI
// =============================================
function updateStarCount() {
  document.getElementById('star-count').textContent = state.stars;

  const el2 = document.getElementById('star-count2');
  if (el2) el2.textContent = state.stars;
}

function updateProgress() {
  const total = Object.keys(choresData).length;
  const done = state.completedChores.length;
  const percent = (done / total) * 100;

  const bar = document.getElementById('progress-bar');
  if (bar) bar.style.width = `${percent}%`;
}

function addBadge(emoji, title) {
  const badgesRow = document.getElementById('badges-row');
  if (!badgesRow) return;

  const existing = badgesRow.querySelector(`[data-badge="${emoji}"]`);
  if (existing) return;

  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = emoji;
  badge.dataset.badge = emoji;
  badge.title = title;

  badgesRow.appendChild(badge);
}

// =============================================
// SONIDOS (Web Audio API)
// =============================================
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playSound(type) {
  if (!state.soundEnabled) return;

  try {
    const ctx = getAudioCtx();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    switch (type) {
      case 'click':
        oscillator.frequency.setValueAtTime(440, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.2);
        break;

      case 'complete':
        oscillator.frequency.setValueAtTime(523, ctx.currentTime);
        oscillator.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(784, ctx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.4);
        break;

      case 'correct':
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(880, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.3);
        break;

      case 'wrong':
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(200, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.3);
        break;

      case 'pop':
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(600, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.15);
        break;
    }
  } catch (e) {
    // El contexto de audio puede no estar disponible
  }
}

// =============================================
// ACCESIBILIDAD Y EXTRAS
// =============================================
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25%       { transform: translateX(-8px) rotate(-5deg); }
    75%       { transform: translateX(8px) rotate(5deg); }
  }
`;
document.head.appendChild(shakeStyle);

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.querySelectorAll('.chore-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        const chore = card.querySelector('.chore-name');
        if (chore) {
          speak(chore.textContent);
        }
      });
    });
  }, 2000);
});

document.addEventListener('contextmenu', (e) => e.preventDefault());

console.log('🌟 ¡Mis Quehaceres - Listo para aprender!');