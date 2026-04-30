document.getElementById('shop-now-btn').addEventListener('click', function() {
    // අපි කලින් Shop section එකට දීපු ID එක භාවිතා කරලා ඒ කොටස සොයා ගන්නවා
    const shopSection = document.getElementById('shop-section');
    
    // එම ස්ථානයට සුමටව (Smoothly) scroll කරනවා
    shopSection.scrollIntoView({ 
        behavior: 'smooth' 
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // 1. URL එකේ තියෙන parameters ලබාගන්න (උදා: ?cat=clothing)
    const urlParams = new URLSearchParams(window.location.search);
    const selectedCategory = urlParams.get('cat');

    // 2. සියලුම Product Cards ලබාගන්න
    const products = document.querySelectorAll('.product-card');

    if (selectedCategory) {
        products.forEach(product => {
            // Card එකේ තියෙන category එක සහ අපි තෝරපු එක ගැලපෙනවාද බලන්න
            if (product.getAttribute('data-category') === selectedCategory) {
                product.style.display = 'block'; // පෙන්වන්න
            } else {
                product.style.display = 'none';  // සඟවන්න
            }
        });
        
        // Header එකේ නම වෙනස් කරන්නත් පුළුවන් (Optional)
        const headerTitle = document.querySelector('.shop-header h1');
        if(headerTitle) headerTitle.innerText = "Our " + selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1) + " Collection";
    }
});