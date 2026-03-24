/* =============================================
   StreamGrid — main.js
   Interatividade dos chips e menu lateral
   ============================================= */

// ——— Chips: troca de ativo ———
const chips = document.querySelectorAll('.chip');
chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('chip--active'));
    chip.classList.add('chip--active');
  });
});

// ——— Hamburger: toggle sidebar no mobile ———
const hamburger = document.querySelector('.header__hamburger');
const sidebar   = document.querySelector('.sidebar');

if (hamburger && sidebar) {
  hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('sidebar--open');
  });
}

// ——— Tooltip de duração dos cards ———
// Pequena QoL: ao clicar num card redireciona (simulado)
document.querySelectorAll('.video-card__title a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    // Em projeto real, redireciona para a página do vídeo
  });
});
