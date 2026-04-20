// script.js — Falcon Team интерактив

// Анимация курсора в логотипе (уже в CSS)

// Копирование PGP ключа
function copyPGP() {
    const pgpText = document.querySelector('.pgp-box pre').innerText;
    navigator.clipboard.writeText(pgpText).then(() => {
        alert('✅ PGP ключ скопирован в буфер обмена');
    }).catch(() => {
        alert('❌ Не удалось скопировать');
    });
}

// Загрузка статуса сервисов (имитация)
async function loadStatus() {
    const statusContainer = document.getElementById('status-list');
    if (!statusContainer) return;
    
    const services = [
        { name: 'Falcon Team API', status: 'online', uptime: '99.9%' },
        { name: 'OSINT Мониторинг', status: 'online', uptime: '99.5%' },
        { name: 'EPIEOS API', status: 'online', uptime: '98.7%' },
        { name: 'Truecaller API', status: 'online', uptime: '99.2%' },
        { name: 'Базы мошенников', status: 'online', uptime: '99.8%' },
        { name: 'Telegram-бот', status: 'online', uptime: '100%' }
    ];
    
    let html = '';
    services.forEach(s => {
        html += `
            <div class="service-status">
                <span>${s.name}</span>
                <span class="online">● ${s.status.toUpperCase()}</span>
                <span>Аптайм: ${s.uptime}</span>
            </div>
        `;
    });
    statusContainer.innerHTML = html;
}

// Установка команд для кнопок "скопировать команду"
document.querySelectorAll('.install-cmd').forEach(el => {
    el.addEventListener('click', (e) => {
        e.preventDefault();
        const cmd = el.textContent;
        navigator.clipboard.writeText(cmd).then(() => {
            alert(`✅ Скопировано: ${cmd}`);
        });
    });
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadStatus();
    console.log('🦅 Falcon Team — мы видим больше');
});