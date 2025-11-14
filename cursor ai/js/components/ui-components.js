import {
  heroBanners,
  categories,
  featuredBrands,
  loyaltyPerks,
  products,
  coupons,
  orders,
  adminStats,
} from "../data/mockData.js";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const renderStats = (stats = []) =>
  stats
    .map(
      (stat) => `
      <article class="metric-card glass">
        <p class="metric-label">${stat.label}</p>
        <p class="metric-value">${stat.value}</p>
      </article>
    `
    )
    .join("");

export const Navbar = () => `
  <div class="nav__grid">
    <a class="brand" href="index.html">Nova Commerce</a>
    <div class="mega-menu-trigger" data-nav="categories">
      <span>Shop</span>
      <i class="ri-arrow-down-s-line"></i>
      <div class="mega-menu">
        <div class="mega-menu__grid">
          ${categories
            .map(
              (cat) => `
                <a class="mega-menu__item" href="products.html?category=${cat.id}">
                  <i class="${cat.icon}"></i>
                  <div>
                    <p>${cat.name}</p>
                    <small>${cat.items} curated items</small>
                  </div>
                </a>
              `
            )
            .join("")}
        </div>
      </div>
    </div>
    <div class="nav__actions">
      <button class="ghost" data-action="search">
        <i class="ri-search-2-line"></i>
      </button>
      <a href="wishlist.html" class="ghost">
        <i class="ri-heart-3-line"></i>
      </a>
      <a href="compare.html" class="ghost">
        <i class="ri-shuffle-line"></i>
      </a>
      <a href="cart.html" class="pill pill--ghost">
        <i class="ri-shopping-bag-3-line"></i>
        Cart
      </a>
      <button class="pill" data-toggle-theme>
        <i class="ri-contrast-2-line"></i>
        Theme
      </button>
      <a href="auth.html" class="pill pill--accent">Sign In</a>
    </div>
  </div>
`;

export const SearchBar = () => `
  <div class="search-shell glass">
    <i class="ri-search-2-line"></i>
    <input type="search" id="smart-search" placeholder="Search premium tech, fashion, wellness, and more" aria-label="Search products" autocomplete="off" />
    <button class="ghost" data-clear-search aria-label="Clear search">
      <i class="ri-close-line"></i>
    </button>
    <div class="search-suggestions" id="search-suggestions" role="listbox"></div>
  </div>
`;

export const Hero = () => {
  const banner = heroBanners[0];
  return `
    <section class="hero glass">
      <div class="hero__content">
        <p class="eyebrow">Premium marketplace</p>
        <h1>${banner.title}</h1>
        <p>${banner.subtitle}</p>
        <div class="hero__actions">
          <a class="pill" href="products.html">${banner.ctaPrimary}</a>
          <a class="pill pill--ghost" href="products.html?tag=premium">${banner.ctaSecondary}</a>
        </div>
        <div class="hero__stats">
          ${renderStats(banner.stats)}
        </div>
      </div>
      <figure class="hero__media">
        <img src="${banner.image}" alt="Premium shopping" loading="lazy"/>
      </figure>
    </section>
  `;
};

export const CategoryShowcase = () => `
  <section class="section">
    <header class="section__header">
      <div>
        <p class="eyebrow">Curated universes</p>
        <h2>Shop by category</h2>
      </div>
      <a href="products.html" class="link">View all</a>
    </header>
    <div class="category-grid">
      ${categories
        .map(
          (cat) => `
            <article class="category-card glass">
              <i class="${cat.icon}"></i>
              <div>
                <p class="category-name">${cat.name}</p>
                <p class="category-meta">${cat.items} handpicked items</p>
              </div>
              <a href="products.html?category=${cat.id}" aria-label="Shop ${cat.name}">
                <i class="ri-arrow-right-up-line"></i>
              </a>
            </article>
          `
        )
        .join("")}
    </div>
  </section>
`;

