// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle (Basic implementation)
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    // For a real implementation, you'd toggle a class to show/hide
    // and animate the hamburger lines
    alert('Mobile menu toggled!');
});

// Scroll Animations using Intersection Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Select all elements to animate
const animatableElements = document.querySelectorAll('.fade-in, .slide-up, .slide-in-left, .slide-in-right');

animatableElements.forEach(el => {
    observer.observe(el);
});

// Form Submission Handling
const leadForm = document.getElementById('leadForm');

leadForm.addEventListener('submit', (e) => {
    e.preventDefault(); 
    
    // Get button and change text to show processing
    const submitBtn = leadForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerText;
    
    submitBtn.innerText = 'Sending Request...';
    submitBtn.disabled = true;
    
    // Collect form data
    const formData = new FormData(leadForm);
    const data = Object.fromEntries(formData.entries());

    // --- FORMSUBMIT CONFIGURATION ---
    // This creates a 100% unique subject line (with timestamp) for EVERY submission 
    // so they NEVER group together. The newest one will always be at the top of your inbox.
    const timeStamp = new Date().toLocaleString();
    data._subject = `🚨 NEW LEAD: ${data.businessName || data.fullName} [${timeStamp}]`;
    // This makes the email arrive as a clean, organized table instead of messy text.
    data._template = "box"; 

    // Send API call to FormSubmit
    fetch("https://formsubmit.co/ajax/premnnaik143@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        submitBtn.innerText = 'Request Received!';
        submitBtn.style.background = '#27c93f';
        submitBtn.style.boxShadow = '0 4px 15px rgba(39, 201, 63, 0.4)';
        
        // Reset form
        leadForm.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
            submitBtn.style.boxShadow = '';
        }, 3000);
    })
    .catch(error => {
        console.error("Form error:", error);
        submitBtn.innerText = 'Error! Try Again';
        submitBtn.style.background = '#ff5f56';
        
        setTimeout(() => {
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
            submitBtn.style.boxShadow = '';
        }, 3000);
    });
});
