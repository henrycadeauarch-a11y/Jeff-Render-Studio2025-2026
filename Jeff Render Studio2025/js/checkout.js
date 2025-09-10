// Fonction pour gérer le processus de paiement
document.addEventListener('DOMContentLoaded', function() {
    // Récupérer l'ID du produit depuis le sessionStorage
    const productId = sessionStorage.getItem('selectedProduct');
    
    if (!productId) {
        // Rediriger vers la boutique si aucun produit n'est sélectionné
        window.location.href = 'shop.html';
        return;
    }
    
    // Dans une version réelle, vous récupéreriez les détails du produit depuis une base de données
    // Pour cette démo, nous utilisons les données statiques du shop.js
    const product = getProductById(parseInt(productId));
    
    if (!product) {
        // Rediriger vers la boutique si le produit n'est pas trouvé
        window.location.href = 'shop.html';
        return;
    }
    
    // Afficher les détails du produit
    displayProductDetails(product);
    
    // Gestion du formulaire de commande
    const checkoutForm = document.getElementById('checkout-form');
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Valider le formulaire
        if (validateForm()) {
            // Traitement du paiement
            processPayment(product);
        }
    });
    
    // Initialiser les boutons de paiement
    initPaymentButtons(product);
});

// Fonction pour récupérer les détails du produit (à adapter avec vos données réelles)
function getProductById(id) {
    // Cette fonction simule la récupération d'un produit par son ID
    // Dans une application réelle, vous utiliseriez une base de données
    const products = [
        { id: 1, name: "Bentley Mulsanne", price: 80, image: "images/products/car1.jpg" },
        { id: 2, name: "BMW M4", price: 60, image: "images/products/car2.jpg" },
        { id: 3, name: "BYD E-SEED GT", price: 50, image: "images/products/car3.jpg" },
        { id: 4, name: "Chevrolet Corvette", price: 45, image: "images/products/car4.jpg" },
        { id: 5, name: "JEEP GLADIATOR", price: 50, image: "images/products/car5.jpg" },
        { id: 6, name: "MERCEDES-BENZ  BRABUS 700", price: 70, image: "images/products/car6.jpg" },
        { id: 7, name: "REZVANI HERCULE", price: 60, image: "images/products/car7.jpg" },
        { id: 8, name: "SUBARU IMPREZA", price: 35, image: "images/products/car8.jpg" }
    ];
    
    return products.find(product => product.id === id);
}

// Fonction pour afficher les détails du produit
function displayProductDetails(product) {
    const productDetails = document.getElementById('checkout-product-details');
    
    productDetails.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="checkout-details">
            <h3>${product.name}</h3>
            <p>Prix: $${product.price}.00</p>
        </div>
    `;
    
    // Mettre à jour le total
    document.getElementById('total-amount').textContent = `$${product.price}.00`;
}

// Fonction pour valider le formulaire
function validateForm() {
    // Implémentez votre logique de validation ici
    // Pour cette démo, nous considérons que le formulaire est toujours valide
    return true;
}

// Fonction pour initialiser les boutons de paiement
function initPaymentButtons(product) {
    // PayPal
    if (document.getElementById('paypal-button-container')) {
        // Intégration PayPal
        // Remplacez YOUR_CLIENT_ID par votre véritable ID client PayPal
        paypal.Buttons({
            createOrder: function(data, actions) {
                return actions.order.create({
                    purchase_units: [{
                        amount: {
                            value: product.price.toString()
                        }
                    }]
                });
            },
            onApprove: function(data, actions) {
                return actions.order.capture().then(function(details) {
                    alert('Transaction completed by ' + details.payer.name.given_name);
                    // Rediriger vers une page de confirmation
                    window.location.href = 'confirmation.html';
                });
            }
        }).render('#paypal-button-container');
    }
    
    // Stripe
    const stripeButton = document.getElementById('stripe-button');
    if (stripeButton) {
        stripeButton.addEventListener('click', function() {
            // Intégration Stripe
            alert('Redirection vers Stripe. Dans une implémentation réelle, vous seriez redirigé vers la page de paiement Stripe.');
            // Ici, vous redirigeriez vers votre backend pour créer une session Stripe
        });
    }
}

// Fonction pour traiter le paiement
function processPayment(product) {
    // Cette fonction traiterait le paiement via votre solution choisie
    // Pour cette démo, nous simulons simplement un paiement réussi
    
    alert(`Paiement de $${product.price}.00 pour ${product.name} traité avec succès!`);
    
    // Rediriger vers une page de confirmation
    window.location.href = 'confirmation.html';
}
