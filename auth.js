// ALUMNET Authentication System
let selectedRole = 'student';

// Role Selection
function selectRole(role) {
    selectedRole = role;
    
    // Update UI elements
    const roleIcon = role === 'student' ? '👨‍🎓' : '👩‍💼';
    const roleText = role === 'student' ? 'Student' : 'Alumni';
    
    document.getElementById('selectedRoleIcon').textContent = roleIcon;
    document.getElementById('selectedRoleText').textContent = roleText;
    document.getElementById('regSelectedRoleIcon').textContent = roleIcon;
    document.getElementById('regSelectedRoleText').textContent = roleText;
    
    // Show/hide alumni-specific fields in registration
    const alumniFields = document.getElementById('alumniFields');
    if (role === 'alumni') {
        alumniFields.style.display = 'block';
    } else {
        alumniFields.style.display = 'none';
    }
    
    // Show login form
    showLogin();
}

function showLogin() {
    document.getElementById('roleSelection').style.display = 'none';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
}

function showRegister() {
    document.getElementById('roleSelection').style.display = 'none';
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
}

function showRoleSelection() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('roleSelection').style.display = 'block';
}

// Login Handler
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Demo account validation
    const validAccounts = {
        'student@alumnet.com': { password: 'Student123', role: 'student', name: 'John Doe' },
        'alumni@alumnet.com': { password: 'Alumni123', role: 'alumni', name: 'Sarah Johnson' }
    };
    
    if (validAccounts[email] && validAccounts[email].password === password) {
        // Store user session
        const userData = {
            email: email,
            role: validAccounts[email].role,
            name: validAccounts[email].name,
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('alumnet_user', JSON.stringify(userData));
        
        // Show success message
        showMessage('Login successful! Redirecting to dashboard...', 'success');
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
        
    } else {
        showMessage('Invalid email or password. Please try the demo accounts.', 'error');
    }
}

// Registration Handler
function handleRegister(event) {
    event.preventDefault();
    
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('regEmail').value,
        password: document.getElementById('regPassword').value,
        university: document.getElementById('university').value,
        graduationYear: document.getElementById('graduationYear').value,
        role: selectedRole
    };
    
    // Add alumni-specific fields if applicable
    if (selectedRole === 'alumni') {
        formData.company = document.getElementById('company').value;
        formData.position = document.getElementById('position').value;
    }
    
    // Store user data (in a real app, this would be sent to a server)
    const userData = {
        email: formData.email,
        role: formData.role,
        name: `${formData.firstName} ${formData.lastName}`,
        university: formData.university,
        graduationYear: formData.graduationYear,
        company: formData.company || '',
        position: formData.position || '',
        registrationTime: new Date().toISOString()
    };
    
    localStorage.setItem('alumnet_user', JSON.stringify(userData));
    
    // Show success message
    showMessage('Account created successfully! Redirecting to dashboard...', 'success');
    
    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1500);
}

// Message Display
function showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.auth-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `auth-message ${type}`;
    messageDiv.innerHTML = `
        <div class="message-content">
            <span class="message-icon">${type === 'success' ? '✅' : '❌'}</span>
            <span class="message-text">${message}</span>
        </div>
    `;
    
    // Add styles
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#d4edda' : '#f8d7da'};
        color: ${type === 'success' ? '#155724' : '#721c24'};
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        border: 1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'};
    `;
    
    document.body.appendChild(messageDiv);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                messageDiv.remove();
            }, 300);
        }
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .message-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .message-icon {
        font-size: 1.2rem;
    }
    
    .message-text {
        font-weight: 500;
    }
`;
document.head.appendChild(style);

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', function() {
    const userData = localStorage.getItem('alumnet_user');
    if (userData) {
        // User is already logged in, redirect to dashboard
        window.location.href = 'dashboard.html';
    }
});

// Auto-fill demo credentials
function fillDemoCredentials(type) {
    if (type === 'student') {
        document.getElementById('email').value = 'student@alumnet.com';
        document.getElementById('password').value = 'Student123';
    } else if (type === 'alumni') {
        document.getElementById('email').value = 'alumni@alumnet.com';
        document.getElementById('password').value = 'Alumni123';
    }
}

// Add click handlers for demo cards
document.addEventListener('DOMContentLoaded', function() {
    const demoCards = document.querySelectorAll('.demo-card');
    demoCards.forEach(card => {
        card.addEventListener('click', function() {
            const isStudent = this.classList.contains('student');
            fillDemoCredentials(isStudent ? 'student' : 'alumni');
        });
        
        // Add hover effect
        card.style.cursor = 'pointer';
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });
});