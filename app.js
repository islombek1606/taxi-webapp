const tg = window.Telegram.WebApp;
tg.expand();

// Tab switching logic
function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    document.getElementById(tabName + '-tab').classList.add('active');
    event.currentTarget.classList.add('active');

    if (tabName === 'map') {
        setTimeout(() => map.invalidateSize(), 200);
    }
}

// Initialize Map
const map = L.map('map').setView([41.2995, 69.2401], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

// Send Order to Bot
function sendOrder() {
    const from = document.getElementById('from_region').value;
    const to = document.getElementById('to_region').value;
    const price = document.getElementById('price').value;

    if (!price) {
        tg.showAlert("Iltimos, narxni kiriting!");
        return;
    }

    const data = {
        action: 'new_order',
        from: from,
        to: to,
        price: price
    };

    tg.sendData(JSON.stringify(data));
    tg.close(); // Close webapp after sending
}

// Set user info from Telegram
document.getElementById('user-name').innerText = tg.initDataUnsafe.user?.first_name || "Foydalanuvchi";
