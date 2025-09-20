let deferredPrompt;
const installBtn = document.getElementById('install-btn');

// Detecta evento de "pronto para instalar"
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.style.display = 'inline-block';

  installBtn.addEventListener('click', () => {
    installBtn.style.display = 'none';
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('Usuário aceitou instalar');
      } else {
        console.log('Usuário recusou instalar');
      }
      deferredPrompt = null;
    });
  });
});

// Registra o Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('✅ Service Worker registrado'))
      .catch(err => console.error('❌ Erro no Service Worker', err));
  });
}
