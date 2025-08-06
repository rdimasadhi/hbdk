document.addEventListener('DOMContentLoaded', () => {
    const heart = document.querySelector('.heart');
    
    heart.addEventListener('click', () => {
        document.body.style.animation = 'fadeOut 1s forwards';
        
        setTimeout(() => {
            window.location.href = 'main.html';
        }, 1000);
    });
});