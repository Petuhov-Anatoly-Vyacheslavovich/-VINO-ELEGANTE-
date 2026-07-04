
    const Storage = {
      _data: {},
      get(key) {
        try { return localStorage.getItem(key); }
        catch (e) { return this._data[key] || null; }
      },
      set(key, value) {
        try { localStorage.setItem(key, value); }
        catch (e) { this._data[key] = value; }
      }
    };

    // ===== AGE VERIFICATION =====
    function confirmAge(isAdult) {
      if (isAdult) {
        document.getElementById('ageModal').classList.add('hidden');
        Storage.set('ageVerified', 'true');
      } else {
        document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;text-align:center;color:#d4af37;font-family:serif;"><div><h1 style="font-size:3rem;margin-bottom:20px;">🍷</h1><p style="font-size:1.2rem;">Доступ ограничен лицам старше 18 лет.</p></div></div>';
      }
    }
    if (Storage.get('ageVerified') === 'true') {
      document.getElementById('ageModal').classList.add('hidden');
    }

    // ===== NAV =====
    function setActive(el) {
      document.querySelectorAll('.nav-menu a').forEach(a => a.classList.remove('active'));
      el.classList.add('active');
    }

    // ===== WINE DATA =====
    const wines = [
      { id: 1, name: 'Château Margaux', type: 'red', typeName: 'Красное', origin: 'Бордо, Франция', country: 'france', year: 2018, price: 12500, image: 'assets/images/veins/red wine.png', description: 'Элегантное красное вино с сложным букетом черных ягод, табака и специй. Бархатистые танины и долгое послевкусие.', characteristics: { 'Сорт винограда': 'Каберне Совиньон, Мерло', 'Крепость': '13.5%', 'Объем': '750 мл', 'Температура подачи': '16-18°C' } },
      { id: 2, name: 'Château de Lys', type: 'white', typeName: 'Белое', origin: 'Бургундия, Франция', country: 'france', year: 2020, price: 8900, image: 'assets/images/veins/white wine.webp', description: 'Свежее белое вино с нотами цитрусовых, зеленых яблок и минералов. Идеальный баланс кислотности и фруктовой сладости.', characteristics: { 'Сорт винограда': 'Шардоне', 'Крепость': '12.5%', 'Объем': '750 мл', 'Температура подачи': '10-12°C' } },
      { id: 3, name: 'Barolo Riserva', type: 'red', typeName: 'Красное', origin: 'Пьемонт, Италия', country: 'italy', year: 2016, price: 15800, image: 'assets/images/veins/red wine-2.png', description: 'Мощное и благородное вино с ароматами роз, вишни и трюфелей. Структурированное с firm танинами, которые смягчаются с возрастом.', characteristics: { 'Сорт винограда': 'Неббиоло', 'Крепость': '14%', 'Объем': '750 мл', 'Температура подачи': '18-20°C' } },
      { id: 4, name: 'Riesling Trocken', type: 'white', typeName: 'Белое', origin: 'Мозель, Германия', country: 'germany', year: 2019, price: 6500, image: 'assets/images/veins/white wine.webp', description: 'Сухое белое вино с яркой кислотностью и ароматами персика, абрикоса и цветов. Минеральное послевкусие.', characteristics: { 'Сорт винограда': 'Рислинг', 'Крепость': '11.5%', 'Объем': '750 мл', 'Температура подачи': '8-10°C' } },
      { id: 5, name: 'Chianti Classico', type: 'red', typeName: 'Красное', origin: 'Тоскана, Италия', country: 'italy', year: 2019, price: 7200, image: 'assets/images/veins/red wine.png', description: 'Классическое итальянское вино с ароматами вишни, трав и специй. Среднетелое с приятной кислотностью.', characteristics: { 'Сорт винограда': 'Санджовезе', 'Крепость': '13%', 'Объем': '750 мл', 'Температура подачи': '16-18°C' } },
      { id: 6, name: 'Prosecco Superiore', type: 'sparkling', typeName: 'Игристое', origin: 'Венето, Италия', country: 'italy', year: 2021, price: 5400, image: 'assets/images/veins/white wine.webp', description: 'Легкое игристое вино с тонким муссом и ароматами зеленых яблок, груш и цветов. Освежающее и элегантное.', characteristics: { 'Сорт винограда': 'Глера', 'Крепость': '11%', 'Объем': '750 мл', 'Температура подачи': '6-8°C' } },
      { id: 7, name: 'Rioja Reserva', type: 'red', typeName: 'Красное', origin: 'Риоха, Испания', country: 'spain', year: 2017, price: 9800, image: 'assets/images/veins/red wine-2.png', description: 'Выдержанное красное вино с kompleksным букетом ванили, кожи и красных фруктов. Мягкие танины и долгое послевкусие.', characteristics: { 'Сорт винограда': 'Темпранильо', 'Крепость': '13.5%', 'Объем': '750 мл', 'Температура подачи': '16-18°C' } },
      { id: 8, name: 'Sancerre Blanc', type: 'white', typeName: 'Белое', origin: 'Долина Луары, Франция', country: 'france', year: 2021, price: 7800, image: 'assets/images/veins/white wine.webp', description: 'Минеральное белое вино с яркими ароматами цитрусовых, крыжовника и свежескошенной травы. Хрустящая кислотность.', characteristics: { 'Сорт винограда': 'Совиньон Блан', 'Крепость': '12.5%', 'Объем': '750 мл', 'Температура подачи': '10-12°C' } }
    ];

    // ===== CART & WISHLIST =====
    let cart = [];
    let wishlist = [];
    let promoDiscount = 0;

    try {
      const savedCart = Storage.get('wineCart');
      if (savedCart) cart = JSON.parse(savedCart);
      const savedWishlist = Storage.get('wineWishlist');
      if (savedWishlist) wishlist = JSON.parse(savedWishlist);
    } catch (e) { cart = []; wishlist = []; }

    function saveCart() {
      Storage.set('wineCart', JSON.stringify(cart));
    }

    function saveWishlist() {
      Storage.set('wineWishlist', JSON.stringify(wishlist));
    }

    function toggleCart() {
      document.getElementById('cartPanel').classList.toggle('open');
      document.getElementById('wishlistPanel').classList.remove('open');
      document.getElementById('overlay').classList.toggle('show');
    }

    function toggleWishlist() {
      document.getElementById('wishlistPanel').classList.toggle('open');
      document.getElementById('cartPanel').classList.remove('open');
      document.getElementById('overlay').classList.toggle('show');
    }

    function closeAllPanels() {
      document.getElementById('cartPanel').classList.remove('open');
      document.getElementById('wishlistPanel').classList.remove('open');
      document.getElementById('overlay').classList.remove('show');
    }

    function addToCart(name, price, btn) {
      const existing = cart.find(item => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1, id: Date.now() + Math.random() });
      }
      saveCart();
      renderCart();
      showNotification('«' + name + '» добавлено в корзину 🛒');

      if (btn) {
        btn.textContent = '✓ Добавлено';
        btn.classList.add('added');
        setTimeout(() => {
          btn.textContent = 'В корзину';
          btn.classList.remove('added');
        }, 2000);
      }

      const badge = document.getElementById('cartBadge');
      badge.classList.remove('cart-pop');
      void badge.offsetWidth;
      badge.classList.add('cart-pop');
    }

    function removeFromCart(id) {
      cart = cart.filter(item => item.id !== id);
      saveCart();
      renderCart();
    }

    function changeQty(id, delta) {
      const item = cart.find(i => i.id === id);
      if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
          removeFromCart(id);
        } else {
          saveCart();
          renderCart();
        }
      }
    }

    function renderCart() {
      const badge = document.getElementById('cartBadge');
      const container = document.getElementById('cartItemsContainer');
      const cartEmpty = document.getElementById('cartEmpty');
      const cartTotal = document.getElementById('cartTotal');
      const totalPrice = document.getElementById('totalPrice');
      const checkoutBtn = document.getElementById('checkoutBtn');
      const promoSection = document.getElementById('promoSection');

      const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
      badge.textContent = totalItems;
      badge.classList.toggle('hidden', totalItems === 0);

      const oldItems = container.querySelectorAll('.cart-item');
      oldItems.forEach(el => el.remove());

      if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartTotal.style.display = 'none';
        checkoutBtn.style.display = 'none';
        promoSection.style.display = 'none';
      } else {
        cartEmpty.style.display = 'none';
        cartTotal.style.display = 'flex';
        checkoutBtn.style.display = 'block';
        promoSection.style.display = 'block';

        cart.forEach(item => {
          const div = document.createElement('div');
          div.className = 'cart-item';
          div.innerHTML =
            '<div class="cart-item-info">' +
            '<h4>' + item.name + '</h4>' +
            '<p>' + item.price.toLocaleString() + ' ₽</p>' +
            '</div>' +
            '<div class="cart-item-controls">' +
            '<button class="qty-btn" onclick="changeQty(' + item.id + ',-1)">−</button>' +
            '<span class="cart-item-qty">' + item.qty + '</span>' +
            '<button class="qty-btn" onclick="changeQty(' + item.id + ',1)">+</button>' +
            '</div>' +
            '<button class="remove-btn" onclick="removeFromCart(' + item.id + ')">✕</button>';
          container.appendChild(div);
        });

        let total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        if (promoDiscount > 0) {
          total = total * (1 - promoDiscount / 100);
        }
        totalPrice.textContent = Math.round(total).toLocaleString() + ' ₽';
      }
    }

    function applyPromo() {
      const code = document.getElementById('promoInput').value.trim().toUpperCase();
      const promoCodes = {
        'WINE10': 10,
        'WINE15': 15,
        'WINE20': 20,
        'VIP': 25
      };

      if (promoCodes[code]) {
        promoDiscount = promoCodes[code];
        renderCart();
        showNotification('Промокод применен! Скидка ' + promoDiscount + '% 🎉');
      } else {
        showNotification('Неверный промокод ⚠️');
      }
    }

    function checkout() {
      if (cart.length === 0) return;
      const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      const count = cart.reduce((sum, item) => sum + item.qty, 0);
      showNotification('Заказ на ' + count + ' бут. (' + Math.round(total * (1 - promoDiscount / 100)).toLocaleString() + ' ₽) оформлен! ✅');
      cart = [];
      promoDiscount = 0;
      saveCart();
      renderCart();
      toggleCart();
    }

    // ===== WISHLIST =====
    function toggleWishlistItem(wineId, btn) {
      const wine = wines.find(w => w.id === wineId);
      const existingIndex = wishlist.findIndex(item => item.id === wineId);

      if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        btn.classList.remove('active');
        btn.innerHTML = '🤍';
        showNotification('«' + wine.name + '» удалено из избранного');
      } else {
        wishlist.push({ id: wine.id, name: wine.name, price: wine.price, image: wine.image });
        btn.classList.add('active');
        btn.innerHTML = '❤️';
        showNotification('«' + wine.name + '» добавлено в избранное ❤️');
      }

      saveWishlist();
      renderWishlist();
    }

    function removeFromWishlist(id) {
      wishlist = wishlist.filter(item => item.id !== id);
      saveWishlist();
      renderWishlist();
      renderWines();
    }

    function renderWishlist() {
      const badge = document.getElementById('wishlistBadge');
      const container = document.getElementById('wishlistItemsContainer');
      const wishlistEmpty = document.getElementById('wishlistEmpty');
      const checkoutBtn = document.getElementById('wishlistCheckoutBtn');

      badge.textContent = wishlist.length;
      badge.classList.toggle('hidden', wishlist.length === 0);

      const oldItems = container.querySelectorAll('.wishlist-item');
      oldItems.forEach(el => el.remove());

      if (wishlist.length === 0) {
        wishlistEmpty.style.display = 'block';
        checkoutBtn.style.display = 'none';
      } else {
        wishlistEmpty.style.display = 'none';
        checkoutBtn.style.display = 'block';

        wishlist.forEach(item => {
          const div = document.createElement('div');
          div.className = 'wishlist-item';
          div.innerHTML =
            '<div class="wishlist-item-info">' +
            '<h4>' + item.name + '</h4>' +
            '<p>' + item.price.toLocaleString() + ' ₽</p>' +
            '</div>' +
            '<button class="remove-btn" onclick="removeFromWishlist(' + item.id + ')">✕</button>';
          container.appendChild(div);
        });
      }
    }

    function moveAllToCart() {
      wishlist.forEach(item => {
        addToCart(item.name, item.price);
      });
      wishlist = [];
      saveWishlist();
      renderWishlist();
      renderWines();
      toggleWishlist();
      showNotification('Все товары перемещены в корзину 🛒');
    }

    // ===== PRODUCT MODAL =====
    function openProductModal(wineId) {
      const wine = wines.find(w => w.id === wineId);
      const modal = document.getElementById('productModal');
      const modalBody = document.getElementById('modalBody');

      modalBody.innerHTML =
        '<div class="modal-image">' +
        '<img src="' + wine.image + '" alt="' + wine.name + '">' +
        '</div>' +
        '<div class="modal-info">' +
        '<div class="wine-type">' + wine.typeName + '</div>' +
        '<h2>' + wine.name + '</h2>' +
        '<div class="wine-origin">' + wine.origin + ' • ' + wine.year + '</div>' +
        '<p class="modal-description">' + wine.description + '</p>' +
        '<div class="modal-characteristics">' +
        Object.entries(wine.characteristics).map(([key, value]) =>
          '<div class="characteristic">' +
          '<div class="characteristic-label">' + key + '</div>' +
          '<div class="characteristic-value">' + value + '</div>' +
          '</div>'
        ).join('') +
        '</div>' +
        '<div class="modal-price">' + wine.price.toLocaleString() + ' ₽</div>' +
        '<div class="modal-actions">' +
        '<button class="modal-btn" onclick="addToCart(\'' + wine.name + '\', ' + wine.price + '); closeProductModal();">В корзину</button>' +
        '<button class="modal-btn secondary" onclick="closeProductModal()">Закрыть</button>' +
        '</div>' +
        '</div>';

      modal.classList.add('active');
    }

    function closeProductModal() {
      document.getElementById('productModal').classList.remove('active');
    }

    // ===== RENDER WINES =====
    function renderWines() {
      const grid = document.getElementById('collectionGrid');
      const searchQuery = document.getElementById('searchInput').value.toLowerCase();
      const typeFilter = document.getElementById('typeFilter').value;
      const countryFilter = document.getElementById('countryFilter').value;
      const sortFilter = document.getElementById('sortFilter').value;

      let filteredWines = wines.filter(wine => {
        const matchesSearch = wine.name.toLowerCase().includes(searchQuery) || wine.origin.toLowerCase().includes(searchQuery);
        const matchesType = typeFilter === 'all' || wine.type === typeFilter;
        const matchesCountry = countryFilter === 'all' || wine.country === countryFilter;
        return matchesSearch && matchesType && matchesCountry;
      });

      if (sortFilter === 'price-asc') {
        filteredWines.sort((a, b) => a.price - b.price);
      } else if (sortFilter === 'price-desc') {
        filteredWines.sort((a, b) => b.price - a.price);
      } else if (sortFilter === 'name') {
        filteredWines.sort((a, b) => a.name.localeCompare(b.name));
      }

      grid.innerHTML = filteredWines.map(wine => {
        const isInWishlist = wishlist.some(item => item.id === wine.id);
        return '<div class="wine-card reveal visible">' +
          '<button class="wishlist-btn ' + (isInWishlist ? 'active' : '') + '" onclick="toggleWishlistItem(' + wine.id + ', this)">' +
          (isInWishlist ? '❤️' : '🤍') +
          '</button>' +
          '<img src="' + wine.image + '" class="wine-card-img" onclick="openProductModal(' + wine.id + ')">' +
          '<span class="wine-type">' + wine.typeName + '</span>' +
          '<h3>' + wine.name + '</h3>' +
          '<p class="wine-origin">' + wine.origin + ' • ' + wine.year + '</p>' +
          '<p class="wine-price">' + wine.price.toLocaleString() + ' ₽</p>' +
          '<div class="card-actions">' +
          '<button class="add-to-cart-btn" onclick="addToCart(\'' + wine.name + '\', ' + wine.price + ', this)">В корзину</button>' +
          '<button class="details-btn" onclick="openProductModal(' + wine.id + ')">Подробнее</button>' +
          '</div>' +
          '</div>';
      }).join('');
    }

    function filterWines() {
      renderWines();
    }

    function scrollToCollection() {
      document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
    }

    // ===== NOTIFICATION =====
    function showNotification(message) {
      const notif = document.getElementById('notification');
      notif.textContent = message;
      notif.classList.add('show');
      setTimeout(() => notif.classList.remove('show'), 3000);
    }

    // ===== FORM =====
    function submitForm(e) {
      e.preventDefault();
      showNotification('Сообщение отправлено! ✉️');
      e.target.reset();
    }

    // ===== DISCUSSIONS =====
    const defaultDiscussions = [
      { name: 'Александр В.', topic: 'Красное вино', message: 'Недавно попробовал Château Margaux 2018 — невероятное сочетание танинов и фруктовых нот. Рекомендую подавать при 16-18°C.', date: '15 ноября 2024', likes: 12, liked: false },
      { name: 'Мария К.', topic: 'Гастропары', message: 'Какое вино лучше всего подойдёт к утке по-пекински? Пробовала рислинг — неплохо, но кажется нужно что-то более насыщенное.', date: '12 ноября 2024', likes: 7, liked: false },
      { name: 'Дмитрий Л.', topic: 'Хранение', message: 'Подскажите, как правильно хранить шампанское дома? Есть ли разница между горизонтальным и вертикальным хранением?', date: '10 ноября 2024', likes: 5, liked: false }
    ];

    let discussions = [];
    try {
      const saved = Storage.get('wineDiscussions');
      discussions = saved ? JSON.parse(saved) : defaultDiscussions;
    } catch (e) { discussions = defaultDiscussions; }

    function saveDiscussions() {
      Storage.set('wineDiscussions', JSON.stringify(discussions));
    }

    function renderDiscussions() {
      const list = document.getElementById('discussionList');
      if (!list) return;
      if (discussions.length === 0) {
        list.innerHTML = '<div style="text-align:center;padding:40px;color:rgba(212,175,55,0.5);font-style:italic;">Пока нет обсуждений. Будьте первым!</div>';
        return;
      }
      list.innerHTML = discussions.map((d, i) =>
        '<div class="discussion-item">' +
        '<div class="discussion-item-header">' +
        '<div class="discussion-item-author">' +
        '<div class="discussion-avatar">' + d.name.charAt(0) + '</div>' +
        '<div><div class="discussion-item-name">' + d.name + '</div>' +
        '<div class="discussion-item-date">' + d.date + '</div></div>' +
        '</div>' +
        '</div>' +
        '<span class="discussion-item-topic">' + d.topic + '</span>' +
        '<p class="discussion-item-text">' + d.message + '</p>' +
        '<div class="discussion-item-actions">' +
        '<button class="discussion-action-btn ' + (d.liked ? 'liked' : '') + '" onclick="toggleLike(' + i + ')">' +
        (d.liked ? '❤️' : '🤍') + ' <span>' + d.likes + '</span>' +
        '</button>' +
        '<button class="discussion-action-btn" onclick="replyTo(\'' + d.name + '\')">↩ Ответить</button>' +
        '</div>' +
        '</div>'
      ).join('');
    }

    function addDiscussion() {
      const name = document.getElementById('discName').value.trim();
      const topic = document.getElementById('discTopic').value;
      const message = document.getElementById('discMessage').value.trim();
      if (!name || !message) {
        showNotification('Заполните имя и сообщение ⚠️');
        return;
      }
      const now = new Date();
      const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
      discussions.unshift({
        name, topic, message,
        date: now.getDate() + ' ' + months[now.getMonth()] + ' ' + now.getFullYear(),
        likes: 0, liked: false
      });
      saveDiscussions();
      renderDiscussions();
      document.getElementById('discName').value = '';
      document.getElementById('discMessage').value = '';
      showNotification('Сообщение опубликовано! 💬');
    }

    function toggleLike(index) {
      discussions[index].liked = !discussions[index].liked;
      discussions[index].likes += discussions[index].liked ? 1 : -1;
      saveDiscussions();
      renderDiscussions();
    }

    function replyTo(name) {
      document.getElementById('discMessage').value = name + ', ';
      document.getElementById('discName').focus();
      document.getElementById('discussion').scrollIntoView({ behavior: 'smooth' });
    }

    // ===== SCROLL REVEAL =====
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // ===== ACTIVE NAV ON SCROLL =====
    window.addEventListener('scroll', () => {
      let current = '';
      document.querySelectorAll('.section').forEach(section => {
        if (window.scrollY >= section.offsetTop - 200) {
          current = section.getAttribute('id');
        }
      });
      document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
      });
    });

    // ===== INIT =====
    document.addEventListener('DOMContentLoaded', function () {
      renderWines();
      renderCart();
      renderWishlist();
      renderDiscussions();
    });
