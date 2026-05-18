const buttons = document.querySelectorAll('.tab button');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Reset all to Btn-SS
        buttons.forEach(b => b.className = 'Btn-SS');
        // Give clicked one Btn-PS
        btn.className = 'Btn-PS';
    });
});

document.querySelectorAll('.toggleBtn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');

    const answer = btn.closest('.question').querySelector('.answer');
    if (answer.style.maxHeight && answer.style.maxHeight !== '0px') {
      answer.style.maxHeight = '0';
    } else {
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

document.addEventListener('DOMContentLoaded', ()=>{
  const hamburger=document.querySelector('.hamburger-button')
  const mobileMenu=document.querySelector('.mobile-menu')
  hamburger.addEventListener('click', ()=>{
    mobileMenu.classList.toggle('active')
  })
})