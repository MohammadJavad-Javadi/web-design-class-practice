const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const closeMenu = document.getElementById('closeMenu');

hamburger.addEventListener('click', () => {
  navLinks.classList.add('active');
});

closeMenu.addEventListener('click', () => {
  navLinks.classList.remove('active');
});

// کلیک بیرون منو باعث بسته شدن منو
document.addEventListener('click', (e) => {
  if(!navLinks.contains(e.target) && !hamburger.contains(e.target)){
    navLinks.classList.remove('active');
  }
});
