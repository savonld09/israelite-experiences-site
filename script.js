// Replaces 'no-js' with 'js' if 'no-js' exists
document.documentElement.classList.replace('no-js', 'js');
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
}
initMenu();
    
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
