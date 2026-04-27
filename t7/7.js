'use strict';

const hov = document.getElementById('trigger');
const image = document.getElementById('target');
image.addEventListener('mouseover', function(){
  image.src = "img/picB.jpg";
});
image.addEventListener('mouseout', function(){
  image.src = 'img/picA.jpg';
});