function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({behavior: 'smooth'});
}

function handleSubmit(event) {
  event.preventDefault();
  alert('Thank you for reaching out! I will get back to you soon.');
  return false;
}

document.addEventListener('DOMContentLoaded', () => {
  console.log("Interactive portfolio loaded!");
});