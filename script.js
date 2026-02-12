const heartsContainer = document.getElementById('heartsContainer');

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);

if (document.getElementById('yesBtn')) {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    let resetTimeout;
    
    yesBtn.addEventListener('click', () => {
        window.location.href = 'page2.html';
    });
    
    noBtn.addEventListener('mouseenter', () => {
        const maxX = window.innerWidth - noBtn.offsetWidth - 20;
        const maxY = window.innerHeight - noBtn.offsetHeight - 20;
        
        const randomX = Math.max(20, Math.random() * maxX);
        const randomY = Math.max(20, Math.random() * maxY);
        
        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        noBtn.style.transition = 'all 0.3s ease';
        
        if (resetTimeout) {
            clearTimeout(resetTimeout);
        }
        
        resetTimeout = setTimeout(() => {
            noBtn.style.transition = 'all 0.3s ease';
            noBtn.style.position = 'relative';
            noBtn.style.left = '';
            noBtn.style.top = '';
        }, 2000);
    });
}

const pageNavigation = {
    'page2.html': 'page3.html',
    'page3.html': 'page4.html',
    'page4.html': 'page5.html',
    'page5.html': 'page6.html',
    'page6.html': 'page7.html',
    'page7.html': 'page8.html'
};

if (document.getElementById('nextBtn')) {
    const nextBtn = document.getElementById('nextBtn');
    const currentPage = window.location.pathname.split('/').pop();
    
    nextBtn.addEventListener('click', () => {
        const nextPage = pageNavigation[currentPage];
        if (nextPage) {
            window.location.href = nextPage;
        }
    });
}

const activityCards = document.querySelectorAll('.activity-card');
if (activityCards.length > 0) {
    const nextBtn = document.getElementById('nextBtn');
    
    activityCards.forEach(card => {
        card.addEventListener('click', () => {
            activityCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            nextBtn.style.display = 'block';
        });
    });
}

const pageBackNavigation = {
    'page2.html': 'index.html',
    'page3.html': 'page2.html',
    'page4.html': 'page3.html',
    'page5.html': 'page4.html',
    'page6.html': 'page5.html',
    'page7.html': 'page6.html',
    'page8.html': 'page7.html'
};

if (document.getElementById('backBtn')) {
    const backBtn = document.getElementById('backBtn');
    const currentPage = window.location.pathname.split('/').pop();
    
    backBtn.addEventListener('click', () => {
        const previousPage = pageBackNavigation[currentPage];
        if (previousPage) {
            window.location.href = previousPage;
        }
    });
}
