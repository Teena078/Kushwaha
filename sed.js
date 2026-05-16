const CATEGORIES = [
    {name:'Pizza',count:'320+ places',img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&auto=format&fit=crop'},
    {name:'Burgers',count:'180+ places',img:'https://images.unsplash.com/photo-1550317138-10000687a72b?w=200&auto=format&fit=crop'},
    {name:'Biryani',count:'420+ places',img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&auto=format&fit=crop'},
    {name:'Sushi',count:'90+ places',img:'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200&auto=format&fit=crop'},
    {name:'Desserts',count:'260+ places',img:'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=200&auto=format&fit=crop'},
    {name:'Chinese',count:'200+ places',img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=200&auto=format&fit=crop'},
    {name:'Healthy',count:'140+ places',img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&auto=format&fit=crop'},
    {name:'Pasta',count:'110+ places',img:'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=200&auto=format&fit=crop'},
    {name:'Tacos',count:'75+ places',img:'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=200&auto=format&fit=crop'},
    {name:'Seafood',count:'130+ places',img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&auto=format&fit=crop'},
  ];

  const RESTAURANTS = [
    {id:1,name:'Spice Garden',cuisine:'North Indian • Mughlai',cat:'Indian',rating:'4.6',time:'25-30 min',cost:'₹350 for two',img:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop',badge:'Trending',offer:'20% OFF upto ₹100',fav:false},
    {id:2,name:'Burger Republic',cuisine:'American • Fast Food',cat:'Fast Food',rating:'4.4',time:'20-25 min',cost:'₹250 for two',img:'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&auto=format&fit=crop',badge:'Popular',offer:'Free delivery',fav:false},
    {id:3,name:'The Pasta House',cuisine:'Italian • Pizza',cat:'Italian',rating:'4.7',time:'30-35 min',cost:'₹450 for two',img:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop',badge:'New',offer:'30% OFF upto ₹120',fav:false},
    {id:4,name:'Dragon Palace',cuisine:'Chinese • Pan Asian',cat:'Chinese',rating:'4.3',time:'35-40 min',cost:'₹400 for two',img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop',badge:'',offer:'Buy 2 Get 1 Free',fav:false},
    {id:5,name:'Sweet Tooth Bakery',cuisine:'Desserts • Bakery • Cafe',cat:'Desserts',rating:'4.8',time:'15-20 min',cost:'₹200 for two',img:'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&auto=format&fit=crop',badge:'Top Rated',offer:'Free dessert on ₹300+',fav:false},
    {id:6,name:'Green Bowl',cuisine:'Healthy • Salads • Wraps',cat:'Healthy',rating:'4.5',time:'25-30 min',cost:'₹300 for two',img:'https://images.unsplash.com/photo-1540914124281-342587941389?w=600&auto=format&fit=crop',badge:'',offer:'10% Cashback',fav:false},
    {id:7,name:'Taco Fiesta',cuisine:'Mexican • Tex-Mex',cat:'Fast Food',rating:'4.2',time:'30-35 min',cost:'₹350 for two',img:'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&auto=format&fit=crop',badge:'',offer:'Free nachos',fav:false},
    {id:8,name:'Sushi Zen',cuisine:'Japanese • Sushi',cat:'Chinese',rating:'4.9',time:'40-45 min',cost:'₹800 for two',img:'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&auto=format&fit=crop',badge:'Premium',offer:'15% OFF on first order',fav:false},
    {id:9,name:'Biryani Baadshah',cuisine:'Hyderabadi • Biryani • Kebabs',cat:'Indian',rating:'4.6',time:'30-35 min',cost:'₹300 for two',img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop',badge:'Bestseller',offer:'₹50 OFF on ₹299+',fav:false},
  ];

  const FOOD_ITEMS = [
    {id:101,name:'Pepperoni Pizza',rest:'The Pasta House',price:'₹399',rating:'4.7',veg:false,img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&auto=format&fit=crop'},
    {id:102,name:'Truffle Mushroom Burger',rest:'Burger Republic',price:'₹249',rating:'4.5',veg:true,img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop'},
    {id:103,name:'Chicken Biryani',rest:'Biryani Baadshah',price:'₹199',rating:'4.8',veg:false,img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&auto=format&fit=crop'},
    {id:104,name:'Dragon Roll Sushi',rest:'Sushi Zen',price:'₹499',rating:'4.9',veg:false,img:'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&auto=format&fit=crop'},
    {id:105,name:'Belgian Chocolate Cake',rest:'Sweet Tooth Bakery',price:'₹179',rating:'4.8',veg:true,img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&auto=format&fit=crop'},
    {id:106,name:'Kung Pao Chicken',rest:'Dragon Palace',price:'₹269',rating:'4.3',veg:false,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&auto=format&fit=crop'},
    {id:107,name:'Avocado Buddha Bowl',rest:'Green Bowl',price:'₹299',rating:'4.6',veg:true,img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&auto=format&fit=crop'},
    {id:108,name:'Paneer Butter Masala',rest:'Spice Garden',price:'₹249',rating:'4.5',veg:true,img:'https://images.unsplash.com/photo-1631452180539-96aca7d48617?w=400&auto=format&fit=crop'},
  ];

  const OFFERS_DATA = [
    {color:'red',icon:'fa-percent',tag:'Limited Time',title:'Flat 40% OFF',desc:'On your first 5 orders. No min order value.',code:'RUSH40'},
    {color:'purple',icon:'fa-truck',tag:'Weekend Special',title:'Free Delivery',desc:'On all orders above ₹149 this weekend.',code:'FREEDEL'},
    {color:'blue',icon:'fa-crown',tag:'Gold Members',title:'Extra 20% Cashback',desc:'Gold members get extra cashback every order.',code:'GOLD20'},
    {color:'gold',icon:'fa-star',tag:'New User',title:'₹100 OFF',desc:'Welcome offer for new registrations only.',code:'NEWBIE'},
    {color:'green',icon:'fa-leaf',tag:'Healthy Meals',title:'Buy 1 Get 1',desc:'On all green meals and healthy bowls.',code:'BOGO'},
    {color:'pink',icon:'fa-gift',tag:'Birthday Month',title:'Free Dessert',desc:'Celebrate with a free dessert on us!',code:'BDAY'},
  ];

  const TESTIMONIALS = [
    {name:'Priya Kapoor',role:'Food Blogger, Mumbai',text:'FlavourRush has completely changed how I eat. The app is beautiful, delivery is always on time, and the food quality is consistently amazing. 10/10!',rating:5,img:'https://images.unsplash.com/photo-1494790108755-2616b21d7b41?w=100&auto=format&fit=crop'},
    {name:'Arjun Mehta',role:'Software Engineer, Bengaluru',text:'I order 4-5 times a week through this app. The variety is insane and the delivery partners are always polite. Best food app I\'ve ever used.',rating:5,img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop'},
    {name:'Sneha Iyer',role:'Marketing Manager, Delhi',text:'The offers are absolutely unbeatable and the real-time tracking feature gives so much peace of mind. I recommend this to everyone at my office!',rating:5,img:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop'},
    {name:'Rohit Agarwal',role:'Chef & Restaurateur',text:'As a restaurant partner, FlavourRush has doubled my reach. Their dashboard is intuitive and the customer support is brilliant. Truly a game-changer.',rating:5,img:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop'},
    {name:'Divya Nair',role:'Student, Pune',text:'The student discount program saved me so much money! Plus the food always arrives hot and fresh. The packaging is eco-friendly which I appreciate a lot.',rating:5,img:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop'},
    {name:'Karan Singh',role:'Gym Owner, Hyderabad',text:'Love the healthy food options—great variety for my fitness goals. The nutritional info feature in the app is a great touch. Keep it up!',rating:5,img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop'},
  ];

  const HERO_CARDS = [
    {name:'Spice Garden',sub:'North Indian',rating:'4.6',img:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&auto=format&fit=crop',large:true},
    {name:'Burger Republic',sub:'American',rating:'4.4',img:'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&auto=format&fit=crop'},
    {name:'Sweet Tooth',sub:'Desserts',rating:'4.8',img:'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=400&auto=format&fit=crop'},
  ];

  const DASH_ORDERS = [
    {name:'Pepperoni Pizza',rest:'The Pasta House',status:'delivered',price:'₹399',img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&auto=format&fit=crop'},
    {name:'Chicken Biryani',rest:'Biryani Baadshah',status:'transit',price:'₹199',img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&auto=format&fit=crop'},
    {name:'Dragon Roll Sushi',rest:'Sushi Zen',status:'delivered',price:'₹499',img:'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200&auto=format&fit=crop'},
    {name:'Truffle Burger',rest:'Burger Republic',status:'delivered',price:'₹249',img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&auto=format&fit=crop'},
  ];

  const DASH_FAVS = [
    {name:'Pepperoni Pizza',price:'₹399',img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&auto=format&fit=crop'},
    {name:'Chocolate Cake',price:'₹179',img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&auto=format&fit=crop'},
    {name:'Biryani',price:'₹199',img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&auto=format&fit=crop'},
    {name:'Sushi Platter',price:'₹499',img:'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&auto=format&fit=crop'},
    {name:'Buddha Bowl',price:'₹299',img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&auto=format&fit=crop'},
  ];

  /* =========================================================
     CART STATE
  ========================================================= */
  let cart = {};  // {itemId: {item, qty}}

  function addToCart(id) {
    const item = FOOD_ITEMS.find(f => f.id === id);
    if (!item) return;
    if (cart[id]) { cart[id].qty++; }
    else { cart[id] = { item, qty: 1 }; }
    updateCartUI();
    renderFoodGrid();
    showToast(`Added ${item.name} to cart!`, 'success');
  }

  function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id].qty += delta;
    if (cart[id].qty <= 0) delete cart[id];
    updateCartUI();
    renderFoodGrid();
  }

  function updateCartUI() {
    const total = Object.values(cart).reduce((s, c) => s + c.qty, 0);
    const price = Object.values(cart).reduce((s, c) => {
      const n = parseInt(c.item.price.replace(/[^\d]/g,''));
      return s + n * c.qty;
    }, 0);
    const fab = document.getElementById('cart-fab');
    document.getElementById('cart-label').textContent = `${total} item${total!==1?'s':''} • ₹${price}`;
    document.getElementById('cart-count').textContent = total;
    fab.classList.toggle('show', total > 0);
  }

  function showCart() {
    if (!Object.keys(cart).length) return;
    const items = Object.values(cart).map(c => `${c.qty}x ${c.item.name}`).join(', ');
    showToast(`Cart: ${items}`, 'success');
  }

  /* =========================================================
     RENDER FUNCTIONS
  ========================================================= */
  function renderHeroCards() {
    const el = document.getElementById('hero-cards');
    if (!el) return;
    el.innerHTML = HERO_CARDS.map(c => `
      <div class="hero-card${c.large?' large':''}">
        <img src="${c.img}" alt="${c.name}" loading="lazy" />
        <div class="hero-card-body">
          <div class="hero-card-name">${c.name}</div>
          <div class="hero-card-sub">${c.sub}</div>
          <div class="hero-card-rating"><i class="fas fa-star"></i> ${c.rating}</div>
        </div>
      </div>`).join('');
  }

  function renderCategories() {
    document.getElementById('cat-grid').innerHTML = CATEGORIES.map(c => `
      <div class="cat-card reveal" onclick="filterByTag('${c.name}')">
        <div class="cat-icon"><img src="${c.img}" alt="${c.name}" loading="lazy" /></div>
        <div class="cat-name">${c.name}</div>
        <div class="cat-count">${c.count}</div>
      </div>`).join('');
  }

  let currentFilter = 'all';
  function renderRestaurants(filter) {
    currentFilter = filter || currentFilter;
    const list = currentFilter === 'all' ? RESTAURANTS : RESTAURANTS.filter(r => r.cat === currentFilter);
    document.getElementById('rest-grid').innerHTML = list.map(r => `
      <div class="rest-card reveal" id="rest-${r.id}">
        <div class="rest-img-wrap">
          <img src="${r.img}" alt="${r.name}" loading="lazy" />
          ${r.badge ? `<div class="rest-badge">${r.badge}</div>` : ''}
          <button class="rest-fav${r.fav?' active':''}" onclick="toggleFav(${r.id})" id="fav-${r.id}">
            <i class="fa${r.fav?'s':'r'} fa-heart"></i>
          </button>
        </div>
        <div class="rest-body">
          <div class="rest-name">${r.name}</div>
          <div class="rest-cuisine">${r.cuisine}</div>
          <div class="rest-meta">
            <div class="rest-rating"><i class="fas fa-star" style="font-size:.75rem"></i> ${r.rating}</div>
            <div class="rest-meta-item"><i class="fas fa-clock"></i> ${r.time}</div>
            <div class="rest-meta-item"><i class="fas fa-rupee-sign"></i> ${r.cost}</div>
          </div>
          ${r.offer ? `<div class="rest-offer-tag"><i class="fas fa-tag"></i> ${r.offer}</div>` : ''}
        </div>
      </div>`).join('');
    observeReveal();
  }

  function renderFoodGrid() {
    document.getElementById('food-grid').innerHTML = FOOD_ITEMS.map(f => {
      const inCart = cart[f.id];
      const qty = inCart ? inCart.qty : 0;
      return `
      <div class="food-card reveal">
        <div class="food-img-wrap">
          <div class="food-veg-badge${!f.veg?' nonveg':''}">
            <i class="fas fa-circle" style="font-size:8px"></i>
          </div>
          <img src="${f.img}" alt="${f.name}" loading="lazy" />
        </div>
        <div class="food-body">
          <div class="food-name">${f.name}</div>
          <div class="food-rest"><i class="fas fa-store" style="font-size:.7rem"></i> ${f.rest}</div>
          <div class="food-bottom">
            <div>
              <div class="food-price">${f.price}</div>
              <div class="food-rating"><i class="fas fa-star"></i> ${f.rating}</div>
            </div>
            ${qty > 0
              ? `<div class="food-cart-control">
                   <button onclick="changeQty(${f.id},-1)">−</button>
                   <span>${qty}</span>
                   <button onclick="changeQty(${f.id},1)">+</button>
                 </div>`
              : `<button class="food-add-btn" onclick="addToCart(${f.id})"><i class="fas fa-plus"></i></button>`
            }
          </div>
        </div>
      </div>`;
    }).join('');
    observeReveal();
  }

  function renderOffers() {
    document.getElementById('offers-grid').innerHTML = OFFERS_DATA.map(o => `
      <div class="offer-card ${o.color} reveal" onclick="copyCode('${o.code}')">
        <div class="offer-icon"><i class="fas ${o.icon}"></i></div>
        <div class="offer-body">
          <div class="offer-tag">${o.tag}</div>
          <div class="offer-title">${o.title}</div>
          <div class="offer-desc">${o.desc}</div>
          <span class="offer-code">USE: ${o.code}</span>
        </div>
      </div>`).join('');
    observeReveal();
  }

  function renderTestimonials() {
    document.getElementById('test-grid').innerHTML = TESTIMONIALS.map(t => `
      <div class="test-card reveal">
        <div class="test-quote">"</div>
        <div class="test-stars">${'<i class="fas fa-star"></i>'.repeat(t.rating)}</div>
        <p class="test-text">"${t.text}"</p>
        <div class="test-author">
          <div class="test-avatar"><img src="${t.img}" alt="${t.name}" loading="lazy" /></div>
          <div>
            <div class="test-name">${t.name}</div>
            <div class="test-role">${t.role}</div>
          </div>
        </div>
      </div>`).join('');
    observeReveal();
  }

  function renderDashboard() {
    document.getElementById('dash-orders').innerHTML = DASH_ORDERS.map(o => `
      <div class="dash-order-card">
        <div class="dash-order-img"><img src="${o.img}" alt="${o.name}" loading="lazy" /></div>
        <div class="dash-order-info">
          <div class="dash-order-name">${o.name}</div>
          <div class="dash-order-rest">${o.rest}</div>
        </div>
        <div class="dash-order-status ${o.status}">${o.status === 'delivered' ? '✓ Delivered' : '🚴 On the way'}</div>
        <div class="dash-order-price">${o.price}</div>
      </div>`).join('');
    document.getElementById('dash-favs').innerHTML = DASH_FAVS.map(f => `
      <div class="dash-fav-card">
        <img src="${f.img}" alt="${f.name}" loading="lazy" />
        <div class="dash-fav-body">
          <div class="dash-fav-name">${f.name}</div>
          <div class="dash-fav-price">${f.price}</div>
        </div>
      </div>`).join('');
  }

  /* =========================================================
     REVEAL ON SCROLL
  ========================================================= */
  let ro;
  function observeReveal() {
    const items = document.querySelectorAll('.reveal:not(.visible)');
    if ('IntersectionObserver' in window) {
      if (ro) ro.disconnect();
      ro = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
      }, { threshold: 0.1 });
      items.forEach(el => ro.observe(el));
    } else {
      items.forEach(el => el.classList.add('visible'));
    }
  }

  /* =========================================================
     INTERACTIONS
  ========================================================= */
  function filterRestaurants(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderRestaurants(cat);
  }

  function filterByTag(tag) {
    document.getElementById('restaurants').scrollIntoView({behavior:'smooth'});
    setTimeout(() => {
      // Find matching filter button
      const btns = document.querySelectorAll('.filter-btn');
      let matched = false;
      btns.forEach(b => {
        if (b.textContent.trim() === tag || b.textContent.trim().includes(tag.split(' ')[0])) {
          filterRestaurants(b.textContent.trim(), b);
          matched = true;
        }
      });
      if (!matched) filterRestaurants('all', document.querySelector('.filter-btn'));
    }, 500);
  }

  function scrollToRestaurants() {
    const q = document.getElementById('hero-search').value.trim();
    if (q) { document.getElementById('nav-search-input').value = q; }
    document.getElementById('restaurants').scrollIntoView({behavior:'smooth'});
  }

  function handleNavSearch(e) {
    if (e.key === 'Enter') scrollToRestaurants();
  }

  function toggleFav(id) {
    const r = RESTAURANTS.find(r => r.id === id);
    if (!r) return;
    r.fav = !r.fav;
    const btn = document.getElementById(`fav-${id}`);
    if (btn) {
      btn.className = `rest-fav${r.fav?' active':''}`;
      btn.innerHTML = `<i class="fa${r.fav?'s':'r'} fa-heart"></i>`;
    }
    showToast(r.fav ? `Added ${r.name} to favourites!` : `Removed from favourites`, r.fav ? 'success' : 'default');
  }

  function copyCode(code) {
    navigator.clipboard?.writeText(code).catch(()=>{});
    showToast(`Promo code "${code}" copied to clipboard!`, 'success');
  }

  /* =========================================================
     NAVBAR SCROLL EFFECT
  ========================================================= */
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
    observeReveal();
  });

  /* =========================================================
     MOBILE SIDEBAR
  ========================================================= */
  document.getElementById('hamburger-btn').addEventListener('click', () => {
    document.getElementById('mobile-sidebar').classList.add('open');
    document.getElementById('sidebar-overlay').classList.add('open');
  });
  function closeSidebar() {
    document.getElementById('mobile-sidebar').classList.remove('open');
    document.getElementById('sidebar-overlay').classList.remove('open');
  }

  /* =========================================================
     DARK MODE
  ========================================================= */
  function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('fr_theme', isDark ? 'light' : 'dark');
  }

  /* =========================================================
     AUTH MODAL
  ========================================================= */
  function openModal(tab) {
    document.getElementById('auth-modal').classList.add('open');
    switchTab(tab || 'login');
  }
  function closeModal() {
    document.getElementById('auth-modal').classList.remove('open');
  }
  document.getElementById('auth-modal').addEventListener('click', e => {
    if (e.target === document.getElementById('auth-modal')) closeModal();
  });

  function switchTab(tab) {
    document.getElementById('login-tab').classList.toggle('active', tab === 'login');
    document.getElementById('register-tab').classList.toggle('active', tab === 'register');
    document.getElementById('login-form').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('register-form').style.display = tab === 'register' ? 'block' : 'none';
  }

  function togglePwd(id, el) {
    const input = document.getElementById(id);
    const isText = input.type === 'text';
    input.type = isText ? 'password' : 'text';
    el.innerHTML = `<i class="fas fa-eye${isText?'':'-slash'}"></i>`;
  }

  /* =========================================================
     AUTH LOGIC (localStorage)
  ========================================================= */
  function getUsers() { return JSON.parse(localStorage.getItem('fr_users') || '[]'); }
  function saveUsers(u) { localStorage.setItem('fr_users', JSON.stringify(u)); }
  function getSession() { return JSON.parse(localStorage.getItem('fr_session') || 'null'); }
  function setSession(u) { localStorage.setItem('fr_session', JSON.stringify(u)); }
  function clearSession() { localStorage.removeItem('fr_session'); }

  function doRegister() {
    const fname = document.getElementById('reg-fname').value.trim();
    const lname = document.getElementById('reg-lname').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const phone = document.getElementById('reg-phone').value.trim();
    const password = document.getElementById('reg-password').value;

    if (!fname || !email || !password) return showToast('Please fill in all required fields.', 'error');
    if (password.length < 6) return showToast('Password must be at least 6 characters.', 'error');
    if (!/\S+@\S+\.\S+/.test(email)) return showToast('Please enter a valid email address.', 'error');

    const users = getUsers();
    if (users.find(u => u.email === email)) return showToast('This email is already registered. Please login.', 'error');

    const newUser = { id: Date.now(), fname, lname, email, phone, password };
    users.push(newUser);
    saveUsers(users);
    setSession(newUser);
    showToast(`Welcome to FlavourRush, ${fname}! 🎉`, 'success');
    closeModal();
    updateAuthUI(newUser);
    setTimeout(showDashboard, 600);
  }

  function doLogin() {
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;
    if (!email || !password) return showToast('Please enter your email and password.', 'error');
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return showToast('Invalid email or password. Please try again.', 'error');
    setSession(user);
    showToast(`Welcome back, ${user.fname}! 😊`, 'success');
    closeModal();
    updateAuthUI(user);
    setTimeout(showDashboard, 600);
  }

  function logout() {
    clearSession();
    showToast('You\'ve been logged out. See you soon!', 'default');
    updateAuthUI(null);
    showHome();
  }

  function updateAuthUI(user) {
    const authBtns = document.getElementById('nav-auth-btns');
    const userArea = document.getElementById('nav-user-area');
    const sidebarAuth = document.getElementById('sidebar-auth');
    const sidebarUser = document.getElementById('sidebar-user');
    if (user) {
      authBtns.style.display = 'none';
      userArea.style.display = 'flex';
      sidebarAuth.style.display = 'none';
      sidebarUser.style.display = 'block';
      document.getElementById('nav-avatar').textContent = (user.fname[0] + (user.lname?user.lname[0]:'')).toUpperCase();
    } else {
      authBtns.style.display = 'flex';
      userArea.style.display = 'none';
      sidebarAuth.style.display = 'block';
      sidebarUser.style.display = 'none';
    }
  }

  /* =========================================================
     PAGE SWITCHING
  ========================================================= */
  function showDashboard() {
    const user = getSession();
    if (!user) { openModal('login'); return; }
    document.getElementById('main-site').style.display = 'none';
    document.getElementById('dashboard-page').classList.add('active');
    document.getElementById('dash-name').textContent = `${user.fname} ${user.lname||''}`;
    document.getElementById('dash-profile-name').textContent = `${user.fname} ${user.lname||''}`;
    document.getElementById('dash-profile-email').textContent = user.email;
    document.getElementById('dash-avatar').textContent = (user.fname[0]+(user.lname?user.lname[0]:'')).toUpperCase();
    renderDashboard();
    observeReveal();
    window.scrollTo(0,0);
  }

  function showHome() {
    document.getElementById('main-site').style.display = 'block';
    document.getElementById('dashboard-page').classList.remove('active');
    window.scrollTo(0,0);
    observeReveal();
  }

  /* =========================================================
     TOAST
  ========================================================= */
  function showToast(msg, type) {
    const c = document.getElementById('toast-container');
    const t = document.createElement('div');
    t.className = `toast${type==='success'?' success':type==='warning'?' warning':''}`;
    t.innerHTML = `<i class="fas fa-${type==='success'?'check-circle':type==='warning'?'exclamation-triangle':'info-circle'}" style="margin-right:8px;color:${type==='success'?'var(--green)':type==='warning'?'var(--yellow)':'var(--red)'}"></i>${msg}`;
    c.appendChild(t);
    setTimeout(() => {
      t.style.animation = 'toastOut .4s ease forwards';
      setTimeout(() => t.remove(), 400);
    }, 3200);
  }

  /* =========================================================
     CONTACT FORM
  ========================================================= */
  function handleContactSubmit() {
    showToast('Message sent! We\'ll get back to you within 24 hours. 📩', 'success');
  }

  /* =========================================================
     INIT
  ========================================================= */
  window.addEventListener('DOMContentLoaded', () => {
    // Apply saved theme
    const savedTheme = localStorage.getItem('fr_theme');
    if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

    // Render all sections
    renderHeroCards();
    renderCategories();
    renderRestaurants('all');
    renderFoodGrid();
    renderOffers();
    renderTestimonials();

    // Check existing session
    const session = getSession();
    if (session) updateAuthUI(session);

    // Hide loader
    setTimeout(() => {
      document.getElementById('loader').classList.add('hide');
      observeReveal();
    }, 1800);
  });