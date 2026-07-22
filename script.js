let cartCount = 0;

window.revealProduct = function(card) {
  card.classList.add('revealed');
}

window.addToCart = function(event) {
  event.stopPropagation(); 
  
  cartCount++;
  document.getElementById('cartCount').innerText = cartCount;

  const btnRect = event.target.getBoundingClientRect();
  const startX = btnRect.left + btnRect.width / 2;
  const startY = btnRect.top + btnRect.height / 2;

  const cartIcon = document.getElementById('cartButton');
  const cartRect = cartIcon.getBoundingClientRect();
  const targetX = cartRect.left + cartRect.width / 2;
  const targetY = cartRect.top + cartRect.height / 2;

  const star = document.createElement('div');
  star.classList.add('shooting-star');
  star.style.left = `${startX}px`;
  star.style.top = `${startY}px`;
  document.body.appendChild(star);

  setTimeout(() => {
    star.style.left = `${targetX}px`;
    star.style.top = `${targetY}px`;
    star.style.transform = 'scale(0.3)';
    star.style.opacity = '0.2';
  }, 10);

  setTimeout(() => {
    star.remove();
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
      cartIcon.style.transform = 'scale(1)';
    }, 200);
  }, 800);
}
