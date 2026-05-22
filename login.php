<?php
session_start();

$email    = $_POST['email']    ?? '';
$password = $_POST['password'] ?? '';

// Connexion DB
$conn = new mysqli("localhost", "root", "root", "cdz_store");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Chercher l'utilisateur
$sql    = "SELECT * FROM users WHERE email='$email'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();

    if (password_verify($password, $user['mot_de_passe'])) {
        $_SESSION['user']    = $user['email'];
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['user_nom']= $user['nom'];
        header("Location: index.php");
        exit();
    } else {
        echo "incorrect password. <a href='index.php'>Retour</a>";
    }
} else {
    echo "user not found. <a href='index.php'>Retour</a>";
}
?>
