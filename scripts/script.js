function scrollToDescription() {
    const descriptionContainer = document.getElementById('description-container');
    descriptionContainer.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', scrollToDescription);
    }
});
document.querySelector('.list-header').addEventListener('click', function() {
    const content = document.querySelector('.list-content');
    const arrow = document.querySelector('.arrow');
    
    content.classList.toggle('open');
    arrow.style.transform = content.classList.contains('open') ? 'rotate(90deg)' : 'rotate(0deg)';
  });