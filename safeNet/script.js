

document.addEventListener('DOMContentLoaded', function() {

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

   
    initAuth();
});

function initAuth() {
    const modal = document.getElementById('authModal');
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const dashboard = document.getElementById('userDashboard');
    
    
    document.getElementById('openRegisterBtn').addEventListener('click', () => {
        modal.classList.add('active');
        showForm('register');
    });
    
    document.getElementById('headerLoginBtn').addEventListener('click', () => {
        modal.classList.add('active');
        showForm('login');
    });

    document.querySelector('.close-modal').addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });
    
 
    document.getElementById('showLoginBtn').addEventListener('click', (e) => {
        e.preventDefault();
        showForm('login');
    });
    
    document.getElementById('showRegisterBtn').addEventListener('click', (e) => {
        e.preventDefault();
        showForm('register');
    });
    
  
    document.getElementById('registrationForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('Le password non corrispondono!');
            return;
        }
        
        if (password.length < 8) {
            alert('La password deve avere almeno 8 caratteri!');
            return;
        }
        
        const user = {
            name: document.getElementById('regName').value,
            email: document.getElementById('regEmail').value,
            userType: document.getElementById('userType').value,
            completedCourses: 0,
            inProgressCourses: 4,
            totalPoints: 0
        };
        
        localStorage.setItem('safenet_user', JSON.stringify(user));
        localStorage.setItem('safenet_loggedIn', 'true');
        
        alert('✅ Registrazione completata!');
        this.reset();
        
        setTimeout(() => {
            loadDashboard(user);
        }, 500);
    });
    
    
    document.getElementById('loginFormElement').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const savedUser = JSON.parse(localStorage.getItem('safenet_user'));
        const email = document.getElementById('loginEmail').value;
        
        if (!savedUser || savedUser.email !== email) {
            alert('Account non trovato!');
            return;
        }
        
        localStorage.setItem('safenet_loggedIn', 'true');
        alert('✅ Login effettuato!');
        this.reset();
        
        setTimeout(() => {
            loadDashboard(savedUser);
        }, 500);
    });
    
  
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.setItem('safenet_loggedIn', 'false');
        alert('Logout effettuato');
        modal.classList.remove('active');
    });
    
 
    function showForm(type) {
        registerForm.classList.remove('active');
        loginForm.classList.remove('active');
        dashboard.classList.remove('active');
        
        if (type === 'register') registerForm.classList.add('active');
        if (type === 'login') loginForm.classList.add('active');
        if (type === 'dashboard') dashboard.classList.add('active');
    }
    

    function loadDashboard(user) {
        document.getElementById('userName').textContent = user.name;
        document.getElementById('completedCourses').textContent = user.completedCourses;
        document.getElementById('inProgressCourses').textContent = user.inProgressCourses;
        document.getElementById('totalPoints').textContent = user.totalPoints;
        showForm('dashboard');
    }
    

    const isLoggedIn = localStorage.getItem('safenet_loggedIn') === 'true';
    if (isLoggedIn) {
        const user = JSON.parse(localStorage.getItem('safenet_user'));
        if (user) {
            document.getElementById('headerLoginBtn').textContent = '👋 ' + user.name.split(' ')[0];
        }
    }
}