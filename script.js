(function(){
  const burger = document.querySelector('.burger');
  const mobile = document.getElementById('mobileNav');
  if(!burger || !mobile) return;

  function setOpen(open){
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobile.hidden = !open;
  }

  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') === 'true';
    setOpen(!open);
  });

  mobile.addEventListener('click', (e) => {
    if(e.target && e.target.tagName === 'A') setOpen(false);
  });
})();