export const ProductCard = (product) => `
  <article class="product-card glass">
    <div class="product-media">
      <img src="${product.images[0]}" alt="${product.name}" loading="lazy"/>
      <span class="badge">${product.badge}</span>
      <button class="ghost fav-btn" data-product="${product.id}">
        <i class="ri-heart-3-line"></i>
      </button>
    </div>
    <div class="product-copy">
      <p class="product-category">${product.brand}</p>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <ul class="product-specs">
        ${product.specs.map((spec) => `<li>${spec}</li>`).join("")}
      </ul>
    </div>
    <div class="product-meta">
      <div>
        <p class="price">${currency.format(product.price)}</p>
        <p class="rating"><i class="ri-star-fill"></i> ${product.rating} (${product.reviews})</p>
      </div>
      <div class="product-actions">
        <a class="pill pill--ghost" href="product.html?id=${product.id}">View</a>
        <a class="pill pill--accent" href="cart.html">Add to cart</a>
      </div>
    </div>
  </article>
`;

export const ProductGrid = (title, tagLine, items = products) => `
  <section class="section">
    <header class="section__header">
      <div>
        <p class="eyebrow">${tagLine}</p>
        <h2>${title}</h2>
      </div>
      <div class="section__actions">
        <button class="ghost"><i class="ri-layout-grid-line"></i></button>
        <button class="ghost"><i class="ri-list-check-2"></i></button>
        <a class="link" href="products.html">See all</a>
      </div>
    </header>
    <div class="product-grid">
      ${items.map((product) => ProductCard(product)).join("")}
    </div>
  </section>
`;

export const BrandPromotion = () => `
  <section class="section section--brand glass">
    <div class="brand-banner">
      <div>
        <p class="eyebrow">Brand story</p>
        <h2>Meet the makers elevating modern living</h2>
        <p>
          We partner with independent labels and heritage houses to co-create premium drops with full traceability, ethical production, and immersive storytelling.
        </p>
        <div class="loyalty-banner">
          <div>
            <p class="eyebrow">Loyalty benefits</p>
            <h3>Nova Prime</h3>
          </div>
          <div class="loyalty-perks">
            ${loyaltyPerks
              .map(
                (perk) => `
                  <article>
                    <p>${perk.label}</p>
                    <strong>${perk.value}</strong>
                  </article>
                `
              )
              .join("")}
          </div>
        </div>
        <div class="brand-actions">
          <a class="pill pill--accent" href="products.html?tag=brand-story">Explore collaborations</a>
          <a class="pill pill--ghost" href="products.html?tag=video-story">Watch campaign</a>
        </div>
      </div>
      <figure>
        <video src="https://cdn.coverr.co/videos/coverr-woman-scanning-the-room-8907/1080p.mp4" autoplay muted loop playsinline></video>
      </figure>
    </div>
    <div class="brand-carousel">
      ${featuredBrands
        .map(
          (brand) => `
            <article class="brand-card glass">
              <img src="${brand.logo}" alt="${brand.name}" loading="lazy"/>
              <div>
                <p>${brand.name}</p>
                <small>${brand.tagline}</small>
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  </section>
`;

export const DealsSection = () => `
  <section class="section section--deals">
    <header class="section__header">
      <div>
        <p class="eyebrow">Premium savings</p>
        <h2>Popular deals & coupons</h2>
      </div>
      <a href="products.html?tag=deals" class="link">Redeem</a>
    </header>
    <div class="coupon-grid">
      ${coupons
        .map(
          (coupon) => `
            <article class="coupon-card glass">
              <div>
                <p>${coupon.title}</p>
                <strong>${coupon.code}</strong>
              </div>
              <p>${coupon.expiry}</p>
              <button class="pill pill--ghost" data-copy="${coupon.code}">Copy</button>
            </article>
          `
        )
        .join("")}
    </div>
  </section>
