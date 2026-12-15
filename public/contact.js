const modal = document.getElementById('contact-modal');

document.getElementById('contact-button').addEventListener('click', () => {
  modal.hidden = false;
});

modal.addEventListener('click', (event) => {
  if (!event.target.closest('.contact-modal-content')) {
    modal.hidden = true;
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    modal.hidden = true;
  }
});
