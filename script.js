const serviceList = [
    { title:'Starter Site', description:'A fast, mobile-friendly site of up to 5 pages for a business or ministry.', price:'$1,200', group:'service' },
    { title:'Business Site', description:'A fast, mobile-friendly site of up to 10 pages, with a gallery, menu or blog.', price:'$2,500', group:'service' },
    { title:'Booking or Ordering App', description:'An app for bookings or orders, in English and Spanish, with an owner dashboard and notifications. Customers can pay online by card through Stripe or Square, or pay at pickup, and your dashboard shows which orders are paid.', price:'$4,500', group:'service' },
    { title:'Custom App', description:'A full app built around your business, with accounts, payments and several features, like Tribes Radio. Exact quote in 48 hours.', price:'From $6,000', group:'service' },
    { title:'Site Care', description:'Hosting, backups, security, bug fixes, 1 hour of changes.', price:'$79/month', group:'care' },
    { title:'Site Care Plus', description:'2.5 hours of changes, monthly speed and Google check.', price:'$149/month', group:'care' },
    { title:'App Care', description:'3 hours of changes, same-day response, monthly report.', price:'$249/month', group:'care' },
    { title:'App Hosting Only', description:'Keeps your app online with hosting, database and daily backups. Changes and fixes $75/hour.', price:'$49/month', group:'care' },
    { title:'Local Growth', description:'Facebook and Instagram with 8 posts a month, a weekly Google profile post, review replies drafted, and a 1-page monthly report.', price:'$199/month', group:'marketing' },
        { title:'Local Growth Plus', description:'3 platforms with 12 posts and 4 short videos a month, one small ad with your ad money, review-request cards, and a 20-minute monthly check-in.', price:'$399/month', group:'marketing' },
]; 

function buildCards(list, box, headingTag) {
    list.forEach((service) => {
        const card = document.createElement('article');
        const heading = document.createElement(headingTag);
        heading.textContent = service.title;  
        const description = document.createElement('p');
        description.textContent = service.description;
        const price = document.createElement('p');
        price.textContent = service.price ?? 'Contact for a quote';
        price.className = 'price';
        card.append(heading, description, price);
        box.append(card);
    });
}

function initServices() {
    const servicesBox = document.getElementById('services-list');
    const careBox = document.getElementById('care-list');
    const marketingBox = document.getElementById('marketing-list');
    if (!servicesBox || !careBox) return;
    servicesBox.replaceChildren();
    careBox.replaceChildren();
    const servicesOnly = serviceList.filter((service) => service.group === 'service');
    const careOnly = serviceList.filter((care) => care.group === 'care');
    const marketingOnly = serviceList.filter((plan) => plan.group === 'marketing');
    buildCards(servicesOnly, servicesBox, 'h3');
    buildCards(careOnly, careBox, 'h4');
    if (marketingBox) buildCards(marketingOnly, marketingBox, 'h4');
 }

 function initProjectTypes () {
    const projectSelect = document.getElementById('project');
    if (!projectSelect) return;
    const servicesOnly = serviceList.filter((service) => service.group === 'service');
    const serviceNames = servicesOnly.map((service) => service.title);
    const allNames = [...serviceNames, 'Monthly Care', 'Not sure yet'];
    projectSelect.replaceChildren();
    allNames.forEach((name) =>{
        const option = document.createElement('option');
        option.textContent = name;
        projectSelect.append(option);
    });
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

function initNavHighlight() {
    const navLinks = document.querySelectorAll('#site-nav a');
    const pageSections = document.querySelectorAll('main section[id]');
    if (!('IntersectionObserver' in window)) return;
    const sectionWatcher = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            navLinks.forEach(function (link)
        {
            link.classList.toggle('is-active',link.getAttribute('href') === '#' + entry.target.id);
        });
        }
    });
}, { rootMargin: '-50% 0px -50% 0px' });
    pageSections.forEach(function (section) {
        sectionWatcher.observe(section); 
    });
}

initMenu();
initYear();
initServices();
initProjectTypes();
initNavHighlight();

function initReveal() {
    const parts = document.querySelectorAll('.project > *:not(h3)');
    if (!parts.length || ! ('IntersectionObserver' in window)) return;
    const revealWatcher = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
           entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
    }, {
        threshold: 0.15
    });
    parts.forEach(function (part) {
        part.classList.add('reveal');
        revealWatcher.observe(part);
    });
}

initReveal();
    
function initTheme() {
    const button = document.querySelector('button.theme-toggle');
    if (!button) return;
    let savedTheme;
    try {savedTheme = localStorage.getItem('theme');} catch (error) { savedTheme = null; } 
    let theme = savedTheme ?? 'dark';
    function applyTheme(name) {
        document.documentElement.setAttribute('data-theme', name);
        button.setAttribute('aria-pressed', name === 'light');
        //button.textContent = name === 'light' ? 'Dark mode' : 'Light mode'; 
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
        const sendController = new AbortController();
        const sendTimer = setTimeout(() => sendController.abort(), 10000);
        try {
            const response = await fetch(form.action, { 
                signal: sendController.signal,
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
            if (error.name === 'AbortError') {
                statusBox.textContent = 'This is taking too long. Please try again.';
            } else {
            statusBox.textContent = "Couldn't connect. Check your internet connection and try again.";
            }
        }
        finally {
            sendButton.disabled = false;
            clearTimeout(sendTimer);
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