`;

export const Footer = () => `
  <div class="footer-grid">
    <article>
      <a class="brand" href="index.html">Nova Commerce</a>
      <p>Premium, human, and future-forward shopping for discerning buyers.</p>
      <form class="newsletter">
        <label for="newsletter">Stay in the loop</label>
        <div class="newsletter__field">
          <input type="email" id="newsletter" placeholder="work@email.com" required/>
          <button class="pill pill--accent" type="submit">Join</button>
        </div>
      </form>
    </article>
    <article>
      <p class="eyebrow">Support</p>
      <ul>
        <li><a href="#">Help center</a></li>
        <li><a href="#">Track order</a></li>
        <li><a href="#">Returns</a></li>
        <li><a href="#">Corporate gifting</a></li>
      </ul>
    </article>
    <article>
      <p class="eyebrow">Company</p>
      <ul>
        <li><a href="#">About</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Press</a></li>
        <li><a href="#">Sustainability</a></li>
      </ul>
    </article>
    <article>
      <p class="eyebrow">Connect</p>
      <div class="social-row">
        <a href="#"><i class="ri-instagram-line"></i></a>
        <a href="#"><i class="ri-linkedin-line"></i></a>
        <a href="#"><i class="ri-facebook-circle-line"></i></a>
        <a href="#"><i class="ri-youtube-line"></i></a>
      </div>
      <p class="eyebrow">Contact</p>
      <p>support@nova.studio</p>
    </article>
  </div>
  <p class="footer-note">© ${new Date().getFullYear()} Nova Commerce • Crafted with intention</p>
`;

export const ProductFilters = () => `
  <aside class="filters glass">
    <div class="filter-group">
      <label>Price</label>
      <input type="range" min="0" max="3000" value="1200" step="50"/>
      <div class="filter-inline">
        <input type="number" value="100" min="0"/>
        <span>to</span>
        <input type="number" value="1500" max="5000"/>
      </div>
    </div>
    <div class="filter-group">
      <label>Rating</label>
      <div class="chip-row">
        <button class="chip active">4★ & up</button>
        <button class="chip">3★ & up</button>
        <button class="chip">All</button>
      </div>
    </div>
    <div class="filter-group">
      <label>Brand</label>
      <ul>
        ${[...new Set(products.map((p) => p.brand))]
          .map(
            (brand) => `
              <li>
                <label>
                  <input type="checkbox" checked/>
                  <span>${brand}</span>
                </label>
              </li>
            `
          )
          .join("")}
      </ul>
    </div>
    <div class="filter-group">
      <label>Category</label>
      ${categories
        .map(
          (cat) => `
            <label class="toggle">
              <span>${cat.name}</span>
              <input type="checkbox" checked/>
              <span class="toggle-switch"></span>
            </label>
          `
        )
        .join("")}
    </div>
  </aside>
`;

export const ProductDetail = (product = products[0]) => `
  <section class="product-detail glass">
    <div class="gallery">
      ${product.images
        .map(
          (image) => `
            <figure>
              <img src="${image}" alt="${product.name}" loading="lazy"/>
            </figure>
          `
        )
        .join("")}
    </div>
    <div class="detail-copy">
      <p class="eyebrow">${product.brand}</p>
      <h1>${product.name}</h1>
      <p>${product.description}</p>
      <div class="rating">
        <i class="ri-star-fill"></i> ${product.rating} • ${product.reviews} reviews
      </div>
      <div class="price">${currency.format(product.price)}</div>
      <div class="spec-grid">
        ${product.specs.map((spec) => `<span class="chip">${spec}</span>`).join("")}
      </div>
      <div class="cta-stack">
        <a class="pill pill--accent" href="checkout.html">Buy now</a>
        <a class="pill pill--ghost" href="cart.html">Add to cart</a>
        <button class="pill" data-action="wishlist">Wishlist</button>
      </div>
      <div class="assurance">
        <p><i class="ri-shield-check-line"></i> 2-year global warranty</p>
        <p><i class="ri-truck-line"></i> Express carbon-neutral shipping</p>
      </div>
    </div>
  </section>
`;

export const CartOverview = () => `
  <section class="section">
    <header class="section__header">
      <div>
        <p class="eyebrow">Your handpicked items</p>
        <h2>Shopping cart</h2>
      </div>
      <a href="products.html" class="link">Continue shopping</a>
    </header>
    <div class="cart-grid">
      <div class="cart-list glass">
        ${products
          .slice(0, 2)
          .map(
            (product) => `
              <article class="cart-item">
                <img src="${product.images[0]}" alt="${product.name}" loading="lazy"/>
                <div>
                  <h3>${product.name}</h3>
                  <p>${product.brand}</p>
                  <p class="price">${currency.format(product.price)}</p>
                  <div class="qty">
                    <button>-</button>
                    <input type="number" value="1" min="1"/>
                    <button>+</button>
                  </div>
                </div>
                <button class="ghost"><i class="ri-delete-bin-line"></i></button>
              </article>
            `
          )
          .join("")}
      </div>
      <div class="summary glass">
        <h3>Order summary</h3>
        <ul>
          <li><span>Subtotal</span><strong>$2,698</strong></li>
          <li><span>Shipping</span><strong>FastPass Free</strong></li>
          <li><span>Taxes</span><strong>$132</strong></li>
        </ul>
        <div class="total">
          <span>Total</span>
          <strong>$2,830</strong>
        </div>
        <a class="pill pill--accent" href="checkout.html">Proceed to checkout</a>
        <button class="pill pill--ghost">Apply coupon</button>
      </div>
    </div>
  </section>
