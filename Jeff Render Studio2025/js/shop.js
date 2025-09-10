// Données des produits (à remplacer par vos propres produits)
const products = [
    {
        id: 1,
        name: "BMW i8",
        price: 35,
        image: "images/products/car1.jpg",
        category: "sport",
        description: "Rendu haute qualité de la BMW i8 avec éclairage studio professionnel."
    },
    {
        id: 2,
        name: "Audi R8",
        price: 40,
        image: "images/products/car2.jpg",
        category: "sport",
        description: "Rendu dynamique de l'Audi R8 dans un environnement urbain."
    },
    {
        id: 3,
        name: "Tesla Model S",
        price: 30,
        image: "images/products/car3.jpg",
        category: "luxury",
        description: "Rendu élégant de la Tesla Model S mettant en valeur ses lignes épurées."
    },
    {
        id: 4,
        name: "Range Rover Velar",
        price: 45,
        image: "images/products/car4.jpg",
        category: "suv",
        description: "Rendu en situation tout-terrain du Range Rover Velar."
    },
    {
        id: 5,
        name: "Porsche 911",
        price: 50,
        image: "images/products/car5.jpg",
        category: "sport",
        description: "Rendu premium de la Porsche 911 sous différents angles."
    },
    {
        id: 6,
        name: "Mercedes-Benz S-Class",
        price: 40,
        image: "images/products/car6.jpg",
        category: "luxury",
        description: "Rendu de luxe de la Mercedes-Benz Classe S en ambiance soirée."
    },
    {
        id: 7,
        name: "Concept Car Future",
        price: 50,
        image: "images/products/car7.jpg",
        category: "concept",
        description: "Rendu futuriste d'un concept car avec effets spéciaux avancés."
    },
    {
        id: 8,
        name: "Jeep Wrangler",
        price: 35,
        image: "images/products/car8.jpg",
        category: "suv",
        description: "Rendu aventure du Jeep Wrangler en milieu naturel."
    }
];

// Fonction pour afficher les produits
function displayProducts(productsToShow) {
    const productsContainer = document.getElementById('products-container');
    productsContainer.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsContainer.innerHTML = '<p class="no-products">Aucun produit ne correspond à vos critères.</p>';
        return;
    }
    
    productsToShow.forEach(product => {
        const productElement = document.createElement('div');
        productElement.className = 'product';
        productElement.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}.00</p>
            <button class="button_1 view-details" data-id="${product.id}">Voir détails</button>
        `;
        productsContainer.appendChild(productElement);
    });
    
    // Ajouter les événements pour les boutons "Voir détails"
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            showProductDetails(productId);
        });
    });
}

// Fonction pour afficher les détails d'un produit dans une modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('product-modal');
    const modalContent = document.getElementById('modal-product-details');
    
    modalContent.innerHTML = `
        <h2>${product.name}</h2>
        <img src="${product.image}" alt="${product.name}">
        <p>${product.description}</p>
        <p><strong>Prix: $${product.price}.00</strong></p>
        <button class="button_1" id="buy-now" data-id="${product.id}">Acheter maintenant</button>
    `;
    
    modal.style.display = 'block';
    
    // Ajouter l'événement pour le bouton "Acheter maintenant"
    document.getElementById('buy-now').addEventListener('click', function() {
        initiateCheckout(productId);
    });
}

// Fonction pour initier le processus d'achat
function initiateCheckout(productId) {
    // Stocker le produit sélectionné pour le checkout
    sessionStorage.setItem('selectedProduct', productId);
    // Rediriger vers la page de checkout
    window.location.href = 'checkout.html';
}

// Fonction pour filtrer les produits
function filterProducts() {
    const selectedCategory = document.querySelector('#categories a.active')?.getAttribute('data-category') || 'all';
    const maxPrice = parseInt(document.getElementById('max-price').textContent);
    
    let filteredProducts = products;
    
    // Filtrer par catégorie
    if (selectedCategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === selectedCategory);
    }
    
    // Filtrer par prix
    filteredProducts = filteredProducts.filter(product => product.price <= maxPrice);
    
    // Afficher les produits filtrés
    displayProducts(filteredProducts);
}

// Initialisation de la page boutique
document.addEventListener('DOMContentLoaded', function() {
    // Afficher tous les produits au chargement
    displayProducts(products);
    
    // Gestion des catégories
    document.querySelectorAll('#categories a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Retirer la classe active de tous les liens
            document.querySelectorAll('#categories a').forEach(l => l.classList.remove('active'));
            
            // Ajouter la classe active au lien cliqué
            this.classList.add('active');
            
            // Filtrer les produits
            filterProducts();
        });
    });
    
    // Gestion du filtre de prix
    const priceRange = document.getElementById('price-range');
    const maxPriceElement = document.getElementById('max-price');
    
    priceRange.addEventListener('input', function() {
        maxPriceElement.textContent = this.value;
        filterProducts();
    });
    
    // Fermer la modal
    document.querySelector('.close').addEventListener('click', function() {
        document.getElementById('product-modal').style.display = 'none';
    });
    
    // Fermer la modal en cliquant en dehors
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('product-modal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});
