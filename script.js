'use strict';
const popup = document.querySelector('.hidden');
const btn = document.querySelectorAll('.show-modal');
const closeBtn = document.querySelector('.close-modal');
const x = document.querySelector('body');
const overlay = document.querySelector('.overlay');

let show = false;
btn.forEach(btn =>
  btn.addEventListener('click', function () {
    popup.style.display = 'block';
    show = true;
    x.style.zIndex = '1';
    overlay.style.display = 'block';
    overlay.style.zIndex = '2';
  })
);

closeBtn.addEventListener('click', function () {
  if (show === true) {
    popup.style.display = 'none';
    overlay.style.display = 'none';
  }
});
