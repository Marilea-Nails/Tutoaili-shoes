document.addEventListener('DOMContentLoaded', function() {
  const buttons = document.querySelectorAll('.btn, .btn-small');
  buttons.forEach(btn => {
    btn.addEventListener('click', function() {
      console.log('Klik: ' + this.textContent);
    });
  });
});