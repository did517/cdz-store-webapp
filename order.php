<?php session_start(); ?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Commandes — CD'z</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
 
    <nav class="navbar">
        <a href="index.html" class="nav-logo">CD'z</a>
        <div class="nav-links">
            <a href="categories.php">Genres</a>
            <a href="artists.php">Artistes</a>
            <a href="orders.php">Commandes</a>
        </div>
        <div class="nav-cart">
            Panier <span class="cart-badge" id="cart-count">0</span>
        </div>
    </nav>
 
    <main class="orders-main">
 
        <div class="orders-container">
 

            <div class="orders-search">
                <span class="orders-title">Mon Panier</span>
                <div class="search-wrap">
                    <input
                        type="text"
                        id="search-cd"
                        placeholder="Rechercher un CD à ajouter..."
                        oninput="handleSearch()"
                    />
                    <button onclick="handleSearch()">Rechercher</button>
                </div>
            </div>
 
            <div class="search-results" id="search-results"></div>
            <div class="cart-empty" id="cart-empty">
                <p class="cart-empty-icon">♪</p>
                <p class="cart-empty-text">Votre panier est vide.</p>
                <p class="cart-empty-sub">Recherchez un CD ci-dessus pour en ajouter un.</p>
            </div>
 
            <div class="cart-items" id="cart-items"></div>
            <div class="cart-footer" id="cart-footer" style="display:none;">
                <span class="cart-total">Total : <strong id="cart-total">0.00 $</strong></span>
                <button class="btn-order" onclick="placeOrder()">Commander</button>
            </div>
 
        </div>
 
    </main>
 
    <footer>
        <p>&copy; 2025 CD'z. All rights reserved.</p>
    </footer>
 
    <script src="cdz.js"></script>
</body>
</html>