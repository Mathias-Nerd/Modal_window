'use strict';

// elements selection
const showModal = document.querySelectorAll('.show-modal');
const modal = document.querySelector('.modal');
const closeModal = document.querySelector('.close-modal');
const overlay = document.querySelector('.overlay');

// tasks that will be performed

// function that doaplays the modal window
const displayModal = function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

//function that closes it up
const shutModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

for (let i = 0; i < showModal.length; i++) {
  showModal[i].addEventListener('click', displayModal);
}

closeModal.addEventListener('click', shutModal);

overlay.addEventListener('click', shutModal);

// the keydown
document.addEventListener('keydown', function (event) {
  if (!modal.classList.contains('hidden') && event.key === 'Escape') {
    shutModal();
  }
});
