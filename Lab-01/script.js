let currentCategory = "all";

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function formatMoney(number) {
    return Number(number).toLocaleString("vi-VN") + " VNĐ";
}

function updateCartCount() {
    const cart = getCart();
    let totalQuantity = 0;

    cart.forEach(function(item) {
        totalQuantity += item.quantity;
    });

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.innerText = totalQuantity;
    }
}

function addToCart(id, name, price, image) {
    let cart = getCart();

    let foundProduct = cart.find(function(item) {
        return item.id === id;
    });

    if (foundProduct) {
        foundProduct.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    saveCart(cart);
    updateCartCount();

    alert("Đã thêm sản phẩm vào giỏ hàng!");
}

function buyNow(id, name, price, image) {
    addToCart(id, name, price, image);
    window.location.href = "cart.html";
}

function viewDetail(id, name, price, image, desc) {
    const product = {
        id: id,
        name: name,
        price: price,
        image: image,
        desc: desc || "Sản phẩm phụ kiện thú cưng chất lượng, dễ sử dụng và phù hợp cho chó mèo."
    };

    localStorage.setItem("selectedProduct", JSON.stringify(product));
}

function removeItem(index) {
    let cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);
    updateCartCount();

    if (typeof displayCart === "function") {
        displayCart();
    }
}

function increaseQuantity(index) {
    let cart = getCart();

    if (cart[index]) {
        cart[index].quantity += 1;

        saveCart(cart);
        updateCartCount();

        if (typeof displayCart === "function") {
            displayCart();
        }
    }
}

function decreaseQuantity(index) {
    let cart = getCart();

    if (cart[index]) {
        cart[index].quantity -= 1;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

        saveCart(cart);
        updateCartCount();

        if (typeof displayCart === "function") {
            displayCart();
        }
    }
}

/* Chuyển sang trang thanh toán */
function checkout() {
    let cart = getCart();

    if (cart.length === 0) {
        alert("Giỏ hàng của bạn đang trống!");
        return;
    }

    window.location.href = "checkout.html";
}

/* Lọc theo tìm kiếm + giá + danh mục */
function filterProducts() {
    const searchInput = document.getElementById("searchInput");
    const priceFilter = document.getElementById("priceFilter");
    const resultText = document.getElementById("searchResultText");
    const productCards = document.querySelectorAll(".product-card");

    if (productCards.length === 0) {
        return;
    }

    const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const priceValue = priceFilter ? priceFilter.value : "all";

    let visibleCount = 0;

    productCards.forEach(function(card) {
        const name = (card.dataset.name || card.innerText).toLowerCase();
        const price = Number(card.dataset.price || 0);
        const category = card.dataset.category || "all";

        const matchKeyword = name.includes(keyword);

        let matchPrice = true;

        if (priceValue === "under100") {
            matchPrice = price < 100000;
        } else if (priceValue === "100to200") {
            matchPrice = price >= 100000 && price <= 200000;
        } else if (priceValue === "over200") {
            matchPrice = price > 200000;
        }

        const matchCategory = currentCategory === "all" || category === currentCategory;

        if (matchKeyword && matchPrice && matchCategory) {
            card.style.display = "block";
            visibleCount += 1;
        } else {
            card.style.display = "none";
        }
    });

    if (resultText) {
        resultText.innerText = "Tìm thấy " + visibleCount + " sản phẩm phù hợp.";
    }
}

/* Lọc danh mục sản phẩm */
function filterCategory(category, button) {
    currentCategory = category;

    const buttons = document.querySelectorAll(".category-btn");

    buttons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    filterProducts();
}

/* Form liên hệ */
function setupContactForm() {
    const contactForm = document.getElementById("contactForm");

    if (!contactForm) {
        return;
    }

    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (name === "" || email === "" || phone === "" || message === "") {
            alert("Vui lòng nhập đầy đủ thông tin liên hệ!");
            return;
        }

        alert("Cảm ơn " + name + "! Cửa hàng sẽ liên hệ tư vấn trong thời gian sớm nhất.");
        contactForm.reset();
    });
}

document.addEventListener("DOMContentLoaded", function() {
    updateCartCount();

    const searchInput = document.getElementById("searchInput");
    const priceFilter = document.getElementById("priceFilter");

    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    if (priceFilter) {
        priceFilter.addEventListener("change", filterProducts);
    }

    filterProducts();
    setupContactForm();
});