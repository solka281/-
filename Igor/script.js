document.addEventListener('DOMContentLoaded', function() {
    const scroller = document.querySelector('.photo-scroller');
    const scrollerItems = document.querySelectorAll('.scroller-item');
    const btnLeft = document.querySelector('.scroller-btn-left');
    const btnRight = document.querySelector('.scroller-btn-right');
    const dotsContainer = document.querySelector('.scroller-dots');
    
    // Если нет элементов - выходим
    if (scrollerItems.length === 0) return;
    
    // Количество точек = количество фото
    const totalItems = scrollerItems.length;
    
    // Создаем точки-индикаторы
    for (let i = 0; i < totalItems; i++) {
        const dot = document.createElement('div');
        dot.classList.add('scroller-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            scrollToItem(i);
            updateDots(i);
        });
        dotsContainer.appendChild(dot);
    }
    
    const dots = document.querySelectorAll('.scroller-dot');
    let currentIndex = 0;
    
    // Функция для прокрутки к определенному элементу
    function scrollToItem(index) {
        const itemWidth = scrollerItems[0].offsetWidth + 20; // + gap
        currentIndex = index;
        scroller.scrollTo({
            left: index * itemWidth,
            behavior: 'smooth'
        });
        updateDots(index);
    }
    
    // Функция для обновления активной точки
    function updateDots(activeIndex) {
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === activeIndex);
        });
        currentIndex = activeIndex;
    }
    
    // Функция для получения правильного индекса с зацикливанием
    function getNextIndex(current, direction) {
        if (direction === 'next') {
            return (current + 1) % totalItems;
        } else {
            return (current - 1 + totalItems) % totalItems;
        }
    }
    
    // Кнопка "Влево" - зацикленная
    btnLeft.addEventListener('click', () => {
        const nextIndex = getNextIndex(currentIndex, 'prev');
        scrollToItem(nextIndex);
    });
    
    // Кнопка "Вправо" - зацикленная
    btnRight.addEventListener('click', () => {
        const nextIndex = getNextIndex(currentIndex, 'next');
        scrollToItem(nextIndex);
    });
    
    // Обновление активной точки при скролле
    scroller.addEventListener('scroll', () => {
        const scrollLeft = scroller.scrollLeft;
        const itemWidth = scrollerItems[0].offsetWidth + 20;
        let newIndex = Math.round(scrollLeft / itemWidth);
        
        // Ограничиваем индекс в пределах количества элементов
        newIndex = Math.max(0, Math.min(newIndex, totalItems - 1));
        
        if (newIndex !== currentIndex) {
            updateDots(newIndex);
        }
    });
    
    // Автоматическая прокрутка с зацикливанием
    let autoScrollInterval;
    
    function startAutoScroll() {
        autoScrollInterval = setInterval(() => {
            const nextIndex = getNextIndex(currentIndex, 'next');
            scrollToItem(nextIndex);
        }, 4000); // Прокрутка каждые 4 секунды
    }
    
    function stopAutoScroll() {
        clearInterval(autoScrollInterval);
    }
    
    // Запуск автопрокрутки при загрузке
    startAutoScroll();
    
    // Остановка автопрокрутки при наведении
    scroller.addEventListener('mouseenter', stopAutoScroll);
    scroller.addEventListener('mouseleave', startAutoScroll);
    
    // Остановка автопрокрутки при взаимодействии с кнопками
    [btnLeft, btnRight].forEach(btn => {
        btn.addEventListener('mouseenter', stopAutoScroll);
        btn.addEventListener('mouseleave', startAutoScroll);
    });
    
    // Адаптация к изменению размера окна
    window.addEventListener('resize', () => {
        scrollToItem(currentIndex);
    });
});

// Дополнительные эффекты для карточек отзывов
document.addEventListener('DOMContentLoaded', function() {
    const reviewCards = document.querySelectorAll('.review-card');
    
    // Клик по карточке для выделения
    reviewCards.forEach(card => {
        card.addEventListener('click', function() {
            // Убираем активный класс у всех карточек
            reviewCards.forEach(c => c.classList.remove('active'));
            // Добавляем активный класс текущей карточке
            this.classList.add('active');
            
            // Плавная прокрутка к карточке (опционально)
            this.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        });
        
        // Эффект при наведении
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // Автоматическое переключение активной карточки (опционально)
    let currentActiveCard = 0;
    
    function rotateActiveCard() {
        reviewCards.forEach(card => card.classList.remove('active'));
        reviewCards[currentActiveCard].classList.add('active');
        
        // Прокручиваем к активной карточке
        reviewCards[currentActiveCard].scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
        
        currentActiveCard = (currentActiveCard + 1) % reviewCards.length;
    }
    
    // Раскомментируйте для автопереключения карточек
    // setInterval(rotateActiveCard, 5000);
});