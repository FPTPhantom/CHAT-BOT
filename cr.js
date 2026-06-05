function openFrenchAlert() {
  const alertWindow = document.getElementById('frenchAlert');
  const sound = document.getElementById('alertSound');
  
  alertWindow.classList.add('active');
  
  sound.currentTime = 0;
  sound.volume = 0.4; 
  sound.play().catch(error => console.log("L'interaction audio est suspendue par le navigateur avant le premier clic de l'utilisateur."));
}

function closeFrenchAlert() {
  const alertWindow = document.getElementById('frenchAlert');
  alertWindow.classList.remove('active');
}

const alertBox = document.querySelector('.french-alert-box');
const flis = document.getElementById('interactiveFlis');

// тут вже робив чат гпт я попросив добавити якусь фішку
alertBox.addEventListener('mousemove', (e) => {
  const boxRect = alertBox.getBoundingClientRect();
  const x = e.clientX - boxRect.left - (boxRect.width / 2);
  const y = e.clientY - boxRect.top - (boxRect.height / 2);
  
  const moveX = (x / boxRect.width) * 15;
  const moveY = (y / boxRect.height) * 15;
  
  flis.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
});

alertBox.addEventListener('mouseleave', () => {
  flis.style.transform = 'translate(0px, 0px) scale(1)';
});