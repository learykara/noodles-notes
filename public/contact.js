const modal = document.getElementById('contact-modal');

document.getElementById('contact-button').addEventListener('click', () => {
  modal.showModal();
});

// Escape and the Close button are handled by <dialog>. This covers clicks outside.
modal.addEventListener('click', (event) => {
  if (!event.target.closest('.contact-content')) {
    modal.close();
  }
});
