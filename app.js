// Game State
let state = {
    players: [],
    numPlayers: 4,
    diceConfigs: {}, // { diceNum: [ { playerIndex: 0, resource: 'wood', amount: 1 } ] }
    blockedDice: {}, // { diceNum: true }
    activeDiceConfig: null
};

const RESOURCES = {
    WOOD: { id: 'wood', icon: '🪵', label: 'Wood' },
    BRICK: { id: 'brick', icon: '🧱', label: 'Brick' },
    WHEAT: { id: 'wheat', icon: '🌾', label: 'Wheat' },
    ORE: { id: 'ore', icon: '🪨', label: 'Ore' },
    SHEEP: { id: 'sheep', icon: '🐑', label: 'Sheep' }
};

const PLAYER_COLORS = [
    '#e53935', // Red
    '#1e88e5', // Blue
    '#fb8c00', // Orange
    '#f5f5f5', // White
    '#6d4c41', // Brown
    '#43a047'  // Green
];

const PURCHASES = [
    { name: 'Road', icon: '🛤️', cost: { wood: 1, brick: 1 } },
    { name: 'Settlement', icon: '🏠', cost: { wood: 1, brick: 1, wheat: 1, sheep: 1 } },
    { name: 'City', icon: '🏰', cost: { wheat: 2, ore: 3 } },
    { name: 'Dev Card', icon: '📜', cost: { wheat: 1, ore: 1, sheep: 1 } }
];

// Initialize
function init() {
    // Setup dice configs
    for (let i = 2; i <= 12; i++) {
        if (i === 7) continue;
        state.diceConfigs[i] = [];
        state.blockedDice[i] = false;
    }

    renderPlayerInputs();
    attachGlobalEvents();
}

function attachGlobalEvents() {
    // Player Count Buttons
    document.querySelectorAll('.count-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.count-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.numPlayers = parseInt(btn.dataset.count);
            renderPlayerInputs();
        });
    });

    // Start Game
    document.getElementById('start-game-btn').addEventListener('click', startGame);

    // Reset Game
    document.getElementById('reset-btn').addEventListener('click', () => {
        if (confirm('Start a new game? You will return to the setup screen.')) {
            resetGameState();
            document.getElementById('game-screen').classList.remove('active');
            document.getElementById('setup-screen').classList.add('active');
        }
    });

    function resetGameState() {
        // Reset player resources
        state.players.forEach(player => {
            Object.keys(player.resources).forEach(res => {
                player.resources[res] = 0;
            });
        });

        // Reset dice configs and blocks
        for (let i = 2; i <= 12; i++) {
            if (i === 7) continue;
            state.diceConfigs[i] = [];
            state.blockedDice[i] = false;
        }

        state.activeDiceConfig = null;
        updateDiceButtons();
        renderPlayers(); // Critical: re-render UI to show 0s
    }

    // Modal Events
    document.getElementById('config-btn').addEventListener('click', () => {
        openConfigModal();
    });
    document.getElementById('close-config').addEventListener('click', () => {
        document.getElementById('config-modal').classList.remove('active');
    });

    // Dice Panel Roll
    document.querySelectorAll('.dice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const num = parseInt(btn.dataset.dice);
            rollDice(num);
        });
    });
}

function renderPlayerInputs() {
    const container = document.getElementById('player-inputs');
    container.innerHTML = '';

    for (let i = 0; i < state.numPlayers; i++) {
        const row = document.createElement('div');
        row.className = 'player-input-row';
        row.innerHTML = `
            <div class="color-dot" style="background-color: ${PLAYER_COLORS[i]}"></div>
            <input type="text" placeholder="Opponent ${i + 1}" value="Player ${i + 1}" data-index="${i}">
        `;
        container.appendChild(row);
    }
}

function startGame() {
    const inputs = document.querySelectorAll('#player-inputs input');
    state.players = Array.from(inputs).map((input, i) => ({
        name: input.value || `Player ${i + 1}`,
        color: PLAYER_COLORS[i],
        resources: {
            wood: 0, brick: 0, wheat: 0, ore: 0, sheep: 0
        }
    }));

    document.getElementById('setup-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');
    renderPlayers();
    updateDiceButtons();
}

function renderPlayers() {
    const container = document.getElementById('players-container');
    container.innerHTML = '';

    state.players.forEach((player, pIdx) => {
        const card = document.createElement('div');
        card.className = 'player-card';
        card.style.borderColor = player.color;

        let resHtml = '';
        Object.entries(RESOURCES).forEach(([key, res]) => {
            const currentCount = player.resources[res.id];
            resHtml += `
                <div class="resource-item">
                    <span class="res-label res-${res.id}">${res.icon} ${res.label}</span>
                    <div class="count-controls">
                        <button class="small-btn" onclick="updateRes(${pIdx}, '${res.id}', -1)">-</button>
                        <span class="res-count">${currentCount}</span>
                        <button class="small-btn" onclick="updateRes(${pIdx}, '${res.id}', 1)">+</button>
                    </div>
                </div>
            `;
        });

        let buyHtml = '';
        PURCHASES.forEach(item => {
            buyHtml += `<button class="buy-btn" onclick="buyItem(${pIdx}, '${item.name}')">${item.icon} ${item.name}</button>`;
        });

        card.innerHTML = `
            <div class="player-card-header">
                <div class="player-info">
                    <div class="color-dot" style="background-color: ${player.color}"></div>
                    <span class="player-name">${player.name}</span>
                </div>
            </div>
            <div class="resources-grid">${resHtml}</div>
            <div class="quick-buy-section">${buyHtml}</div>
        `;
        container.appendChild(card);
    });
}

