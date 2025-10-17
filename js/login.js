// Login Form Handler
const loginForm = document.getElementById('loginForm');
const loginButton = document.querySelector('.login-button');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form values
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Validate inputs
    if (!email || !password) {
        showMessage('الرجاء ملء جميع الحقول', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage('الرجاء إدخال بريد إلكتروني صحيح', 'error');
        return;
    }
    
    // Add loading state
    loginButton.classList.add('loading');
    loginButton.disabled = true;
    
    // Simulate API call (replace with actual API call)
    setTimeout(() => {
        // Remove loading state
        loginButton.classList.remove('loading');
        loginButton.disabled = false;
        
        // For demo purposes, accept any credentials
        showMessage('تم تسجيل الدخول بنجاح!', 'success');
        
        // Store login state if remember me is checked
        if (remember) {
            localStorage.setItem('rememberedEmail', email);
        }
        
        // Redirect to main page after 1.5 seconds
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 2000);
});

// Social Login Handlers
document.querySelectorAll('.social-button').forEach(button => {
    button.addEventListener('click', (e) => {
        const provider = button.classList.contains('google') ? 'Google' : 'Facebook';
        showMessage(`جاري الاتصال بـ ${provider}...`, 'info');
        
        // Add animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 200);
    });
});

// Forgot Password Handler
document.querySelector('.forgot-password').addEventListener('click', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    
    if (!email) {
        showMessage('الرجاء إدخال بريدك الإلكتروني أولاً', 'error');
        document.getElementById('email').focus();
        return;
    }
    
    showMessage('تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني', 'success');
});

// Message Display Function
function showMessage(message, type = 'info') {
    // Remove existing message if any
    const existingMessage = document.querySelector('.message-box');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageBox = document.createElement('div');
    messageBox.className = `message-box ${type}`;
    messageBox.textContent = message;
    
    // Add styles
    messageBox.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        font-weight: 500;
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    `;
    
    // Set colors based on type
    if (type === 'success') {
        messageBox.style.background = '#4caf50';
        messageBox.style.color = 'white';
    } else if (type === 'error') {
        messageBox.style.background = '#f44336';
        messageBox.style.color = 'white';
    } else {
        messageBox.style.background = '#a67c52';
        messageBox.style.color = 'white';
    }
    
    document.body.appendChild(messageBox);
    
    // Remove after 3 seconds
    setTimeout(() => {
        messageBox.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => messageBox.remove(), 300);
    }, 3000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Input Focus Effects
document.querySelectorAll('.form-group input').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'translateY(-2px)';
        this.parentElement.style.transition = 'transform 0.3s ease';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'translateY(0)';
    });
});

// Password Toggle (Eye Icon)
const passwordInput = document.getElementById('password');
const passwordGroup = passwordInput.parentElement;

// Create toggle button
const toggleButton = document.createElement('button');
toggleButton.type = 'button';
toggleButton.innerHTML = '👁️';
toggleButton.style.cssText = `
    position: absolute;
    left: 15px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
    opacity: 0.6;
    transition: opacity 0.3s ease;
`;

passwordGroup.style.position = 'relative';
passwordGroup.appendChild(toggleButton);

toggleButton.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleButton.innerHTML = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleButton.innerHTML = '👁️';
    }
});

toggleButton.addEventListener('mouseenter', () => {
    toggleButton.style.opacity = '1';
});

toggleButton.addEventListener('mouseleave', () => {
    toggleButton.style.opacity = '0.6';
});

// Load remembered email if exists
window.addEventListener('load', () => {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        document.getElementById('email').value = rememberedEmail;
        document.getElementById('remember').checked = true;
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Alt + L to focus on email
    if (e.altKey && e.key === 'l') {
        e.preventDefault();
        document.getElementById('email').focus();
    }
    
    // Alt + P to focus on password
    if (e.altKey && e.key === 'p') {
        e.preventDefault();
        document.getElementById('password').focus();
    }
});

// Console Welcome Message
console.log('%c🌸 مرحباً بك في سبا! 🌸', 'color: #a67c52; font-size: 20px; font-weight: bold;');
console.log('%cتجربة فريدة من الاسترخاء والجمال', 'color: #666; font-size: 14px;');

