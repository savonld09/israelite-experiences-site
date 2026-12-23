// Replaces 'no-js' with 'js' if 'no-js' exists
document.documentElement.classList.replace('no-js', 'js');
function once(fn) {
    let hasRun = false;
    return function (...args) {
        if (hasRun === true) return;
            hasRun = true;
        return fn(...args); 
    };
    
}

function debounce(fn, waitMs) {
    let timerId;
    return function (...args) {
        clearTimeout(timerId);
        timerId = setTimeout(() => {
            fn(...args);
        }, waitMs);
    };
}

function initMenu() {
    const button = document.querySelector('button.menu-toggle');
    const nav = document.querySelector('#site-nav');
    if (!button || !nav) return;
    button.addEventListener('click', () =>{
        const isOpen = nav.classList.toggle('open');
        button.setAttribute('aria-expanded', isOpen);
    });
    function closeMenu() {
        nav.classList.remove('open');
        button.setAttribute('aria-expanded', 'false');
    }
    nav.addEventListener('click', (event) =>{
        if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', (event) =>{
        if (event.key !== 'Escape') return;
        if (button.getAttribute('aria-expanded') !== 'true') return;
        closeMenu();
        button.focus();
    });
    function closeMenuIfWide() {
        if (window.innerWidth > 600) {
            if (button.getAttribute('aria-expanded') !== 'true') return;
            closeMenu();
        }
    }
    window.addEventListener("resize", debounce(closeMenuIfWide, 200));
}

function initYear() {
    const yearSpot = document.querySelector('#footer-year');
    if (!yearSpot) return;
    yearSpot.textContent = new Date().getFullYear();
}
initMenu();
initYear();
    
function initTheme() {
    const button = document.querySelector('button.theme-toggle');
    if (!button) return;
    let savedTheme;
    try {savedTheme = localStorage.getItem('theme');} catch (error) { savedTheme = null; } 
    let theme = savedTheme ?? 'dark';
    function applyTheme(name) {
        document.documentElement.setAttribute('data-theme', name);
        button.setAttribute('aria-pressed', name === 'light');
        button.textContent = name === 'light' ? 'Dark mode' : 'Light mode'; 
    }
    applyTheme(theme);
    button.addEventListener('click', () => {
        theme = theme === 'light' ? 'dark' : 'light';
        applyTheme(theme);
        try { localStorage.setItem('theme', theme);} catch (error) {/*storage blocked: theme still switches for this visit*/}
    });
}
initTheme();

// Contact form validation //
const form = document.querySelector('#contact-form');
const statusBox = document.querySelector('#form-status');
if (form) {
    form.noValidate = true;
    const sendButton = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', async function (event) {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        const name = data.name.trim();
        const email = data.email.trim();
        const message = data.message.trim();
        const errors = {};
        if (name === '') {
            errors.name = 'Please enter your name.';
        }
        if (email === '') {
            errors.email = 'Please enter your email.';
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            errors.email = 'Please enter your full email, like you@example.com.';
        }
        if (message.length < 10) {
            errors.message = 'Please write at least 10 characters.';
        }
        const fields = ['name', 'email', 'message'];
        fields.forEach(function (field) {
            const input = document.querySelector('#' + field);
            const errorBox = document.querySelector('#' + field + '-error');
            if (errors[field]) {
                errorBox.textContent = errors[field];
                input.setAttribute('aria-invalid', 'true');
            } else {
                errorBox.textContent = '';
                input.removeAttribute('aria-invalid');
            }
        });
        if (Object.keys(errors).length > 0) {
            document.querySelector('#' + Object.keys(errors)[0]).focus();
            return;
        }
        const formData = new FormData(form);
        sendButton.disabled = true;
        statusBox.textContent = 'Sending...';
        try {
            const response = await fetch(form.action, { 
                method: 'POST', body: formData, headers: {
                    Accept: 'application/json'
                }
            });
            if (response.ok) {
                statusBox.textContent = "Thanks, your message was sent. I'll reply soon.";
                form.reset();
            } else {
                statusBox.textContent = 'Something went wrong, please try again';
            }
        } catch (error) {
            statusBox.textContent = "Couldn't connect. Check your internet connection and try again.";
        }
        finally {
            sendButton.disabled = false;
        }
    });
    form.addEventListener('input', function (event) {
        const field = event.target;
        const errorBox = document.querySelector('#' + field.id + '-error');
        if (errorBox && field.getAttribute('aria-invalid') === 'true') {
            errorBox.textContent = '';
            field.removeAttribute('aria-invalid');
        }
    });
}
