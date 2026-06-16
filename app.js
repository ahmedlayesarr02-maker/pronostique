const SCORES = [
  { sen: 1, fra: 0 },
  { sen: 2, fra: 0 },
  { sen: 2, fra: 1 },
  { sen: 3, fra: 1 },
  { sen: 3, fra: 2 },
  { sen: 4, fra: 1 },
];

let joue = false;

function lancerPronostic() {
  if (joue) return;
  joue = true;
  document.getElementById('btn-pronostic').disabled = true;
  document.getElementById('status').textContent = 'Calcul...';

  let i = 0;
  const interval = setInterval(() => {
    const fake = SCORES[Math.floor(Math.random() * SCORES.length)];
    setScore(fake.sen, fake.fra);
    if (++i >= 10) {
      clearInterval(interval);
      const final = SCORES[Math.floor(Math.random() * SCORES.length)];
      setScore(final.sen, final.fra, true);
      document.getElementById('status').textContent = 'Résultat final';
      document.getElementById('banner').textContent = '🦁 Sénégal Gagne ! Allez les Lions !';
      document.getElementById('banner').style.color = '#00a84f';
    }
  }, 110);
}

function setScore(sen, fra, animate) {
  const elS = document.getElementById('score-sen');
  const elF = document.getElementById('score-fra');
  elS.textContent = sen;
  elF.textContent = fra;
  if (animate) {
    [elS, elF].forEach(el => {
      el.classList.remove('pop');
      void el.offsetWidth;
      el.classList.add('pop');
    });
  }
}

function reset() {
  joue = false;
  document.getElementById('score-sen').textContent = '0';
  document.getElementById('score-fra').textContent = '0';
  document.getElementById('status').textContent = 'Prêt à jouer';
  document.getElementById('banner').textContent = '';
  document.getElementById('btn-pronostic').disabled = false;
}