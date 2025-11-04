/**
 * Задание 1: Система Рейтинга Звезд (Манипуляция атрибутами)
 * Использует forEach для обработки всех звезд
 */

// 1. Получаем все контейнеры рейтинга (чтобы система работала независимо для каждого игрока)
const ratingSystems = document.querySelectorAll('.rating-system');

// 2. Используем forEach (Higher-Order Function) для итерации по всем контейнерам
ratingSystems.forEach(ratingSystem => {
    const stars = ratingSystem.querySelectorAll('.rating-star');
    
    // Получаем массив звезд для этого конкретного игрока
    const starsArray = Array.from(stars);

    // Добавляем обработчик клика на каждую звезду
    stars.forEach((star, clickedIndex) => {
        star.addEventListener('click', () => {
            // Вызываем функцию для установки рейтинга
            setRating(starsArray, clickedIndex);
            
            // Вывод для консоли (для отладки)
            console.log(`Игроку присвоен рейтинг: ${clickedIndex + 1} звезд.`);
        });

        // Добавляем обработчик наведения (для UX)
        star.addEventListener('mouseover', () => {
            highlightStars(starsArray, clickedIndex);
        });
        
        // Добавляем обработчик ухода мыши (восстановление состояния)
        ratingSystem.addEventListener('mouseleave', () => {
            // Восстанавливаем сохраненный рейтинг (если есть)
            const currentRating = ratingSystem.dataset.currentRating ? parseInt(ratingSystem.dataset.currentRating) : -1;
            highlightStars(starsArray, currentRating);
        });
    });
});

// Функция для подсветки звезд (логика)
function highlightStars(starsArray, index) {
    // Цикл forEach, for или map - все подходят, но forEach понятнее здесь
    starsArray.forEach((star, i) => {
        if (i <= index) {
            star.classList.add('selected'); // Делаем звезду желтой
        } else {
            star.classList.remove('selected'); // Делаем звезду серой
        }
    });
}

// Функция для установки и сохранения рейтинга
function setRating(starsArray, clickedIndex) {
    // Устанавливаем и подсвечиваем звезды
    highlightStars(starsArray, clickedIndex);
    
    // Сохраняем выбранный рейтинг в атрибуте data-
    starsArray[0].parentElement.dataset.currentRating = clickedIndex; 
}``