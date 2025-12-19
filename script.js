/* --- TOGGLE ELEMENTS (Search, Login, Cart) --- */
// --- START SLIDER LOGIC ---
const sliderTrack = document.getElementById('slider-track');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const dotsContainer = document.getElementById('slider-dots');
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
let currentSlide = 0; // Slide yang sedang aktif (dimulai dari 0)

function updateDots() {
    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        // Beri kelas 'active' pada dot yang sesuai dengan currentSlide
        dot.classList.toggle('active', index === currentSlide);
    });
}

function moveSlider() {
    const slideWidth = 100 / totalSlides; // 50% untuk 2 slide
    const offset = -currentSlide * slideWidth;
    
    // Geser track ke kiri berdasarkan offset
    sliderTrack.style.transform = `translateX(${offset}%)`;
    updateDots();
}

// Event Listener untuk Tombol NEXT
nextBtn.addEventListener('click', () => {
    // Pindah ke slide berikutnya (kembali ke 0 jika sudah di akhir)
    currentSlide = (currentSlide + 1) % totalSlides;
    moveSlider();
});

// Event Listener untuk Tombol PREV
prevBtn.addEventListener('click', () => {
    // Pindah ke slide sebelumnya (ke slide terakhir jika sudah di 0)
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    moveSlider();
});

// Jalankan saat pertama kali memuat (agar tampilan awal benar)
moveSlider(); 
// --- END SLIDER LOGIC --- 


// (LOGIC LAIN SEPERTI SEARCH, LOGIN, DAN CART TETAP DI SINI)
// const searchBtn = document.querySelector('#search-btn');
// ... dst.
const searchBtn = document.querySelector('#search-btn');
const searchForm = document.querySelector('.search-form');
const closeSearch = document.querySelector('#close-search');

const loginBtn = document.querySelector('#login-btn');
const loginForm = document.querySelector('.login-container');
const closeLogin = document.querySelector('#close-login');

const cartBtn = document.querySelector('#cart-btn');
const cartSidebar = document.querySelector('.cart-sidebar');
const closeCart = document.querySelector('#close-cart');

// Search Toggle
searchBtn.addEventListener('click', () => {
    searchForm.classList.add('active');
});
closeSearch.addEventListener('click', () => {
    searchForm.classList.remove('active');
});

// Login Toggle
loginBtn.addEventListener('click', () => {
    loginForm.classList.add('active');
});
closeLogin.addEventListener('click', () => {
    loginForm.classList.remove('active');
});
// Klik di luar form login untuk menutup
window.onclick = (event) => {
    if (event.target == loginForm) {
        loginForm.classList.remove('active');
    }
}

// Cart Toggle
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
});
closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
});

/* --- FUNGSI KERANJANG BELANJA (CART LOGIC) --- */
let cart = [];

function addToCart(productName, price, imageSrc) {
    // Cek jika barang sudah ada
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        alert("Barang ini sudah ada di keranjangmu!");
        return;
    }

    // Tambah barang ke array cart
    cart.push({ name: productName, price: price, image: imageSrc });
    
    // Update tampilan
    updateCartUI();
    
    // Buka sidebar otomatis biar user lihat
    cartSidebar.classList.add('active');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCountElement = document.getElementById('cart-count');
    const cartTotalElement = document.getElementById('cart-total');
    
    // Reset isi HTML container
    cartItemsContainer.innerHTML = '';

    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Keranjang Anda masih kosong.</p>';
    } else {
        cart.forEach((item, index) => {
            totalPrice += item.price;
            
            // Buat elemen HTML untuk setiap item
            const itemElement = document.createElement('div');
            itemElement.classList.add('cart-item');
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>Rp ${item.price.toLocaleString('id-ID')}</p>
                </div>
                <i class="fas fa-trash remove-item" onclick="removeFromCart(${index})"></i>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    // Update Angka di Icon Cart
    cartCountElement.innerText = cart.length;
    
    // Update Total Harga
    cartTotalElement.innerText = 'Rp ' + totalPrice.toLocaleString('id-ID');
}