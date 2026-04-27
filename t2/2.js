'use strict';

const add = document.getElementById('target');
const list = ['First Item', 'Second Item', 'Third Item'];

list.forEach((text) => {
  const li = document.createElement('li');
  li.textContent = text;
  add.appendChild(li);
});
add.classList.add('my-item');