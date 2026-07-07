document.addEventListener('DOMContentLoaded', () => {
  const modalOverlay = document.getElementById('disclaimerModal');
  const openModalBtn = document.getElementById('openDisclaimer');
  const closeModalBtn = document.getElementById('closeDisclaimer');

  const openModal = () => {
    modalOverlay.classList.add('is-active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modalOverlay.classList.remove('is-active');
    document.body.style.overflow = '';
  };

  openModalBtn.addEventListener('click', openModal);
  closeModalBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (
      event.key === 'Escape' &&
      modalOverlay.classList.contains('is-active')
    ) {
      closeModal();
    }
  });
});
