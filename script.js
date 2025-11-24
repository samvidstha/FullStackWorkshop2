const menuButton = document.getElementById('menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuButton.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});

const contactForm = document.getElementById('contact-form');
const messageDiv = document.getElementById('form-message');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if (name === '' || email === '') {
        messageDiv.textContent = 'Please fill all fields';
        messageDiv.style.color = 'red';
    } else {
        messageDiv.textContent = 'Message sent successfully!';
        messageDiv.style.color = 'lightgreen';
        contactForm.reset();
    }
});