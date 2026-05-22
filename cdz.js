// Panier (stocké en mémoire)
let cart = [];
 
// Mettre à jour le badge panier dans la navbar
function updateCartBadge() {
    const badge = document.getElementById('cart-count');
    if (badge) {
        badge.textContent = cart.length;
        // Petit effet visuel
        badge.classList.add('bump');
        setTimeout(() => badge.classList.remove('bump'), 300);
    }
}
 
//  Recherche de CDs (simulation — à remplacer par appel PHP/MySQL) 
const cdDatabase = [
    { id: 1, titre: 'After Hours',       artiste: 'The Weeknd',   genre: 'R&B',      prix: 14.99 },
    { id: 2, titre: 'Ceremony',              artiste: 'Stray kids',  genre: 'Pop',      prix: 13.99 },
    { id: 3, titre: 'African Giant',     artiste: 'Burna Boy',     genre: 'Afrobeat', prix: 12.99 },
    { id: 4, titre: 'Kind of Blue',      artiste: 'Miles Davis',   genre: 'Jazz',     prix: 15.99 },
    { id: 5, titre: 'Four Seasons',      artiste: 'Vivaldi',       genre: 'Classique',prix: 11.99 },
    { id: 6, titre: 'SOS',              artiste: 'SZA',           genre: 'R&B',      prix: 14.99 },
    { id: 7, titre: 'Thriller',          artiste: 'Michael Jackson',genre: 'Pop',     prix: 13.99 },
    { id: 8, titre: 'Twice as Tall',     artiste: 'Burna Boy',     genre: 'Afrobeat', prix: 12.99 },
    { id: 9, titre: 'A Love Supreme',    artiste: 'John Coltrane', genre: 'Jazz',     prix: 15.99 },
    { id: 10, titre: 'Moonlight Sonata', artiste: 'Beethoven',     genre: 'Classique',prix: 11.99 },
];
 
function handleSearch() {
    const query = document.getElementById('search-cd')?.value.trim().toLowerCase();
    const resultsDiv = document.getElementById('search-results');
    if (!resultsDiv) return;
 
    if (!query) {
        resultsDiv.innerHTML = '';
        return;
    }
 
    const results = cdDatabase.filter(cd =>
        cd.titre.toLowerCase().includes(query) ||
        cd.artiste.toLowerCase().includes(query) ||
        cd.genre.toLowerCase().includes(query)
    );
 
    if (results.length === 0) {
        resultsDiv.innerHTML = '<p style="color:rgba(240,230,208,0.4);font-size:13px;padding:8px 0;">Aucun CD trouvé.</p>';
        return;
    }
 
    resultsDiv.innerHTML = results.map(cd => `
        <div class="search-result-item">
            <span>
                <strong>${cd.titre}</strong>
                <span style="color:rgba(240,230,208,0.5);margin:0 8px;">—</span>
                ${cd.artiste}
                <span style="color:#c0874a;margin-left:12px;font-size:11px;">${cd.genre}</span>
            </span>
            <span style="display:flex;align-items:center;gap:12px;">
                <span style="color:#c0874a;">${cd.prix.toFixed(2)} $</span>
                <button onclick="addToCart(${cd.id})">+ Ajouter</button>
            </span>
        </div>
    `).join('');
}
 
// Ajouter un CD au panier
function addToCart(cdId) {
    const cd = cdDatabase.find(c => c.id === cdId);
    if (!cd) return;
 
    // Éviter les doublons
    if (cart.find(c => c.id === cdId)) {
        alert(`"${cd.titre}" est déjà dans votre panier.`);
        return;
    }
 
    cart.push(cd);
    updateCartBadge();
    renderCart();
}
 
// Retirer un CD du panier
function removeFromCart(cdId) {
    cart = cart.filter(c => c.id !== cdId);
    updateCartBadge();
    renderCart();
}
 
// Afficher le panier
function renderCart() {
    const cartEmpty  = document.getElementById('cart-empty');
    const cartItems  = document.getElementById('cart-items');
    const cartFooter = document.getElementById('cart-footer');
    const cartTotal  = document.getElementById('cart-total');
 
    if (!cartItems) return;
 
    if (cart.length === 0) {
        cartEmpty.style.display  = 'block';
        cartItems.innerHTML      = '';
        cartFooter.style.display = 'none';
        return;
    }
 
    cartEmpty.style.display  = 'none';
    cartFooter.style.display = 'flex';
 
    cartItems.innerHTML = cart.map(cd => `
        <div class="cart-item">
            <span class="cart-item-name">${cd.titre}</span>
            <span style="color:rgba(240,230,208,0.5);font-size:12px;">${cd.artiste}</span>
            <span class="cart-item-price">${cd.prix.toFixed(2)} $</span>
            <button class="cart-item-remove" onclick="removeFromCart(${cd.id})" title="Retirer">✕</button>
        </div>
    `).join('');
 
    const total = cart.reduce((sum, cd) => sum + cd.prix, 0);
    cartTotal.textContent = total.toFixed(2) + ' $';
}
 
// Commander
function placeOrder() {
    if (cart.length === 0) return;
    alert('Commande passée avec succès ! Merci pour votre achat. 🎵');
    cart = [];
    updateCartBadge();
    renderCart();
    const searchInput = document.getElementById('search-cd');
    const searchResults = document.getElementById('search-results');
    if (searchInput) searchInput.value = '';
    if (searchResults) searchResults.innerHTML = '';
}
 
//  Validation login
function handleLogin() {
    const email = document.getElementById('login-email')?.value.trim();
    const pwd   = document.getElementById('login-pwd')?.value;
    const error = document.getElementById('login-error');
 
    if (!email || !pwd) {
        if (error) { error.textContent = 'Veuillez remplir tous les champs.'; error.style.display = 'block'; }
        return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        if (error) { error.textContent = 'Adresse email invalide.'; error.style.display = 'block'; }
        return;
    }
    // Soumettre le formulaire vers login.php
    window.location.href = `login.php?email=${encodeURIComponent(email)}`;
}