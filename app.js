// app.js
// Din uppgift: Koppla ihop robot-logiken med gränssnittet!

// === STEG 1: Hämta referenser till DOM-element ===
let isExecuting = false;

const grid = document.getElementById('grid');
const forwardBtn = document.getElementById('forward-btn');
const rightBtn = document.getElementById('right-btn');
const leftBtn = document.getElementById('left-btn');
const resetBtn = document.getElementById('reset-btn');
const stopBtn = document.getElementById('stop-btn');


const xDisplay = document.getElementById('x-display');
const yDisplay = document.getElementById('y-display');
const directionDisplay = document.getElementById('direction-display');

// TODO: Skapa en variabel för robot-elementet (du behöver skapa detta element!)
let robotElement;


// === STEG 2: Skapa rutnätets celler ===

  // TODO: Skapa 100 celler (10x10) och lägg till dem i grid-elementet
  // Tips: Använd en loop och createElement()
  
 function createGrid() {
  for (let i = 0; i < 100; i++) {
    const cell = document.createElement('div');
    cell.className = 'grid-cell'; // färg och gräns sätts via CSS ovan
    grid.appendChild(cell);
  }
}


// === STEG 3: Skapa robot-elementet ===

function createRobot() {
  // TODO: Skapa ett div-element för roboten
  // Tips: Det ska vara positionerat absolut eller använda CSS Grid
  
  robotElement = document.createElement('div');
  robotElement.className = 'robot';
  robotElement.textContent = '🏎️';
  // Eller använd CSS Grid positioning
  
  // TODO: Lägg till robotElement i DOM:en
  grid.appendChild(robotElement); // eller motsvarande
}


// === STEG 4: Huvudfunktionen - updateUI() ===

/**
 * Denna funktion läser av robot.x, robot.y och robot.direction
 * och uppdaterar gränssnittet så det matchar
 */
function updateUI() {
  console.log('🔄 Uppdaterar UI...', robot.getPosition());
  
  // TODO: Uppdatera robotens position i rutnätet
  // Tips för CSS Grid:
   robotElement.style.gridColumnStart = robot.x + 1;
   robotElement.style.gridRowStart = (9- robot.y) + 1;
  
  // TODO: Uppdatera robotens rotation baserat på direction
  // Tips: Använd ett objekt som "lookup table"
  const rotations = {
    'NORTH': 0,
    'EAST': 90,
    'SOUTH': 180,
    'WEST': 270
  };
  
  const rotation = rotations[robot.direction];
   robotElement.style.transform = `rotate(${rotation}deg)`;
  
   //TODO: Uppdatera status-displayen
   xDisplay.textContent = robot.x;
   yDisplay.textContent = robot.y;
   directionDisplay.textContent = robot.direction;
}





// === STEG 5: Koppla knappar till robot-metoder ===

// TODO: Lägg till event listeners på knapparna
// Varje knapp ska:
// 1. Anropa motsvarande robot-metod
// 2. Anropa updateUI() för att visa förändringen

//Exempel:
forwardBtn.addEventListener('click', () => {
  robot.moveForward();
  updateUI();
 });

leftBtn.addEventListener('click', () => {
  robot.turnLeft();
  updateUI();
 });

 rightBtn.addEventListener('click', () => {
  robot.turnRight();
  updateUI();
 });


// TODO: Lägg till för rightBtn och leftBtn också

// TODO: Reset-knappen ska återställa roboten och uppdatera UI
 resetBtn.addEventListener('click', () => {
  robot.reset();
   updateUI();
 });

stopBtn.addEventListener('click', () => {
  isExecuting = false;
  console.warn('Uppdrag stoppat!');
});

// === STEG 6: Initialisering ===

// Denna funktion körs när sidan laddas
function init() {
  console.log('🚀 Initialiserar Grid-Bot Navigator...');
  
  createGrid();
  createRobot();
  updateUI(); // Se till att UI matchar initial state
  
  console.log('✅ Redo att navigera!');
}

// Kör init när DOM:en är laddad
init();


async function fetchMission(missionNumber) { 
  try {
    // TODO: Använd fetch för att hämta missions/mission-X.json
    const response = await fetch(`missions/mission-${missionNumber}.json`);
    // TODO: Konvertera responsen till JSON
    const mission = await response.json();
    // TODO: Returnera kommandolistan
    return mission;
  } catch (error) {
    console.error('Kunde inte hämta uppdrag:', error);
  }
}

async function executeCommands(commands) {

    isExecuting = true;

    for (const command of commands) {
    if (!isExecuting) break;


    // TODO: Översätt kommandot till en robot-metod
    executeCommand(command);
    // TODO: Kör metoden (ovan gör det)
    // TODO: Uppdatera UI
    updateUI();
    // TODO: Vänta en stund innan nästa kommando
    await sleep(500);
  }

  isExecuting = false;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


function executeCommand(command) {
  switch(command) {
    case 'FORWARD':
      robot.moveForward();
      break;
    case 'RIGHT':
      robot.turnRight();
      break;
    case 'LEFT':
      robot.turnLeft();
      break;
    // TODO: Lägg till fler kommandon om du vill
    default:
      console.warn('Okänt kommando:', command);
  }
}


const fetchBtn = document.getElementById('fetch-mission-btn');
const missionInfo = document.getElementById('mission-info');

// Kör när man klickar på knappen
fetchBtn.addEventListener('click', async () => {
 const missionNumber  = Math.floor(Math.random() * 4) + 1; 
 const mission = await fetchMission(missionNumber);
  
  // Visa uppdragets information
  missionInfo.innerHTML = `
    <h3>${mission.name}</h3>
    <p>${mission.description}</p>
    <p>Kommandon: ${mission.commands.join(' → ')}</p>
  `;

  // Kör kommandona
  await executeCommands(mission.commands);
});
