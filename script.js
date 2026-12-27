const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav nav');
menu?.addEventListener('click', () => {
  const open = nav.style.display === 'flex';
  nav.style.display = open ? 'none' : 'flex';
  if (!open) Object.assign(nav.style, {position:'absolute',top:'118px',left:'18px',right:'18px',zIndex:'10',background:'#fff',padding:'22px',flexDirection:'column',gap:'20px',boxShadow:'0 12px 30px #123b381a'});
});
