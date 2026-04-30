document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Navigation Bar එකේ Cart Count එක පෙන්වීම ---
    const cartCountSpan = document.getElementById('cart-count');
    
    const updateNavCartCount = () => {
        const cart = JSON.parse(localStorage.getItem('baby_store_cart')) || [];
        if (cartCountSpan) {
            cartCountSpan.innerText = cart.length;
        }
    };

    updateNavCartCount(); // Page එක ලෝඩ් වෙද්දී මුලින්ම count එක පෙන්වන්න

    // --- 2. Category Filter Logic ---
    const urlParams = new URLSearchParams(window.location.search);
    const categoryFilter = urlParams.get('cat');
    const products = document.querySelectorAll('.product-card');
    const shopTitle = document.getElementById('shop-title');

    if (categoryFilter) {
        products.forEach(product => {
            const productCat = product.getAttribute('data-category');
            product.style.display = (productCat === categoryFilter) ? 'block' : 'none';
        });

        if (shopTitle) {
            shopTitle.innerText = categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1) + " Collection";
        }
    }

    // --- 3. Add to Cart Logic ---
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // ක්ලික් කළ බටන් එක අයිති කාඩ් එක සොයාගැනීම
            const card = e.target.closest('.product-card');
            
            // භාණ්ඩයේ විස්තර ලබාගැනීම
            const product = {
                id: Date.now() + Math.random(), // Unique ID එකක්
                name: card.querySelector('h3').innerText,
                price: card.querySelector('.price').innerText,
                image: card.querySelector('img').src,
                qty: 1
            };

            // LocalStorage එකේ දැනට තියෙන භාණ්ඩ ලබාගැනීම
            let cart = JSON.parse(localStorage.getItem('baby_store_cart')) || [];
            
            // අලුත් භාණ්ඩය එකතු කිරීම
            cart.push(product);
            
            // නැවත LocalStorage එකේ සේව් කිරීම
            localStorage.setItem('baby_store_cart', JSON.stringify(cart));
            
            // Nav bar එකේ count එක අප්ඩේට් කිරීම
            updateNavCartCount();

            
        });
    });
});