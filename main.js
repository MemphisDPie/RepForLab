import { getRandomColor, getColorByName } from './colors.js';
import { getElementById, setElementBackgroundColor } from './dom.js';

const block = getElementById('colorBlock');
const greenBtn = getElementById('greenBtn');
const redBtn = getElementById('redBtn');
const randomBtn = getElementById('randomBtn');
const blueBtn = getElementById('blueBtn');

function changeColor(color) {
  setElementBackgroundColor(block, color);
}

greenBtn.addEventListener('click', () => changeColor(getColorByName('green')));
redBtn.addEventListener('click', () => changeColor(getColorByName('red')));
blueBtn.addEventListener('click', () => changeColor(getColorByName('blue')));
randomBtn.addEventListener('click', () => changeColor(getRandomColor()));
