// Инициализация Telegram WebApp
const tg = window.Telegram.WebApp;

// Сообщаем Телеграму, что приложение готово
tg.ready();

// Растягиваем приложение на весь экран
tg.expand();

// Элементы
const giftBox = document.getElementById('gift-box');
const giftScreen = document.getElementById('gift-screen');
const messageScreen = document.getElementById('message-screen');
const closeBtn = document.getElementById('close-btn');

// Настройка цветов под тему пользователя (если нужно менять динамически)
document.documentElement.style.setProperty('--tg-theme-bg-color', tg.backgroundColor || '#2b2b2b');
document.documentElement.style.setProperty('--tg-theme-text-color', tg.textColor || '#ffffff');

// Функция запуска конфетти
function fireConfetti() {
    var count = 200;
    var defaults = {
        origin: { y: 0.7 }
    };

    function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, {
            particleCount: Math.floor(count * particleRatio)
        }));
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
}

// Обработка клика по подарку
giftBox.addEventListener('click', () => {
    // 1. Анимация открытия
    giftBox.classList.add('open');
    
    // 2. Вибрация (Haptic Feedback)
    if (tg.HapticFeedback) {
        tg.HapticFeedback.impactOccurred('heavy');
    }

    // 3. Задержка перед показом сообщения
    setTimeout(() => {
        giftScreen.classList.add('hidden');
        messageScreen.classList.remove('hidden');
        
        // Запуск салюта
        fireConfetti();
        
        // Дополнительный залп через секунду
        setTimeout(fireConfetti, 1000);
    }, 800);
});

// Кнопка закрытия
closeBtn.addEventListener('click', () => {
    tg.close();
});
