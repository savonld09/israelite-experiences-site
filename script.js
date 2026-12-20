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
