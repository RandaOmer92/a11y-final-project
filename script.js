//mapping of view IDs to their corresponding DOM elements
const views = {
    home: document.getElementById('home'),
    faq: document.getElementById('faq'),
    contact: document.getElementById('contact')
};

//mapping of link IDs to their corresponding DOM elements
const navLinks = {
    home: document.getElementById('home-link'),
    faq: document.getElementById('faq-link'),
    contact: document.getElementById('contact-link')
};

//mapping of view IDs to their corresponding titles for the document title
const titles = { 
    home: 'Home',
    faq: 'FAQ', 
    contact: 'Contact' };

const $eventModal = document.getElementById('event-modal');
const $eventModalTitle = document.getElementById('event-modal-title');
const $eventModalImage = document.getElementById('event-modal-image');
const $eventModalDescription = document.getElementById('event-modal-description');
const $eventModalClose = document.querySelector('.modal-close');

const eventLinks = [...document.querySelectorAll('.event-link')];
let modalTrigger = null;

function showEventModal(trigger, title, imageSrc, description) {
    $eventModalTitle.textContent = title;
    $eventModalImage.src = imageSrc;
    $eventModalDescription.textContent = description;
    modalTrigger = trigger;
    $eventModal.showModal();
}

$eventModalClose.addEventListener('click', () => {
    $eventModal.close();
});

$eventModal.addEventListener('close', () => {
    modalTrigger?.focus();
});



//get the view ID from the current URL hash, defaulting to 'home' if not found
function getViewFromHash() {
    const viewId = window.location.hash.slice(1);
    return Object.hasOwn(views, viewId) ? viewId : 'home';
}

function setActiveView(viewId, moveFocus = false) {
    //hide all views
    for (const view in views) {
        views[view].style.display = 'none';
    }
    //deactivate all links
    for (const link in navLinks) {
        navLinks[link].classList.remove('active');
        navLinks[link].removeAttribute('aria-current');
    }
    //show the active view and update the title
    views[viewId].style.display = 'block';
    document.title = `${titles[viewId]} - Algonquin Community Events`;
    //activate the corresponding link
    const activeLink = navLinks[viewId];
    activeLink.classList.add('active');
    activeLink.setAttribute('aria-current', 'page');
    //move focus to the active view's heading if requested
    if (moveFocus) {

        views[viewId].querySelector('h1').focus();
    }
}
//initialize the view based on the current hash
setActiveView(getViewFromHash());

//add click event listeners to navigation links
for (const viewId in views) {
    const link = navLinks[viewId];

    link.addEventListener('click', (event) => {
        event.preventDefault();

        if (window.location.hash === `#${viewId}`) {
            setActiveView(viewId, true);
            return;
        }

        window.location.hash = viewId;
    });
}

//handle hash changes to update the active view
window.addEventListener('hashchange', () => {
    const viewId = window.location.hash.slice(1);

    if (Object.hasOwn(views, viewId)) {
        setActiveView(viewId, true);
    }
});

//accordion functionality for FAQ section
const accordionTriggers = document.querySelectorAll('.accordion-trigger');

//add click event listeners to accordion triggers
accordionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
        const panelId = trigger.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

        trigger.setAttribute('aria-expanded', String(!isExpanded));
        panel.hidden = isExpanded;
    });
});

//contact form functionality
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
//list of required fields in the contact form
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
//add input and change event listeners to clear field errors
requiredFields.forEach((field) => {
    field.addEventListener('input', () => clearFieldError(field));
    field.addEventListener('change', () => clearFieldError(field));
});

//handle contact form submission
contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = '';

    //get a list of all invalid fields
    const invalidFields = requiredFields.filter((field) => !field.checkValidity());

    //clear previous error messages for all required fields
    requiredFields.forEach(clearFieldError);
    
    //mark all invalid fields with an error message
    invalidFields.forEach((field) => {
        const error = document.getElementById(`${field.id}-error`);
        let message = 'This field is required.';

        if (field.validity.typeMismatch) {
            message = 'Enter a valid email address.';
        }

        field.setAttribute('aria-invalid', 'true');
        error.textContent = message;
    });
    //if there are invalid fields, display an error message and focus the first invalid field
    if (invalidFields.length > 0) {
        const fieldNames = invalidFields.map((field) => field.labels[0].textContent.replace('*', '').trim());
        formStatus.textContent = `Please correct the following fields: ${fieldNames.join(', ')}.`;
        invalidFields[0].focus();
        return;
    }
    //display success message and reset form
    contactForm.reset();
    formStatus.textContent = 'Your contact request was submitted successfully.';
});
