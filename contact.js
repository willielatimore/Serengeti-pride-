/**
 * Contact Page JavaScript
 * Handles form validation, submission, and user feedback
 */
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const feedback = document.getElementById('formFeedback');

    // ============================================
    // REAL-TIME VALIDATION
    // ============================================
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateField(this);
            }
        });
    });

    function validateField(field) {
        if (field.hasAttribute('required') && !field.value.trim()) {
            field.classList.add('is-invalid');
            return false;
        }
        
        if (field.type === 'email' && field.value.trim()) {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(field.value.trim())) {
                field.classList.add('is-invalid');
                return false;
            }
        }
        
        field.classList.remove('is-invalid');
        return true;
    }

    // ============================================
    // FORM SUBMISSION
    // ============================================
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Validate all fields
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });

        if (!isValid) {
            // Scroll to first invalid field
            const firstInvalid = form.querySelector('.is-invalid');
            if (firstInvalid) {
                firstInvalid.focus();
                firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Disable submit button and show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
        feedback.innerHTML = '';
        feedback.className = 'mt-3';

        try {
            const formData = new FormData(form);
            
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Success
                feedback.className = 'alert alert-success mt-3';
                feedback.innerHTML = `
                    <i class="bi bi-check-circle-fill me-2"></i>
                    <strong>Thank you!</strong> Your message has been sent successfully. 
                    We'll get back to you within 24 hours.
                `;
                form.reset();
                
                // Remove validation states
                form.querySelectorAll('.is-invalid').forEach(el => {
                    el.classList.remove('is-invalid');
                });
                
                // Scroll to feedback
                feedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                throw new Error('Server responded with ' + response.status);
            }
        } catch (error) {
            // Error
            feedback.className = 'alert alert-danger mt-3';
            feedback.innerHTML = `
                <i class="bi bi-exclamation-triangle-fill me-2"></i>
                <strong>Oops!</strong> Something went wrong. Please try again, or contact us directly at 
                <a href="tel:+255712345678" class="alert-link">+255 712 345 678</a>.
            `;
            console.error('Form submission error:', error);
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="bi bi-send me-2"></i>Send Message';
        }
    });

    // ============================================
    // SMOOTH SCROLL TO FORM (For CTA button)
    // ============================================
    const ctaLink = document.querySelector('.cta-section .btn-light');
    if (ctaLink && ctaLink.getAttribute('href') === '#contactForm') {
        ctaLink.addEventListener('click', function(e) {
            e.preventDefault();
            const formSection = document.getElementById('contactForm');
            if (formSection) {
                formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Focus on the first input
                const firstInput = formSection.querySelector('input');
                if (firstInput) {
                    setTimeout(() => firstInput.focus(), 600);
                }
            }
        });
    }

    // ============================================
    // AUTO-DISMISS ALERT (Optional)
    // ============================================
    function setupAutoDismiss() {
        const alerts = document.querySelectorAll('.alert');
        alerts.forEach(alert => {
            if (alert.classList.contains('alert-success')) {
                setTimeout(() => {
                    alert.style.transition = 'opacity 0.5s ease';
                    alert.style.opacity = '0';
                    setTimeout(() => {
                        alert.style.display = 'none';
                    }, 500);
                }, 8000);
            }
        });
    }

    // Run on page load for any existing alerts
    setupAutoDismiss();

    console.log('📧 Contact page initialized successfully!');
});