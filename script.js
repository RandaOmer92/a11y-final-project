const views = {
    home: document.getElementById('home'),
    faq: document.getElementById('faq'),
    contact: document.getElementById('contact')
};

const links = {
    home: document.getElementById('home-link'),
    faq: document.getElementById('faq-link'),
    contact: document.getElementById('contact-link')
};

function getViewFromHash() {
    const viewId = window.location.hash.slice(1);
    return Object.hasOwn(views, viewId) ? viewId : 'home';
}

function setActiveView(viewId, moveFocus = false) {
    for (const view in views) {
        views[view].style.display = 'none';
    }
    
    for (const link in links) {
        links[link].classList.remove('active');
        links[link].removeAttribute('aria-current');
    }

    views[viewId].style.display = 'block';
const titles = { home: 'Home', faq: 'FAQ', contact: 'Contact' };
    document.title = `${titles[viewId]} - Algonquin Community Events`;

    const activeLink = links[viewId];
    activeLink.classList.add('active');
    activeLink.setAttribute('aria-current', 'page');

    if (moveFocus) {
        views[viewId].querySelector('h1').focus();
    }
}

setActiveView(getViewFromHash());

for (const viewId in views) {
    const link = links[viewId];

    link.addEventListener('click', (event) => {
        event.preventDefault();

        if (window.location.hash === `#${viewId}`) {
            setActiveView(viewId, true);
            return;
        }

        window.location.hash = viewId;
    });
}

window.addEventListener('hashchange', () => {
    const viewId = window.location.hash.slice(1);

    if (Object.hasOwn(views, viewId)) {
        setActiveView(viewId, true);
    }
});

const accordionTriggers = document.querySelectorAll('.accordion-trigger');

accordionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
        const panelId = trigger.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

        trigger.setAttribute('aria-expanded', String(!isExpanded));
        panel.hidden = isExpanded;
    });
});

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const requiredFields = [
    document.getElementById('contact-name'),
    document.getElementById('contact-email'),
    document.getElementById('contact-topic')
];

function clearFieldError(field) {
    const error = document.getElementById(`${field.id}-error`);

    field.removeAttribute('aria-invalid');
    if (error) {
        error.textContent = '';
    }
}

requiredFields.forEach((field) => {
    field.addEventListener('input', () => clearFieldError(field));
    field.addEventListener('change', () => clearFieldError(field));
});

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = '';

    const invalidFields = requiredFields.filter((field) => !field.checkValidity());

    requiredFields.forEach(clearFieldError);

    invalidFields.forEach((field) => {
        const error = document.getElementById(`${field.id}-error`);
        let message = 'This field is required.';

        if (field.validity.typeMismatch) {
            message = 'Enter a valid email address.';
        }

        field.setAttribute('aria-invalid', 'true');
        error.textContent = message;
    });

    if (invalidFields.length > 0) {
        const fieldNames = invalidFields.map((field) => field.labels[0].textContent.replace('*', '').trim());
        formStatus.textContent = `Please correct the following fields: ${fieldNames.join(', ')}.`;
        invalidFields[0].focus();
        return;
    }

    contactForm.reset();
    formStatus.textContent = 'Your contact request was submitted successfully.';
});
