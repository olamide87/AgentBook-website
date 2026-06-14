document.querySelector('.waitlist-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = event.target.querySelector('input').value;
  alert(`Thanks — ${email} has been added to the demo waitlist.`);
  event.target.reset();
});
