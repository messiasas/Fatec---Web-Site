const form = document.getElementById('loginForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = form.querySelector('input[type="email"]').value;
  const senha = form.querySelector('input[type="password"]').value;

  // validação básica
  if (!email.endsWith('@fatec.sp.gov.br')) {
    alert('Use um email institucional da FATEC!');
    return;
  }

  if (senha.length < 4) {
    alert('Senha muito curta!');
    return;
  }

  // simulação de carregamento
  const button = form.querySelector('button');
  button.textContent = 'Entrando...';
  button.disabled = true;

  setTimeout(() => {
    alert('Bem-vindo ao sistema da FATEC 🎓');

    button.textContent = 'Entrar';
    button.disabled = false;
  }, 1500);
});