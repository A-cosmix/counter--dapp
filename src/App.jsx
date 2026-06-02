import "./App.css";

function App() {
  return (
    <div>

      {/* NAVBAR */}

      <nav className="navbar">
        <h2 className="logo">HUNGERY SPOT</h2>

        <div className="nav-links">
         <a href="#home">Home</a>
<a href="#menu">Menu</a>
<a href="#about">About</a>
<a href="#gallery">Gallery</a>
<a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}

      <section id="home" className="hero">

        <div className="hero-text">
          <h1>Premium Pure Veg Fast Food</h1>

          <p>
            Taste luxury with fresh ingredients and premium flavours.
          </p>

          <a href="#menu">
<button>View Menu</button>
</a>
<a href="https://wa.me/919876543210?text=Hi%20I%20want%20to%20order%20from%20Hungry%20Spot" target="_blank">
<button className="gold-btn">Order Now</button>
</a>
        </div>

      </section>

      {/* MENU SECTION */}

      <section id="menu" className="menu">

        <h2>Popular Menu</h2>

        <div className="menu-container">

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800"
              alt="burger"
            />
            <h3>Veg Burger</h3>
            <p>₹129</p>
            <button>Order</button>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800"
              alt="pizza"
            />
            <h3>Cheese Pizza</h3>
            <p>₹199</p>
            <button>Order</button>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=800"
              alt="fries"
            />
            <h3>Peri Fries</h3>
            <p>₹99</p>
            <button>Order</button>
          </div>

        </div>

      </section>

{/* ABOUT SECTION */}
<section id="about" className="about">
  <h2>About Us</h2>
  <p>
    We serve premium quality fast food with fresh ingredients and
    amazing taste. Our mission is to make every meal delicious.
  </p>
</section>
<section className="reviews">
<h2>Customer Reviews</h2>

<div className="review-container">

<div className="review-card">
<h3>★★★★★</h3>
<p>Best burger and premium taste!</p>
<h4>- Rahul</h4>
</div>

<div className="review-card">
<h3>★★★★★</h3>
<p>Amazing food and quick delivery.</p>
<h4>- Priya</h4>
</div>

<div className="review-card">
<h3>★★★★★</h3>
<p>Luxury vibe and delicious meals.</p>
<h4>- Aman</h4>
</div>

</div>
</section>
{/* GALLERY SECTION */}

<section id="gallery" className="gallery">
  <h2>Food Gallery</h2>

  <div className="gallery-container">
    <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd" alt="food1" />
    <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591" alt="food2" />
<img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836" alt="food3" />
  </div>
</section>
  {/* CONTACT SECTION */}
<section id="contact" className="contact">
  <h2>Contact Us</h2>
  <p>📍 Delhi, India</p>
  <p>📞 +91 8273432601</p>
  <p>📧 hongeryspot@gmail.com</p>
</section>
<a
href="https://wa.me/919876543210"
className="whatsapp"
target="_blank"
>
💬
</a>
{/* FOOTER */}
<footer className="footer">
  <h3>Hungery Spot</h3>
  <p>Premium Veg Fast Food</p>
  <p>📍 Delhi | 📞 +91 8273432601</p>
  <p>© 2025 Hungery Spot. All rights reserved.</p>

  <p className="demo-note">
  ⚠ Demo Website Only – Contact number, address and details are not real.
</p>
</footer>

</div>
);
}

export default App;