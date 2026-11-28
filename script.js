const photoInput = document.getElementById('brandPhotoInput');
const brandPhoto = document.getElementById('brandPhoto');

// Let the site owner choose a photo for the top-left brand area.
photoInput.addEventListener('change', () => {
  const file = photoInput.files && photoInput.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    alert('Please choose an image file.');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    brandPhoto.src = reader.result;
    try { localStorage.setItem('journeyBrandPhoto', reader.result); } catch (e) {
      console.warn('The image is too large to save in this browser.');
    }
  };
  reader.readAsDataURL(file);
});

// Restore the selected brand photo on the next visit (in the same browser).
try {
  const savedPhoto = localStorage.getItem('journeyBrandPhoto');
  if (savedPhoto) brandPhoto.src = savedPhoto;
} catch (e) {}

const menuToggle = document.getElementById('menuToggle');
const menuPanel = document.getElementById('menuPanel');
menuToggle.addEventListener('click', () => {
  const isOpen = menuPanel.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const firstName = String(data.get('firstName') || '').trim();
  document.getElementById('successMessage').textContent =
    `Thanks${firstName ? ', ' + firstName : ''}! The page is a front-end demo, so this form has not been sent anywhere.`;
});
