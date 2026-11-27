// Small progressive enhancement: highlight the current section in the main navigation.
document.querySelectorAll('.nav a').forEach(link => {
  if (link.hash && document.querySelector(link.hash)) {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav a').forEach(item => item.classList.remove('active'));
      link.classList.add('active');
    });
  }
});