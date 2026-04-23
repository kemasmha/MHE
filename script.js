// Krisbow Website JavaScript

// ============================================
// MOBILE MENU TOGGLE
// ============================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ============================================
// PRODUCTS DISPLAY & FILTERING
// ============================================

let currentFilter = 'all';

function renderProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    
    if (!productsGrid) return;

    let filteredProducts = productsData;

    if (filter !== 'all') {
        filteredProducts = productsData.filter(product => product.category === filter);
    }

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}" onclick="openProductModal(${product.id})">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <span class="product-category">${product.category.replace('-', ' ')}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-model">Model: ${product.model}</p>
                <div class="product-specs">
                    <p><strong>Capacity:</strong> ${product.capacity}</p>
                    ${product.liftingHeight ? `<p><strong>Lift Height:</strong> ${product.liftingHeight}</p>` : ''}
                    ${product.forkDimension ? `<p><strong>Fork Size:</strong> ${product.forkDimension}</p>` : ''}
                </div>
                <div class="product-card-footer">
                    <button class="btn-view">View Details</button>
                    <button class="btn-quote">Request Quote</button>
                </div>
            </div>
        </div>
    `).join('');

    // Add event listeners to new buttons
    document.querySelectorAll('.btn-quote').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const form = document.getElementById('contactForm');
            if (form) {
                form.scrollIntoView({ behavior: 'smooth' });
                document.getElementById('subject').focus();
            }
        });
    });
}

// Filter button functionality
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        currentFilter = filter;
        renderProducts(filter);
    });
});

// ============================================
// PRODUCT MODAL
// ============================================

const modal = document.getElementById('productModal');
const closeBtn = document.querySelector('.close');

function openProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const modalBody = document.getElementById('modalBody');
    
    const specsHTML = `
        <tr><td>Capacity</td><td>${product.capacity}</td></tr>
        ${product.material ? `<tr><td>Material</td><td>${product.material}</td></tr>` : ''}
        ${product.liftingHeight ? `<tr><td>Lifting Height</td><td>${product.liftingHeight}</td></tr>` : ''}
        ${product.totalLiftHeight ? `<tr><td>Total Lift Height</td><td>${product.totalLiftHeight}</td></tr>` : ''}
        ${product.loadCenter ? `<tr><td>Load Center</td><td>${product.loadCenter}</td></tr>` : ''}
        ${product.forkDimension ? `<tr><td>Fork Dimension</td><td>${product.forkDimension}</td></tr>` : ''}
        ${product.forkDimensions ? `<tr><td>Fork Dimensions</td><td>${product.forkDimensions}</td></tr>` : ''}
        ${product.wheelDiameter ? `<tr><td>Wheel Diameter</td><td>${product.wheelDiameter}</td></tr>` : ''}
        ${product.castorType ? `<tr><td>Castor Type</td><td>${product.castorType}</td></tr>` : ''}
        ${product.battery ? `<tr><td>Battery</td><td>${product.battery}</td></tr>` : ''}
        ${product.dimensions ? `<tr><td>Dimensions</td><td>${product.dimensions}</td></tr>` : ''}
        ${product.weight ? `<tr><td>Weight</td><td>${product.weight}</td></tr>` : ''}
    `;

    const featuresHTML = product.features.map(feature => 
        `<li style="margin-bottom: 0.5rem;">• ${feature}</li>`
    ).join('');

    modalBody.innerHTML = `
        <div class="product-detail-grid">
            <div class="detail-image">${product.image}</div>
            <div class="detail-info">
                <h2>${product.name}</h2>
                <p class="detail-model">Model: ${product.model}</p>
                
                <h3 style="margin-top: 1.5rem; color: #003366;">Specifications</h3>
                <table class="specs-table">
                    ${specsHTML}
                </table>
            </div>
        </div>

        <div style="margin-top: 2rem;">
            <h3 style="color: #003366; margin-bottom: 1rem;">Key Features</h3>
            <ul style="list-style: none; padding: 0;">
                ${featuresHTML}
            </ul>
        </div>

        <div style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid #ddd; display: flex; gap: 1rem;">
            <button class="btn btn-primary" onclick="requestQuote('${product.name}')">Request Quote</button>
            <button class="btn btn-secondary" onclick="downloadBrochure()">Download Brochure</button>
        </div>
    `;

    modal.style.display = 'block';
}

function closeModal() {
    modal.style.display = 'none';
}

if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
}

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

// Quote and Brochure Functions
function requestQuote(productName) {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        document.getElementById('subject').value = `Quote Request: ${productName}`;
        closeModal();
        contactForm.scrollIntoView({ behavior: 'smooth' });
    }
}

function downloadBrochure() {
    alert('Thank you for your interest! Brochure download will be available soon. Please contact us directly for product brochures.');
}

// ============================================
// CONTACT FORM SUBMISSION
// ============================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            company: document.getElementById('company').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Display confirmation message
        const originalHTML = contactForm.innerHTML;
        contactForm.innerHTML = `
            <div style="text-align: center; padding: 2rem; background: #f0f0f0; border-radius: 8px;">
                <h3 style="color: #003366; margin-bottom: 1rem;">✓ Message Sent Successfully!</h3>
                <p style="color: #666; margin-bottom: 1rem;">Thank you for contacting Krisbow. We'll get back to you within 24 hours.</p>
                <button type="button" class="btn btn-primary" onclick="location.reload()">Back to Home</button>
            </div>
        `;

        // Log form data (in production, this would be sent to a server)
        console.log('Form Data:', formData);

        // Simulate server response (in production, use actual API)
        setTimeout(() => {
            contactForm.innerHTML = originalHTML;
            contactForm.reset();
            // Re-attach event listeners if needed
            contactForm.addEventListener('submit', arguments.callee);
        }, 5000);
    });
}

// ============================================
// CATEGORY CARD CLICK HANDLING
// ============================================

const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        const filterBtn = document.querySelector(`.filter-btn[data-filter="${category}"]`);
        if (filterBtn) {
            filterBtn.click();
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// INITIAL PAGE LOAD
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Render initial products
    renderProducts('all');

    // Add smooth scroll behavior for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Lazy load animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card, .feature-item, .category-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Scroll to top button
window.addEventListener('scroll', () => {
    const scrollBtn = document.querySelector('.scroll-to-top');
    if (window.pageYOffset > 300) {
        if (scrollBtn) scrollBtn.style.display = 'block';
    } else {
        if (scrollBtn) scrollBtn.style.display = 'none';
    }
});

// Search functionality (optional enhancement)
function searchProducts(query) {
    const results = productsData.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.model.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );
    return results;
}

// Get products by category
function getProductsByCategory(category) {
    return productsData.filter(product => product.category === category);
}

// Get featured products
function getFeaturedProducts(count = 6) {
    return productsData.slice(0, count);
}

// Analytics tracking (optional)
function trackProductView(productId) {
    // Send to analytics service
    console.log('Product viewed:', productId);
}

function trackCategoryFilter(category) {
    // Send to analytics service
    console.log('Category filtered:', category);
}
