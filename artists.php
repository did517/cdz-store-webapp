<?php session_start(); ?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Artistes — CD'z</title>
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
 
    <main>
        <div class="main-side main-side--left">CD'z</div>
        <div class="main-side main-side--right">CD'z</div>
 
        <section class="banner">
            <h2>R&B</h2>
            <a href="genre.php?cat=rnb">
                <img src="artist1.jpg" alt="R&B Artists">
            </a>
        </section>
 
        <section class="banner">
            <h2>Pop</h2>
            <a href="genre.php?cat=pop">
                <img src="artist2.jpg" alt="Pop Artists">
            </a>
        </section>
 
        <section class="banner">
            <h2>Afrobeat</h2>
            <a href="genre.php?cat=afrobeat">
                <img src="artist3.jpg" alt="Afrobeat Artists">
            </a>
        </section>
 
        <section class="banner">
            <h2>Classique</h2>
            <a href="genre.php?cat=classique">
                <img src="artist4.jpg" alt="Classique Artists">
            </a>
        </section>
 
 
    </main>
 
    <footer>
        <p>&copy; 2025 CD'z. All rights reserved.</p>
    </footer>
 
    <script src="cdz.js"></script>
</body>
</html>
 