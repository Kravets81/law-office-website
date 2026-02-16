// Main JavaScript

class LawOfficeWebsite {
    constructor() {
        this.init();
    }

    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        this.initFormHandler();
        this.initServiceCardEffects();
        this.initMessengerButtons();
        this.observeAnimations();
    }

    initFormHandler() {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', this.handleFormSubmit.bind(this));
        }
    }

    handleFormSubmit(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const name = formData.get('name');
        const phone = formData.get('phone');
        
        // Here you can add your form submission logic
        // For now, just show an alert
        alert(`Дякуємо, ${name}! Ми зв'яжемося з вами за номером ${phone}`);
        
        // Reset form
        event.target.reset();
        
        // You can also send data to a server here
        // this.sendFormData({ name, phone });
    }

    async sendFormData(data) {
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                console.log('Form submitted successfully');
            } else {
                console.error('Form submission failed');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
        }
    }

    initServiceCardEffects() {
        // Wait a bit for content to be rendered
        setTimeout(() => {
            const serviceCards = document.querySelectorAll('.service-card');
            
            serviceCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-8px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
        }, 100);
    }

    initMessengerButtons() {
        const messengerButtons = document.querySelectorAll('.btn-messenger');
        
        messengerButtons.forEach(button => {
            button.addEventListener('click', () => {
                const messenger = button.textContent.trim();
                console.log(`Opening ${messenger}...`);
                
                // Add your messenger links here
                if (messenger === 'WhatsApp') {
                    // window.open('https://wa.me/380441234567', '_blank');
                } else if (messenger === 'Telegram') {
                    // window.open('https://t.me/yourusername', '_blank');
                }
            });
        });
    }

    observeAnimations() {
        // Re-observe elements after content is rendered
        setTimeout(() => {
            if (typeof animationController !== 'undefined') {
                animationController.observeElements();
            }
        }, 100);
    }
}

// Initialize the website
const website = new LawOfficeWebsite();

// Expose global functions
window.scrollToContact = scrollToContact;

// Log initialization
console.log('Law Office Website initialized successfully');
