const STORAGE_KEY = 'banko90-game-v1';
const called = [];
let boards = [];

const $ = (id) => document.getElementById(id);
const elements = {
  count: $('draw-count'),
  current: $('current-number'),
  drawMessage: $('draw-message'),
  drawButton: $('draw-button'),
  undoButton: $('undo-button'),
  resetButton: $('reset-button'),
  fullscreenButton: $('fullscreen-button'),
  fullscreenView: $('fullscreen-view'),
  fullscreenNumber: $('fullscreen-number'),
  fullscreenCount: $('fullscreen-count'),
  fullscreenDrawButton: $('fullscreen-draw'),
  fullscreenUndoButton: $('fullscreen-undo'),
  fullscreenCloseButton: $('fullscreen-close'),
  numberBoard: $('number-board'),
  manualInput: $('manual-number'),
  manualButton: $('manual-button'),
  manualError: $('manual-error'),
  checkForm: $('check-form'),
  cardInput: $('card-id'),
  result: $('check-result')
};

function saveGame() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ called }));
}

function loadGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (Array.isArray(saved.called)) {
      for (const number of saved.called) {
        if (Number.isInteger(number) && number >= 1 && number <= 90 && !called.includes(number)) called.push(number);
      }
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function renderDrawState() {
  elements.count.textContent = called.length;
  elements.current.textContent = called.length ? called[called.length - 1] : '—';
  elements.drawMessage.textContent = called.length ? `Træk ${called.length} af 90` : 'Tryk for at trække første tal';
  elements.undoButton.disabled = called.length === 0;
  elements.resetButton.disabled = called.length === 0;
  elements.drawButton.disabled = called.length === 90;
  elements.drawButton.textContent = called.length === 90 ? 'Alle tal er trukket' : 'Træk næste tal';
  elements.fullscreenNumber.textContent = called.length ? called[called.length - 1] : '—';
  elements.fullscreenCount.textContent = called.length ? `${called.length} af 90 trukket` : 'Klar til første tal';
  elements.fullscreenDrawButton.disabled = called.length === 90;
  elements.fullscreenDrawButton.textContent = called.length === 90 ? 'Alle tal er trukket' : called.length ? 'Træk næste tal' : 'Træk første tal';
  elements.fullscreenUndoButton.disabled = called.length === 0;

  const calledSet = new Set(called);
  elements.numberBoard.replaceChildren();
  for (let number = 1; number <= 90; number += 1) {
    const cell = document.createElement('div');
    cell.className = `number-cell${calledSet.has(number) ? ' called' : ''}`;
    cell.textContent = number;
    cell.setAttribute('aria-label', `${number}${calledSet.has(number) ? ', trukket' : ''}`);
    elements.numberBoard.append(cell);
  }
}

function addNumber(number) {
  if (!Number.isInteger(number) || number < 1 || number > 90) return 'Tallet skal være mellem 1 og 90.';
  if (called.includes(number)) return `Tallet ${number} er allerede trukket.`;
  called.push(number);
  saveGame();
  renderDrawState();
  if (elements.cardInput.value) checkCard(Number(elements.cardInput.value));
  return '';
}

function drawNextNumber() {
  const remaining = Array.from({ length: 90 }, (_, index) => index + 1).filter((number) => !called.includes(number));
  if (!remaining.length) return;
  addNumber(remaining[Math.floor(Math.random() * remaining.length)]);
}

function undoLastNumber() {
  if (!called.length) return;
  called.pop();
  saveGame();
  renderDrawState();
  if (elements.cardInput.value) checkCard(Number(elements.cardInput.value));
}

async function openPresentation() {
  elements.fullscreenView.hidden = false;
  document.body.classList.add('presentation-active');
  try {
    if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
  } catch {
    // The full-window presentation view remains available if browser fullscreen is unavailable.
  }
}

async function closePresentation() {
  elements.fullscreenView.hidden = true;
  document.body.classList.remove('presentation-active');
  try {
    if (document.fullscreenElement && document.exitFullscreen) await document.exitFullscreen();
  } catch {
    // Ignore browser restrictions when leaving fullscreen; the presentation view is already closed.
  }
}

function checkCard(id) {
  const board = boards.find((item) => item.id === id);
  if (!board) {
    elements.result.className = 'check-result empty-state';
    elements.result.innerHTML = '<div class="empty-icon" aria-hidden="true">?</div><p>Jeg kan ikke finde det ID. Vælg et tal fra 1 til 24.</p>';
    return;
  }

  const calledSet = new Set(called);
  const completeRows = board.rows.filter((row) => row.every((number) => calledSet.has(number))).length;
  const statusClass = completeRows === 3 ? 'win' : completeRows > 0 ? 'success' : '';
  const statusText = completeRows === 3 ? 'Fuld plade — alle tre rækker er komplette.'
    : completeRows === 2 ? 'To rækker er komplette.'
      : completeRows === 1 ? 'Én række er komplet.'
        : 'Ingen komplette rækker endnu.';

  elements.result.className = 'check-result';
  elements.result.replaceChildren();
  const header = document.createElement('div');
  header.className = 'result-header';
  const title = document.createElement('h3');
  title.textContent = `Plade ${board.id}`;
  const drawn = document.createElement('span');
  drawn.textContent = `${called.length} tal trukket`;
  header.append(title, drawn);
  elements.result.append(header);

  const status = document.createElement('div');
  status.className = `claim-status${statusClass ? ` ${statusClass}` : ''}`;
  status.textContent = statusText;
  elements.result.append(status);

  board.rows.forEach((row, index) => {
    const complete = row.every((number) => calledSet.has(number));
    const rowBox = document.createElement('div');
    rowBox.className = `row-result${complete ? ' complete' : ''}`;
    const rowTop = document.createElement('div');
    rowTop.className = 'row-top';
    const rowLabel = document.createElement('span');
    rowLabel.textContent = `Række ${index + 1}`;
    const rowState = document.createElement('span');
    rowState.className = 'row-state';
    rowState.textContent = complete ? 'Fuld' : `${row.filter((number) => calledSet.has(number)).length}/5 trukket`;
    rowTop.append(rowLabel, rowState);
    const numberList = document.createElement('div');
    numberList.className = 'row-numbers';
    row.forEach((number) => {
      const chip = document.createElement('span');
      chip.className = `ticket-number${calledSet.has(number) ? ' called' : ''}`;
      chip.textContent = number;
      numberList.append(chip);
    });
    rowBox.append(rowTop, numberList);
    elements.result.append(rowBox);
  });
}

async function start() {
  try {
    const response = await fetch('./bankoplader.json');
    if (!response.ok) throw new Error('Kunne ikke hente pladedata.');
    boards = await response.json();
  } catch (error) {
    elements.result.className = 'check-result empty-state';
    elements.result.innerHTML = '<div class="empty-icon" aria-hidden="true">!</div><p>Pladedata kunne ikke indlæses. Åbn appen via Start-Banko90.ps1.</p>';
    elements.drawButton.disabled = true;
    return;
  }

  loadGame();
  renderDrawState();
  elements.drawButton.addEventListener('click', drawNextNumber);
  elements.fullscreenDrawButton.addEventListener('click', drawNextNumber);
  elements.undoButton.addEventListener('click', undoLastNumber);
  elements.fullscreenUndoButton.addEventListener('click', undoLastNumber);
  elements.fullscreenButton.addEventListener('click', openPresentation);
  elements.fullscreenCloseButton.addEventListener('click', closePresentation);
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && !elements.fullscreenView.hidden) {
      elements.fullscreenView.hidden = true;
      document.body.classList.remove('presentation-active');
    }
  });
  elements.resetButton.addEventListener('click', () => {
    if (!window.confirm('Vil du nulstille spillet og fjerne alle trukne tal?')) return;
    called.length = 0;
    saveGame();
    renderDrawState();
    if (elements.cardInput.value) checkCard(Number(elements.cardInput.value));
  });
  const registerManualNumber = () => {
    const message = addNumber(Number(elements.manualInput.value));
    elements.manualError.textContent = message;
    if (!message) {
      elements.manualInput.value = '';
      if (elements.cardInput.value) checkCard(Number(elements.cardInput.value));
    }
  };
  elements.manualButton.addEventListener('click', registerManualNumber);
  elements.manualInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') { event.preventDefault(); registerManualNumber(); }
  });
  elements.checkForm.addEventListener('submit', (event) => {
    event.preventDefault();
    checkCard(Number(elements.cardInput.value));
  });
}

start();
