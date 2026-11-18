const galleryGrid = document.getElementById('galleryGrid');
const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
const modalImage = document.getElementById('modalImage');

// Open modal with larger image when a thumbnail is clicked
galleryGrid.addEventListener('click', (event) => {
  if (event.target.tagName === 'IMG') {
    const largeImageUrl = event.target.dataset.large || event.target.src;
    modalImage.src = largeImageUrl;
    modalOverlay.classList.add('open');
  }
});

modalContent.addEventListener('click', (event) => {
  event.stopPropagation();
});

modalOverlay.addEventListener('click', () => {
  modalOverlay.classList.remove('open');
  modalImage.src = '';
});