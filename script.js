// Global state
let isDarkMode = localStorage.getItem('darkMode') === 'true';
let toastCount = 0;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    initScrollAnimations();
    initNavigation();
    initMobileMenu();
    initThemeToggle();
    initCallbackModal();
    initCalculator();
    initScrollToTop();
    initProductOrders();
});

// Theme initialization
function initTheme() {
    if (isDarkMode) {
        document.documentElement.classList.add('dark');
        updateThemeSwitch();
    }
}

function updateThemeSwitch() {
    const themeSwitch = document.getElementById('themeSwitch');
    if (themeSwitch) {
        if (isDarkMode) {
            themeSwitch.classList.add('dark');
        } else {
            themeSwitch.classList.remove('dark');
        }
    }
}

// Theme toggle functionality
function initThemeToggle() {
    const themeSwitch = document.getElementById('themeSwitch');
    if (themeSwitch) {
        themeSwitch.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    isDarkMode = !isDarkMode;
    localStorage.setItem('darkMode', isDarkMode);
    
    if (isDarkMode) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    
    updateThemeSwitch();
}

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('[data-scroll-to]');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const targetId = this.getAttribute('data-scroll-to');
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// Mobile menu functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    
    if (mobileMenu && mobileMenuBtn) {
        const isActive = mobileMenu.classList.contains('active');
        
        if (isActive) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }
}

function openMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const hamburgers = document.querySelectorAll('.hamburger');
    
    if (mobileMenu) {
        mobileMenu.classList.add('active');
        mobileMenu.style.display = 'flex';
    }
    
    // Animate hamburger to X
    if (hamburgers.length >= 3) {
        hamburgers[0].style.transform = 'rotate(45deg) translateY(7px)';
        hamburgers[1].style.opacity = '0';
        hamburgers[2].style.transform = 'rotate(-45deg) translateY(-7px)';
    }
}

function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const hamburgers = document.querySelectorAll('.hamburger');
    
    if (mobileMenu) {
        mobileMenu.classList.remove('active');
        mobileMenu.style.display = 'none';
    }
    
    // Reset hamburger
    if (hamburgers.length >= 3) {
        hamburgers[0].style.transform = '';
        hamburgers[1].style.opacity = '';
        hamburgers[2].style.transform = '';
    }
}

// Callback modal functionality
function initCallbackModal() {
    const callbackBtns = document.querySelectorAll('#callbackBtn, #heroCallbackBtn');
    const modal = document.getElementById('callbackModal');
    const modalClose = document.getElementById('modalClose');
    const callbackCancel = document.getElementById('callbackCancel');
    const callbackForm = document.getElementById('callbackForm');
    
    // Open modal
    callbackBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            openCallbackModal();
        });
    });
    
    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', closeCallbackModal);
    }
    
    if (callbackCancel) {
        callbackCancel.addEventListener('click', closeCallbackModal);
    }
    
    // Close modal on overlay click
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeCallbackModal();
            }
        });
    }
    
    // Handle form submission
    if (callbackForm) {
        callbackForm.addEventListener('submit', handleCallbackSubmit);
    }
}

function openCallbackModal() {
    const modal = document.getElementById('callbackModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeCallbackModal() {
    const modal = document.getElementById('callbackModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        // Reset form
        const form = document.getElementById('callbackForm');
        if (form) {
            form.reset();
        }
    }
}

function handleCallbackSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        name: document.getElementById('callbackName').value,
        phone: document.getElementById('callbackPhone').value,
        message: document.getElementById('callbackMessage').value
    };
    
    console.log('Callback request:', data);
    
    closeCallbackModal();
    showToast('success', 'Заявка на обратный звонок отправлена! Мы свяжемся с вами в ближайшее время.');
}

// Calculator functionality
function initCalculator() {
    const form = document.getElementById('calculatorForm');
    const productSelect = document.getElementById('productSelect');
    const quantityInput = document.getElementById('quantityInput');
    const phoneInput = document.getElementById('phoneInput');
    const resultDiv = document.getElementById('calculatorResult');
    const totalPriceSpan = document.getElementById('totalPrice');
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Update calculation on input changes
    [productSelect, quantityInput, phoneInput].forEach(input => {
        input.addEventListener('input', updateCalculation);
    });
    
    // Handle form submission
    form.addEventListener('submit', handleCalculatorSubmit);
    
    function updateCalculation() {
        const product = productSelect.value;
        const quantity = parseFloat(quantityInput.value) || 0;
        const phone = phoneInput.value.trim();
        
        // Show/hide result
        if (product && quantity > 0) {
            const selectedOption = productSelect.options[productSelect.selectedIndex];
            const price = parseInt(selectedOption.getAttribute('data-price')) || 0;
            const total = price * quantity;
            
            totalPriceSpan.textContent = total.toLocaleString('ru-RU') + ' ₽';
            resultDiv.style.display = 'block';
            resultDiv.classList.add('animate-scale-in');
        } else {
            resultDiv.style.display = 'none';
        }
        
        // Enable/disable submit button
        if (product && quantity > 0 && phone) {
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
        } else {
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.5';
        }
    }
    
    function handleCalculatorSubmit(e) {
        e.preventDefault();
        
        const product = productSelect.value;
        const productName = productSelect.options[productSelect.selectedIndex].text.split(' - ')[0];
        const quantity = parseFloat(quantityInput.value);
        const phone = phoneInput.value;
        const price = parseInt(productSelect.options[productSelect.selectedIndex].getAttribute('data-price'));
        const total = price * quantity;
        
        const data = {
            productName,
            product,
            quantity,
            phone,
            price,
            total
        };
        
        console.log('Calculator submission:', data);
        
        // Reset form
        form.reset();
        resultDiv.style.display = 'none';
        updateCalculation();
        
        showToast('success', 
            `Заявка отправлена! ${productName} - ${quantity} м³ на сумму ${total.toLocaleString('ru-RU')} ₽. Менеджер свяжется с вами для уточнения деталей.`
        );
    }
}

