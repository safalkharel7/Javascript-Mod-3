'use strict';
const names = ['John', 'Paul', 'Jones'];
const add = document.getElementById('target');

let list = '';

for (let i=0; i<names.length; i++){
  list += '<li>' + names[i] + '</li>';
}
add.innerHTML = list;