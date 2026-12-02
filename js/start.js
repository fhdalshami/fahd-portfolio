if (location.protocol === 'file:') {
  document.body.classList.remove('is-loading');
  document.querySelector('.navbar-toggler').classList.add('d-none');
} else {
  import('./main.js?v=6').catch(() => {
    document.body.classList.remove('is-loading');
    document.querySelector('#loadError').hidden = false;
  });
}
