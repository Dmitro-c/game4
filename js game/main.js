import Pokemon from './pokemon.js';
import { generateLog } from './logs.js';
import { random, addLogToDOM, disableButtons, createClickCounter } from './utils.js';

const $logs = document.querySelector('#logs');
const $clicksLeft = document.querySelector('#clicks-left');

const player1 = new Pokemon({
  name: 'Pikachu',
  hp: 100,
  type: 'electric',
  selectors: 'character',
});

const player2 = new Pokemon({
  name: 'Charmander',
  hp: 100,
  type: 'fire',
  selectors: 'enemy',
});

const playerClicks = createClickCounter(5);

const updateClicksUI = (remaining) => {
  if ($clicksLeft) {
    $clicksLeft.innerText = `Осталось кликов: ${remaining}`;
  }
};

updateClicksUI(playerClicks.getRemaining());

const finishBattleIfNeeded = (remaining) => {
  if (player2.hp.current <= 0) {
    alert(`Бідний ${player2.name} програв бій!`);
    disableButtons();
    return true;
  }

  if (player1.hp.current <= 0) {
    alert(`Бідний ${player1.name} програв бій!`);
    disableButtons();
    return true;
  }

  if (remaining === 0) {
    const msg = `У ${player1.name} закінчилися кліки! ${player1.name} програв бій.`;
    addLogToDOM($logs, msg);
    alert(msg);
    disableButtons();
    return true;
  }

  return false;
};

const makeKick = ({ enemyMin, enemyMax, charMin = 5, charMax = 20 }, remaining) => {
  player2.changeHP(random(enemyMin, enemyMax), (damage) => {
    addLogToDOM($logs, generateLog(player2, player1, damage));
  });

  if (finishBattleIfNeeded(remaining)) return;

  player1.changeHP(random(charMin, charMax), (damage) => {
    addLogToDOM($logs, generateLog(player1, player2, damage));
  });

  finishBattleIfNeeded(remaining);
};

const buttonsConfig = [
  { selector: '#btn-kick', action: (remaining) => makeKick({ enemyMin: 10, enemyMax: 25 }, remaining) },
  { selector: '#btn-special', action: (remaining) => makeKick({ enemyMin: 20, enemyMax: 40, charMin: 10, charMax: 25 }, remaining) },
];

buttonsConfig.forEach(({ selector, action }) => {
  const $btn = document.querySelector(selector);
  if (!$btn) return;

  const label = $btn.innerText.trim() || selector;

  $btn.addEventListener('click', () => {
    const { allowed, remaining } = playerClicks.useClick(label);
    if (!allowed) return;

    updateClicksUI(remaining);
    action(remaining);
  });
});