// Accessible mobile nav & small enhancements
const burger = document.querySelector('[data-burger]');
const nav = document.querySelector('[data-nav]');
if(burger){
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('nav--open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Smooth scroll for in-page anchors with offset
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if(el){
      e.preventDefault();
      const y = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({top:y, behavior:'smooth'});
      nav && nav.classList.remove('nav--open');
    }
  });
});

// Fake add-to-cart
document.querySelectorAll('[data-add]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    btn.disabled = true;
    btn.textContent = 'В корзине ✔';
    setTimeout(()=>{btn.disabled=false; btn.textContent='Добавить в корзину'}, 1500);
  });
});

// Newsletter form (client side only)
const form = document.querySelector('#newsletter-form');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = form.querySelector('input[type="email"]').value.trim();
    const msg = form.querySelector('[data-msg]');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      msg.textContent = 'Введите корректный e-mail.';
      msg.style.color = '#ff7070';
      return;
    }
    msg.textContent = 'Спасибо! Мы свяжемся с вами.';
    msg.style.color = '';
    form.reset();
  });
}