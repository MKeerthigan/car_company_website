// Basic JavaScript for Carvion - University Project

document.addEventListener('DOMContentLoaded', function () {
    console.log("Website Loaded Successfully");

    // Simple scroll effect for navbar
    window.addEventListener('scroll', function () {
        var navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = '#111';
            navbar.style.padding = '0.8rem 5%';
        } else {
            navbar.style.backgroundColor = '#222';
            navbar.style.padding = '1rem 5%';
        }
    });

    // Form submission alert (mockup)
    var contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert("Thank you for your message! We will get back to you soon.");
            contactForm.reset();
        });
    }
});