`;

export const CheckoutFlow = () => `
  <section class="section section--split">
    <div class="glass">
      <header class="section__header">
        <div>
          <p class="eyebrow">Secure checkout</p>
          <h2>Shipping details</h2>
        </div>
      </header>
      <form class="form-grid">
        <label>Full name<input type="text" placeholder="Nova Customer"/></label>
        <label>Phone<input type="tel" placeholder="+1 987 654 3210"/></label>
        <label>Email<input type="email" placeholder="premium@nova.studio"/></label>
        <label>Address<textarea placeholder="456 Hudson Street, New York, NY"></textarea></label>
        <label>Delivery notes<textarea placeholder="Leave with concierge"></textarea></label>
      </form>
    </div>
    <div class="glass">
      <header class="section__header">
        <div>
          <p class="eyebrow">Payment</p>
          <h2>Secure gateway</h2>
        </div>
      </header>
      <div class="payment-gateway">
        <div class="card-preview">
          <p>Nova Platinum</p>
          <p>**** 8899</p>
          <p>Valid 12/28</p>
        </div>
        <form class="form-grid">
          <label>Card name<input type="text" placeholder="Nova Prime"/></label>
          <label>Card number<input type="text" placeholder="4242 4242 4242 4242"/></label>
          <div class="form-inline">
            <label>Expiry<input type="text" placeholder="12/28"/></label>
            <label>CVV<input type="password" placeholder="***"/></label>
          </div>
        </form>
        <button class="pill pill--accent">Pay securely</button>
      </div>
    </div>
  </section>
