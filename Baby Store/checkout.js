document.addEventListener('DOMContentLoaded', () => {
    const summaryList = document.getElementById('summary-items-list');
    const subtotalLabel = document.getElementById('summary-subtotal');
    const totalLabel = document.getElementById('summary-total');
    const checkoutForm = document.getElementById('checkout-form');

    let cart = JSON.parse(localStorage.getItem('baby_store_cart')) || [];

    function loadCheckoutSummary() {
        if (cart.length === 0) {
            alert("Your cart is empty!");
            window.location.href = 'shop.html';
            return;
        }

        let subtotal = 0;
        summaryList.innerHTML = '';

        cart.forEach(item => {
            const priceNum = parseFloat(item.price.replace('Rs. ', '').replace(/,/g, ''));
            subtotal += priceNum * item.qty;
            summaryList.innerHTML += `
                <div class="summary-row">
                    <span>${item.name} (x${item.qty})</span>
                    <span>Rs. ${(priceNum * item.qty).toLocaleString()}</span>
                </div>`;
        });

        subtotalLabel.innerText = `Rs. ${subtotal.toLocaleString()}.00`;
        totalLabel.innerText = `Rs. ${(subtotal + 500).toLocaleString()}.00`;
    }

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('cust-name').value;
        const address = document.getElementById('cust-address').value;
        const phone = document.getElementById('cust-phone').value;
        const payment = document.querySelector('input[name="payment"]:checked').value;

        let message = `*NEW ORDER - SDT Baby Store*\n`;
        message += `--------------------------\n`;
        message += `*Customer:* ${name}\n`;
        message += `*Address:* ${address}\n`;
        message += `*Phone:* ${phone}\n`;
        message += `*Payment:* ${payment}\n`;
        message += `--------------------------\n`;
        message += `*Items:*\n`;

        cart.forEach(item => {
            message += `- ${item.name} (x${item.qty}) : ${item.price}\n`;
        });

        message += `--------------------------\n`;
        message += `*Grand Total: ${totalLabel.innerText}*`;

        const myWhatsApp = "94786037551"; // මෙතනට ඔයාගේ අංකය දාන්න
        window.open(`https://wa.me/${myWhatsApp}?text=${encodeURIComponent(message)}`, '_blank');
        
        // Order එක යැවූ පසු කරත්තය හිස් කිරීමට අවශ්‍ය නම්:
        // localStorage.removeItem('baby_store_cart');
    });

    loadCheckoutSummary();
});a