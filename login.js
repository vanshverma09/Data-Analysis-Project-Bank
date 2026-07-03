let selectedRole = '';

function selectRole(role) {
    selectedRole = role;
    const selectionPanel = document.getElementById('role-selection');
    const formPanel = document.getElementById('login-form-container');
    
    selectionPanel.style.opacity = 0;
    selectionPanel.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        selectionPanel.classList.add('hidden');
        formPanel.classList.remove('hidden');
        
        setTimeout(() => {
            formPanel.style.opacity = 1;
            formPanel.style.transform = 'scale(1)';
        }, 50);
    }, 500);
    
    document.getElementById('login-title').textContent = `${role} Login`;
}

function goBack() {
    selectedRole = '';
    const selectionPanel = document.getElementById('role-selection');
    const formPanel = document.getElementById('login-form-container');
    
    formPanel.style.opacity = 0;
    formPanel.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        formPanel.classList.add('hidden');
        selectionPanel.classList.remove('hidden');
        
        setTimeout(() => {
            selectionPanel.style.opacity = 1;
            selectionPanel.style.transform = 'scale(1)';
        }, 50);
    }, 500);
}

function handleLogin(e) {
    e.preventDefault();
    localStorage.setItem('userRole', selectedRole);
    
    const btn = document.querySelector('.glass-btn');
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> <span>Authenticating...</span>';
    btn.style.pointerEvents = 'none';
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1200);
}