`;

export const OrderTracking = () => {
  const order = orders[0];
  return `
    <section class="section glass">
      <header class="section__header">
        <div>
          <p class="eyebrow">Order updates</p>
          <h2>${order.product}</h2>
        </div>
        <div>
          <p>${order.id}</p>
          <p>${order.eta}</p>
        </div>
      </header>
      <div class="timeline">
        ${order.steps
          .map(
            (step, index) => `
              <article class="timeline__step ${index <= order.statusIndex ? "active" : ""}">
                <div class="timeline__dot"></div>
                <div>
                  <p>${step}</p>
                  <small>Nov 14, 10:${index}0 AM</small>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
};

export const AuthPanels = () => `
  <section class="section auth">
    <div class="glass">
      <h2>Sign in</h2>
      <form class="form-grid">
        <label>Email<input type="email" placeholder="you@brand.com"/></label>
        <label>Password<input type="password" placeholder="••••••••"/></label>
        <button class="pill pill--accent" type="button">Login</button>
        <button class="pill pill--ghost" type="button">Login with OTP</button>
      </form>
    </div>
    <div class="glass">
      <h2>Create account</h2>
      <form class="form-grid">
        <label>Full name<input type="text"/></label>
        <label>Email<input type="email"/></label>
        <label>Password<input type="password"/></label>
        <button class="pill" type="button">Create account</button>
      </form>
    </div>
    <div class="glass">
      <h2>OTP login</h2>
      <form class="form-grid">
        <label>Mobile number<input type="tel" placeholder="+1 123 456 7890"/></label>
        <button class="pill pill--accent" type="button">Send OTP</button>
        <label>Enter OTP<input type="number" placeholder="123456"/></label>
        <button class="pill" type="button">Verify</button>
      </form>
    </div>
  </section>
`;

export const ProfileSection = () => `
  <section class="section profile glass">
    <header>
      <div>
        <p class="eyebrow">Profile</p>
        <h2>Nova Prime Member</h2>
        <p>Lifetime spend $28,400 • Loyalty tier Black</p>
      </div>
      <button class="pill pill--ghost">Edit</button>
    </header>
    <div class="profile-grid">
      <article>
        <h3>Saved addresses</h3>
        <p>456 Hudson Street, New York</p>
        <p>221 Baker Street, London</p>
      </article>
      <article>
        <h3>Payment methods</h3>
        <p>Nova Platinum •••• 8899</p>
        <p>Apple Pay</p>
      </article>
      <article>
        <h3>Recent activity</h3>
        <p>Wishlist synced • 2m ago</p>
        <p>Order #ORD-98345 • Delivered</p>
      </article>
    </div>
  </section>
`;

export const AdminDashboard = () => `
  <section class="section admin glass">
    <header class="section__header">
      <div>
        <p class="eyebrow">Control tower</p>
        <h2>Admin overview</h2>
      </div>
      <button class="pill pill--ghost">Download report</button>
    </header>
    <div class="admin-grid">
      <article class="metric-card">
        <p>Revenue</p>
        <h3>${adminStats.revenue}</h3>
        <small>+18% vs last month</small>
      </article>
      <article class="metric-card">
        <p>Inventory health</p>
        <h3>${adminStats.inventoryHealth}</h3>
        <small>Low stock alerts: 12</small>
      </article>
      <article class="metric-card">
        <p>Orders</p>
        <h3>${adminStats.orders}</h3>
        <small>Peak hour: 9PM UTC</small>
      </article>
      <article class="metric-card">
        <p>Offers</p>
        <h3>${adminStats.offers}</h3>
        <small>Active campaigns</small>
      </article>
      <article class="metric-card">
        <p>Coupons</p>
        <h3>${adminStats.coupons}</h3>
        <small>High usage</small>
      </article>
      <article class="metric-card">
        <p>Users</p>
        <h3>${adminStats.users}</h3>
        <small>+6K today</small>
      </article>
    </div>
    <div class="admin-panels">
      <article>
        <h3>Product pipeline</h3>
        <ul>
          <li>32 pending approvals</li>
          <li>5 flagged for QA</li>
          <li>12 awaiting launch assets</li>
        </ul>
      </article>
      <article>
        <h3>Inventory watchlist</h3>
        <ul>
          <li>Halo XR bands • 22 units</li>
          <li>Velox helmets • 18 units</li>
        </ul>
      </article>
      <article>
        <h3>Campaign scheduler</h3>
        <ul>
          <li>Black Friday drop • Nov 24</li>
          <li>Wellness week • Dec 04</li>
        </ul>
      </article>
    </div>
  </section>
`;

export const WishlistSection = () => `
  <section class="section glass">
    <header class="section__header">
      <div>
        <p class="eyebrow">Saved for later</p>
        <h2>Wishlist</h2>
      </div>
      <div class="chip-row">
        <button class="chip active">All</button>
        <button class="chip">Tech</button>
        <button class="chip">Interiors</button>
      </div>
    </header>
    <div class="product-grid">
      ${products.slice(0, 3).map((product) => ProductCard(product)).join("")}
    </div>
  </section>
`;

export const CompareSection = () => `
  <section class="section glass">
    <header class="section__header">
      <div>
        <p class="eyebrow">Smart compare</p>
        <h2>Product intelligence</h2>
      </div>
      <button class="pill pill--ghost">Add product</button>
    </header>
    <div class="compare-grid">
      ${products
        .slice(0, 3)
        .map(
          (product) => `
            <article class="compare-card">
              <h3>${product.name}</h3>
              <p>${product.brand}</p>
              <p class="price">${currency.format(product.price)}</p>
              <ul>
                ${product.specs.map((spec) => `<li>${spec}</li>`).join("")}
              </ul>
              <p class="rating"><i class="ri-star-fill"></i> ${product.rating}</p>
              <a href="product.html?id=${product.id}" class="link">View</a>
            </article>
          `
        )
        .join("")}
    </div>
  </section>
`;

export const RecentlyViewed = () => `
  <section class="section">
    <header class="section__header">
      <div>
        <p class="eyebrow">Continue your journey</p>
        <h2>Recently viewed</h2>
      </div>
    </header>
    <div class="product-grid product-grid--compact">
      ${products.slice(1, 4).map((product) => ProductCard(product)).join("")}
    </div>
  </section>
`;

