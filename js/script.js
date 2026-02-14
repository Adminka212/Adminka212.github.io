// Создание фоновых сердечек
function createHearts() {
    const heartsBg = document.getElementById('heartsBg');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘'];
    
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 30 + 10) + 'px';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heartsBg.appendChild(heart);
    }
}

// Открытие одной карточки
function revealCard(card) {
    const paragraph = card.querySelector('p');
    const lockIcon = card.querySelector('.lock-icon');
    
    if (!paragraph.classList.contains('revealed')) {
        paragraph.classList.add('revealed');
        lockIcon.textContent = '🔓';
        card.classList.add('revealed');
        
        // Показать финальное сообщение после открытия всех
        checkAllRevealed();
    }
}

// Проверка открытия всех карточек
function checkAllRevealed() {
    const cards = document.querySelectorAll('.card');
    const allRevealed = Array.from(cards).every(card => 
        card.querySelector('p').classList.contains('revealed')
    );
    
    if (allRevealed) {
        setTimeout(() => {
            document.getElementById('finalMessage').classList.add('revealed');
        }, 800);
    }
}

// Добавление обработчиков событий
function initEventListeners() {
    // Обработчик для каждой карточки
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            revealCard(this);
        });
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    createHearts();
    initEventListeners();
    
    console.log('❤️ Сайт-валентинка загружен! ❤️');
});