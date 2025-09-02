const settingsBtn = document.querySelector('#settings');
const settingsCard = document.querySelector('.settings-card');
const leftArrow = document.querySelector('#left-arrow');
const rightArrow = document.querySelector('#right-arrow');
const staffCards = document.querySelector('.staff-cards');

const postGraMenuBtn = document.querySelector('#post-gra-menu');
const underGraMenuBtn = document.querySelector('#under-gra-menu');
const admissionModal = document.querySelector('.admission-model');
const postGraduate = document.querySelector('#postgra');
const underGraduate = document.querySelector('#undergra');
const postGraduateContent = document.querySelector('.postgra');
const underGraduateContent = document.querySelector('.undergra');
const cancelBtn = document.querySelectorAll('.cancel');

// news and event model
const newsMenuBtn = document.querySelector('#news-menu');
const eventMenuBtn = document.querySelector('#event-menu');
const newsEventModel = document.querySelector('.news-and-event');
const newsEventTitles = document.querySelector('#news-event-title');
const newsPart = document.querySelector('.news-part');
const eventPart = document.querySelector('.event-part');
const newsBtn = document.querySelector('#news');
const eventBtn = document.querySelector('#events');
const cancelNewsEvent = document.querySelector('#cancel-btn');


// Create Academic Model
postGraMenuBtn.addEventListener('click', () => {
    admissionModal.style.display = 'flex';
    postGraduateContent.style.display = 'block';
    underGraduateContent.style.display = 'none';
    document.body.style.overflow = 'hidden';
})

underGraMenuBtn.addEventListener('click', () => {
    admissionModal.style.display = 'flex';
    underGraduateContent.style.display = 'block';
    postGraduateContent.style.display = 'none';
    document.body.style.overflow = 'hidden';
})

postGraduate.addEventListener('click', () => {
    underGraduateContent.style.display = 'none';
    postGraduateContent.style.display = 'block';
})

underGraduate.addEventListener('click', () => {
    postGraduateContent.style.display = 'none';
    underGraduateContent.style.display = 'block';
})

cancelBtn.forEach((btn) => {
    btn.addEventListener('click', () => {
        admissionModal.style.display = 'none';
        document.body.style.overflow = 'scroll';
    })
})

// Create Social Model 

newsMenuBtn.addEventListener('click', () => {
    newsEventModel.style.display = 'block';
    newsEventTitles.innerText = 'Campus News';
    newsPart.style.display = 'block';
    eventPart.style.display = 'none';
    document.body.style.overflow = 'hidden';
})

eventMenuBtn.addEventListener('click', () => {
    newsEventModel.style.display = 'block';
    newsEventTitles.innerText = 'Upcoming Events';
    newsPart.style.display = 'none';
    eventPart.style.display = 'flex';
    document.body.style.overflow = 'hidden';
})

newsBtn.addEventListener('click', () => {
    newsEventTitles.innerText = 'Campus News';
    eventPart.style.display = 'none';
    newsPart.style.display = 'block';
})

eventBtn.addEventListener('click', () => {
    newsEventTitles.innerText = 'Upcoming Events';
    newsPart.style.display = 'none';
    eventPart.style.display = 'flex';
})


cancelNewsEvent.addEventListener('click', () => {
    newsEventModel.style.display = 'none';
    document.body.style.overflow = 'scroll';
})


settingsBtn.addEventListener('click', () => {
    settingsCard.style.display = 'block';
})

leftArrow.addEventListener('click', () => {
    staffCards.scrollBy({
        left: -200,
        behavior: 'smooth'
    })
})

rightArrow.addEventListener('click', () => {
    staffCards.scrollBy({
        left: 200,
        behavior: 'smooth'
    })
})