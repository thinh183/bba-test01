let playerName = 'Mario';
let currentLives = 3;
const level1 = 25;
const lever2 = 30;
const lever3 = 45;
let avr_coin = (level1 + lever2 + lever3) / 3;
console.log(avr_coin);
let balance_coin = (level1 + lever2 + lever3) % 3;
console.log(balance_coin);
let powerUp = 'Mushroom';
let effect = '';
if (powerUp === 'Mushroom') {
    effect = 'Mario becomes Super!';
} else if (powerUp === 'flower') {
    effect = "Mario can shoot fireballs!";
} else if (powerUp === 'star') {
    effect = "Mario is invincible!";
} else if (powerUp = 'None') {
    effect = "Mario is normal"
} else {
    effect = "Unknown power-up"
}

console.log(effect);