// Product order functionality
function initProductOrders() {
    const orderBtns = document.querySelectorAll('.product-order-btn');
    
    orderBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const product = this.getAttribute('data-product');
            console.log('Order click for product:', product);
            
            showToast('info', `Заявка на ${product} добавлена. Заполните форму в калькуляторе для расчёта.`);
            
            // Scroll to calculator section after a delay
            setTimeout(() => {
                const calculator = document.getElementById('calculator');
                if (calculator) {
                    calculator.scrollIntoView({ behavior: 'smooth' });
                }
            }, 1000);
        });
    });
}

// Scroll to top functionality
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // Show/hide scroll to top button based on scroll position
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollToTopBtn) {
            if (scrollTop > 500) {
                scrollToTopBtn.style.opacity = '1';
                scrollToTopBtn.style.visibility = 'visible';
            } else {
                scrollToTopBtn.style.opacity = '0';
                scrollToTopBtn.style.visibility = 'hidden';
            }
        }
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll('.advantage-card, .product-card, .contact-card, .social-card, .map-card');
    
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// Toast notifications
function showToast(type, message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    toastCount++;
    const toastId = 'toast-' + toastCount;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.id = toastId;
    
    toast.innerHTML = `
        ${message}
        <button class="toast-close" onclick="closeToast('${toastId}')">×</button>
    `;
    
    container.appendChild(toast);
    
    // Auto-remove toast after 5 seconds
    setTimeout(() => {
        closeToast(toastId);
    }, 5000);
}

function closeToast(toastId) {
    const toast = document.getElementById(toastId);
    if (toast) {
        toast.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }
}

// Utility functions
function formatPhoneNumber(input) {
    // Simple phone number formatting (Russian format)
    let value = input.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (value[0] === '8') {
            value = '7' + value.substring(1);
        }
        if (!value.startsWith('7')) {
            value = '7' + value;
        }
    }
    
    let formatted = '';
    if (value.length > 0) {
        formatted = '+' + value.substring(0, 1);
        if (value.length > 1) {
            formatted += ' (' + value.substring(1, 4);
            if (value.length > 4) {
                formatted += ') ' + value.substring(4, 7);
                if (value.length > 7) {
                    formatted += '-' + value.substring(7, 9);
                    if (value.length > 9) {
                        formatted += '-' + value.substring(9, 11);
                    }
                }
            }
        }
    }
    
    input.value = formatted;
}

// Apply phone formatting to phone inputs
document.addEventListener('DOMContentLoaded', function() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function() {
            formatPhoneNumber(this);
        });
    });
});

// Smooth scroll behavior for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    const scrollToElement = (element, duration = 800) => {
        const targetPosition = element.offsetTop - 80; // Account for fixed header
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;
        
        const animation = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        };
        
        const easeInOutQuad = (t, b, c, d) => {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        };
        
        requestAnimationFrame(animation);
    };
    
    // Override smooth scroll for browsers that don't support it
    document.querySelectorAll('[data-scroll-to]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-scroll-to');
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                scrollToElement(targetElement);
            }
        });
    });
}

// Handle window resize
window.addEventListener('resize', function() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth >= 768) {
        closeMobileMenu();
    }
});

// Add loading states and error handling
function addLoadingState(button) {
    if (button) {
        button.disabled = true;
        const originalText = button.textContent;
        button.textContent = 'Отправка...';
        button.style.opacity = '0.7';
        
        return () => {
            button.disabled = false;
            button.textContent = originalText;
            button.style.opacity = '';
        };
    }
    return () => {};
}

// Enhanced form validation
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'var(--destructive)';
            input.addEventListener('input', function() {
                this.style.borderColor = '';
            }, { once: true });
        }
    });
    
    return isValid;
}

// Add CSS animation classes dynamically
function addAnimationClasses() {
    const style = document.createElement('style');
    style.textContent = `
        .slide-in-right {
            animation: slideInRight 0.3s ease-out;
        }
        
        .fade-out {
            animation: fadeOut 0.3s ease-out forwards;
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Call animation setup
addAnimationClasses();

// Debug mode
const DEBUG = false;

function log(...args) {
    if (DEBUG) {
        console.log('[LumberSite]', ...args);
    }
}

// Performance monitoring
let performanceEntries = [];

function measurePerformance(name, fn) {
    const start = performance.now();
    const result = fn();
    const end = performance.now();
    
    performanceEntries.push({
        name,
        duration: end - start
    });
    
    log(`${name} took ${(end - start).toFixed(2)}ms`);
    
    return result;
}

// Export functions for debugging (if needed)
if (DEBUG) {
    window.LumberSite = {
        showToast,
        closeToast,
        toggleTheme,
        openCallbackModal,
        closeCallbackModal,
        performanceEntries
    };
}