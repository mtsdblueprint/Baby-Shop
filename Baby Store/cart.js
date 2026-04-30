document.addEventListener('DOMContentLoaded', () => {
    const listContainer = document.getElementById('cart-items-list');
    const subtotalLabel = document.getElementById('subtotal');
    const finalTotalLabel = document.getElementById('final-total');
    const itemCountLabel = document.getElementById('item-count');
    const checkoutBtn = document.getElementById('checkout-btn');

    // 1. කරත්තය දර්ශනය කිරීමේ ප්‍රධාන Function එක
    window.renderCart = function() {
        let cart = JSON.parse(localStorage.getItem('baby_store_cart')) || [];

        if (!listContainer) return;

        // කරත්තය හිස් නම් (Screenshot 2026-04-30 at 14.37.42.jpg හි පෙන්වන ගැටළුව විසඳීම)
        if (cart.length === 0) {
            listContainer.innerHTML = `
                <div style="text-align:center; padding:50px;">
                    <i class="fas fa-shopping-cart" style="font-size: 50px; color: #ddd; margin-bottom: 20px;"></i>
                    <p class="empty-msg">ඔබේ කරත්තය දැනට හිස්ව පවතී.</p>
                    <a href="shop.html" style="color: #ff80ab; text-decoration: underline;">දැන්ම මිලදී ගන්න</a>
                </div>`;
            
            if(subtotalLabel) subtotalLabel.innerText = "Rs. 0.00";
            if(finalTotalLabel) finalTotalLabel.innerText = "Rs. 0.00";
            if(itemCountLabel) itemCountLabel.innerText = "0";
            
            const deliveryLabel = document.getElementById('delivery-fee');
            if(deliveryLabel) deliveryLabel.innerText = "Rs. 0.00";
            
            if(checkoutBtn) {
                checkoutBtn.style.opacity = '0.5';
                checkoutBtn.style.cursor = 'not-allowed';
            }
            return;
        }

        // කරත්තයේ බඩු තිබේ නම්
        if(checkoutBtn) {
            checkoutBtn.style.opacity = '1';
            checkoutBtn.style.cursor = 'pointer';
        }
        listContainer.innerHTML = '';
        let subtotal = 0;

        cart.forEach((item, index) => {
            // මිල ගණන් නිවැරදිව ගණනය කිරීම (Screenshot 2026-04-30 at 14.35.49.jpg හි පෙන්වන ගැටළුව විසඳීම)
            const priceNum = parseFloat(item.price.replace('Rs. ', '').replace(/,/g, ''));
            const itemTotal = priceNum * item.qty;
            subtotal += itemTotal;

            listContainer.innerHTML += `
                <div class="cart-item-row" style="display:flex; align-items:center; gap:20px; background:rgba(255,255,255,0.5); padding:15px; border-radius:15px; margin-bottom:15px; border: 1px solid rgba(255,255,255,0.8);">
                    <img src="${item.image}" style="width:80px; height:80px; object-fit:cover; border-radius:10px;">
                    <div style="flex:1;">
                        <h4 style="margin:0;">${item.name}</h4>
                        <p style="color:#ff80ab; font-weight:bold; margin:5px 0;">${item.price}</p>
                        <small style="color:#666;">Total: Rs. ${itemTotal.toLocaleString('en-US', {minimumFractionDigits: 2})}</small>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px; background:#fff; padding:5px 15px; border-radius:50px;">
                        <button onclick="changeQty(${index}, -1)" style="border:none; background:none; cursor:pointer; font-weight:bold; color:#ff80ab;">-</button>
                        <span>${item.qty}</span>
                        <button onclick="changeQty(${index}, 1)" style="border:none; background:none; cursor:pointer; font-weight:bold; color:#ff80ab;">+</button>
                    </div>
                    <i class="fas fa-trash" style="color:#ff4d4d; cursor:pointer; margin-left:15px;" onclick="removeItem(${index})"></i>
                </div>
            `;
        });

        const delivery = 500;
        const totalWithDelivery = subtotal + delivery;
        
        const deliveryLabel = document.getElementById('delivery-fee');
        if(deliveryLabel) deliveryLabel.innerText = "Rs. 500.00";

        if(subtotalLabel) subtotalLabel.innerText = `Rs. ${subtotal.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
        if(finalTotalLabel) finalTotalLabel.innerText = `Rs. ${totalWithDelivery.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
        if(itemCountLabel) itemCountLabel.innerText = cart.length;
    };

    // 2. ප්‍රමාණය වෙනස් කිරීම
    window.changeQty = function(index, delta) {
        let cart = JSON.parse(localStorage.getItem('baby_store_cart')) || [];
        if(cart[index]) {
            cart[index].qty += delta;
            if (cart[index].qty < 1) cart[index].qty = 1;
            localStorage.setItem('baby_store_cart', JSON.stringify(cart));
            renderCart();
        }
    };

    // 3. භාණ්ඩයක් ඉවත් කිරීම
    window.removeItem = function(index) {
        let cart = JSON.parse(localStorage.getItem('baby_store_cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('baby_store_cart', JSON.stringify(cart));
        renderCart();
    };

    // 4. Checkout Logic (Payment Page එකට යොමු කිරීම)
    if(checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            let cart = JSON.parse(localStorage.getItem('baby_store_cart')) || [];
            
            if(cart.length === 0) {
                alert("කරුණාකර භාණ්ඩයක් කරත්තයට එකතු කරන්න.");
                return;
            }

            // කරත්තයේ බඩු තිබේ නම් පමණක් checkout.html පිටුවට යොමු වේ
            window.location.href = 'checkout.html';
        });
    }

    renderCart();
});