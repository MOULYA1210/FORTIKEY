console.log("FortiKey JS Loaded");

// Tabs
function openTab(tabId, el) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    el.classList.add('active');
}

// Password Strength Analyzer
document.getElementById('analyzeBtn').addEventListener('click', () => {
    const pwd = document.getElementById('passwordInput').value;
    const result = document.getElementById('strengthResult');
    const tips = document.getElementById('strengthTips');
    tips.innerHTML = '';

    if (!pwd) {
        result.textContent = "Enter a password!";
        return;
    }

    let score = 0;

    if (pwd.length >= 12) score++;
    else tips.innerHTML += "<li>Use at least 12 characters</li>";

    if (/[A-Z]/.test(pwd)) score++;
    else tips.innerHTML += "<li>Add uppercase letters</li>";

    if (/[a-z]/.test(pwd)) score++;
    else tips.innerHTML += "<li>Add lowercase letters</li>";

    if (/\d/.test(pwd)) score++;
    else tips.innerHTML += "<li>Add numbers</li>";

    if (/[@$!%*?&#]/.test(pwd)) score++;
    else tips.innerHTML += "<li>Add special characters</li>";

    if (score <= 2) result.textContent = "Weak Password ❌";
    else if (score <= 4) result.textContent = "Medium Password ⚠️";
    else result.textContent = "Strong Password ✅";
});

// Password Generator
document.getElementById('generateBtn').addEventListener('click', () => {
    const length = parseInt(document.getElementById('pwdLength').value) || 12;
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@$!%*?&#";
    let pwd = '';
    for (let i = 0; i < length; i++) {
        pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById('generatedPassword').value = pwd;
});

// Copy to clipboard
document.getElementById('copyBtn').addEventListener('click', () => {
    const pwdField = document.getElementById('generatedPassword');
    pwdField.select();
    document.execCommand("copy");
    alert("Password copied to clipboard!");
});