// Actions
window.updateRes = (pIdx, resId, delta) => {
    state.players[pIdx].resources[resId] = Math.max(0, state.players[pIdx].resources[resId] + delta);
    renderPlayers();
};

window.buyItem = (pIdx, itemName) => {
    const item = PURCHASES.find(p => p.name === itemName);
    if (!item) return;

    // Deduct resources
    Object.entries(item.cost).forEach(([resId, amount]) => {
        state.players[pIdx].resources[resId] = Math.max(0, state.players[pIdx].resources[resId] - amount);
    });

    renderPlayers();
};

function rollDice(num) {
    if (num === 7) {
        alert('7 Rolled! Opponents with 8+ resources discard half.');
        return;
    }

    if (state.blockedDice[num]) {
        alert(`Number ${num} is currently blocked by the Robber!`);
        return;
    }

    const rewards = state.diceConfigs[num];
    if (!rewards || rewards.length === 0) {
        alert(`No resources configured for ${num}. Use "Dice Config" to set rewards.`);
        return;
    }

    rewards.forEach(reward => {
        state.players[reward.playerIndex].resources[reward.resource] += reward.amount;
    });

    renderPlayers();
}

// Dice Config Logic
function openConfigModal() {
    const modal = document.getElementById('config-modal');
    modal.classList.add('active');

    // Select first dice by default if none selected
    if (!state.activeDiceConfig) {
        selectDiceForConfig(2);
    } else {
        renderDiceConfig();
    }

    // Attach dice selection events
    document.querySelectorAll('.dice-select-btn').forEach(btn => {
        btn.onclick = () => selectDiceForConfig(parseInt(btn.dataset.dice));
    });
}

function selectDiceForConfig(num) {
    state.activeDiceConfig = num;
    document.querySelectorAll('.dice-select-btn').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.dice) === num);
        btn.classList.toggle('blocked', state.blockedDice[parseInt(btn.dataset.dice)]);
    });
    renderDiceConfig();
}

function renderDiceConfig() {
    const num = state.activeDiceConfig;
    const container = document.getElementById('selected-dice-config');
    const rewards = state.diceConfigs[num];

    let html = `<h3>Configuring Number ${num}</h3>`;

    state.players.forEach((player, pIdx) => {
        html += `
            <div class="config-row">
                <div class="player-info">
                    <div class="color-dot" style="background-color: ${player.color}"></div>
                    <span>${player.name}</span>
                </div>
                <div class="reward-controls">
                    ${Object.entries(RESOURCES).map(([key, res]) => {
            const existing = rewards.find(r => r.playerIndex === pIdx && r.resource === res.id);
            const val = existing ? existing.amount : 0;
            return `
                            <div class="reward-item">
                                <span>${res.icon}</span>
                                <input type="number" class="reward-input" 
                                    value="${val}" min="0" 
                                    onchange="updateDiceReward(${num}, ${pIdx}, '${res.id}', this.value)">
                            </div>
                        `;
        }).join('')}
                </div>
            </div>
        `;
    });

    html += `
        <div class="robber-toggle">
            <span>🚫 Blocked by Robber</span>
            <input type="checkbox" ${state.blockedDice[num] ? 'checked' : ''} 
                onchange="toggleRobber(${num}, this.checked)">
        </div>
    `;

    container.innerHTML = html;
}

window.updateDiceReward = (diceNum, pIdx, resId, amountStr) => {
    const amount = parseInt(amountStr) || 0;
    const rewards = state.diceConfigs[diceNum];

    // Remove existing if any
    const existingIdx = rewards.findIndex(r => r.playerIndex === pIdx && r.resource === resId);
    if (existingIdx > -1) rewards.splice(existingIdx, 1);

    // Add new if > 0
    if (amount > 0) {
        rewards.push({ playerIndex: pIdx, resource: resId, amount: amount });
    }
};

window.toggleRobber = (diceNum, isBlocked) => {
    state.blockedDice[diceNum] = isBlocked;
    updateDiceButtons();
    selectDiceForConfig(diceNum); // Refresh UI
};

function updateDiceButtons() {
    document.querySelectorAll('.dice-btn').forEach(btn => {
        const num = parseInt(btn.dataset.dice);
        btn.classList.toggle('blocked', state.blockedDice[num]);
    });
}

// Start
init();
