// script.js

document.addEventListener('DOMContentLoaded', function() {
    const paymentForm = document.getElementById('paymentForm');
    const payButton = document.querySelector('.pay-button');

    paymentForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const amount = document.getElementById('amount').value;
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;

        // Basic validation
        if (!amount || !name || !email || !phone) {
            alert('Please fill in all fields.');
            return;
        }

        if (amount <= 0) {
            alert('Please enter a valid amount.');
            return;
        }

        // Simulate payment processing
        payButton.disabled = true;
        payButton.textContent = 'Processing...';

        setTimeout(() => {
            // Simulate success
            alert(`Payment of ₹${amount} successful! Thank you, ${name}.`);
            paymentForm.reset();
            payButton.disabled = false;
            payButton.textContent = 'Pay Now';
        }, 2000);
    });

    // Add some interactive features
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', function() {
        document.querySelector('.payment-form').scrollIntoView({ behavior: 'smooth' });
    });

    // Form input animations
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });

    // Modal functionality
    const loginBtn = document.querySelector('.login-btn');
    const signupBtn = document.querySelector('.signup-btn');
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const closeButtons = document.querySelectorAll('.close');

    // Open modals
    loginBtn.addEventListener('click', function() {
        loginModal.style.display = 'block';
    });

    signupBtn.addEventListener('click', function() {
        signupModal.style.display = 'block';
    });

    // Close modals
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            loginModal.style.display = 'none';
            signupModal.style.display = 'none';
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (event.target === signupModal) {
            signupModal.style.display = 'none';
        }
    });

    // Login form submission
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        if (!email || !password) {
            alert('Please fill in all fields.');
            return;
        }

        // Simulate login
        alert(`Login successful! Welcome back, ${email}`);
        loginForm.reset();
        loginModal.style.display = 'none';
    });

    // Signup form submission
    const signupForm = document.getElementById('signupForm');
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const phone = document.getElementById('signupPhone').value;

        if (!name || !email || !password || !phone) {
            alert('Please fill in all fields.');
            return;
        }

        // Simulate signup
        alert(`Account created successfully! Welcome, ${name}`);
        signupForm.reset();
        signupModal.style.display = 'none';
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});