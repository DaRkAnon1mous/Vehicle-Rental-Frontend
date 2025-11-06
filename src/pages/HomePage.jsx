import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { getAllVehicles } from "../api/vehicle";
import VehicleCarousel from "../components/VehicleCarousel";
import HomeVehicleCard from "../components/HomeVehicleCard";
import NavBar from "../components/NavBar";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import "./HomePage.css";

const partnerLogos = [
  { name: "Partner1", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Google-flutter-logo.svg" },
  { name: "Partner2", logo: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo_TV_2015.png" },
  { name: "Partner3", logo: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" },
];

const HomePage = () => {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);
  const [vehicles, setVehicles] = useState([]);

  // Sample reviews and FAQs now use t() for translation
  const sampleReviews = [
    {
      name: t("review1_name"),
      rating: 5,
      text: t("review1_text"),
    },
    {
      name: t("review2_name"),
      rating: 4,
      text: t("review2_text"),
    },
    {
      name: t("review3_name"),
      rating: 5,
      text: t("review3_text"),
    },
  ];

  const sampleFaqs = [
    {
      q: t("faq1_q"),
      a: t("faq1_a"),
    },
    {
      q: t("faq2_q"),
      a: t("faq2_a"),
    },
    {
      q: t("faq3_q"),
      a: t("faq3_a"),
    },
  ];

  // Fetch vehicles once on mount
  useEffect(() => {
    getAllVehicles().then((res) => {
      const arr = res.data || [];
      setVehicles(arr.slice(0, 10)); // Show only 10 on home
    });
  }, []);

  // Inventory: Random 6 vehicles from the list
  function getRandomSample(arr, size) {
    return [...arr].sort(() => 0.5 - Math.random()).slice(0, size);
  }
  const inventoryVehicles = getRandomSample(vehicles, 6);

  return (
    <div className="hp-root">
      <NavBar />

      {/* Hero Section */}
      <header className="hp-hero">
        <div className="hp-hero-content">
          <h1>
            {t("find_your_next_ride")} <span className="hp-brand">VeRent</span>
          </h1>
          <p>{t("affordable_reliable_flexible")}</p>
        </div>
      </header>

      {/* Vehicle Carousel */}
      <section className="hp-vehicle-scroll-section hp-fullwidth-section">
        <h2 className="hp-section-title">{t("featured_vehicles")}</h2>
        <VehicleCarousel vehicles={vehicles} />
      </section>

      {/* Inventory Section */}
      <section className="hp-inventory-section hp-fullwidth-section">
        <h2 className="hp-section-title">Inventory</h2>
        <div className="hp-inventory-grid">
          {inventoryVehicles.map((v, i) => (
            <HomeVehicleCard vehicle={v} key={v.id || i} />
          ))}
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="hp-reviews-section hp-fullwidth-section">
        <h2 className="hp-section-title">{t("customer_reviews")}</h2>
        <div className="hp-reviews-scroll">
          {sampleReviews.map((rev, idx) => (
            <div className="hp-review-card" key={idx}>
              <div className="hp-review-stars">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <span key={i} className="hp-star">&#9733;</span>
                ))}
                {Array.from({ length: 5 - rev.rating }).map((_, i) => (
                  <span key={i} className="hp-star hp-star-empty">&#9734;</span>
                ))}
              </div>
              <div className="hp-review-text">"{rev.text}"</div>
              <div className="hp-review-name">- {rev.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="hp-partners-section hp-fullwidth-section">
        <h2 className="hp-section-title">{t("our_partners")}</h2>
        <div className="hp-partners-list">
          {partnerLogos.map((p, i) => (
            <div key={i} className="hp-partner-logo">
              <img src={p.logo} alt={p.name} />
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="hp-faq-section hp-fullwidth-section">
        <h2 className="hp-section-title">{t("faqs")}</h2>
        <div className="hp-faq-list">
          {sampleFaqs.map((faq, i) => (
            <div className="hp-faq-item" key={i}>
              <div className="hp-faq-q">{faq.q}</div>
              <div className="hp-faq-a">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section className="hp-about-section hp-fullwidth-section">
        <h2 className="hp-section-title">About VeRent</h2>
        <div className="hp-about-content">
          <p>
            <b>VeRent</b> is your trusted partner for affordable, reliable, and flexible vehicle rentals across multiple cities. 
            We offer a diverse fleet of cars, bikes, and specialty vehicles for every need—be it daily commuting, business travel, or adventure trips.
          </p>
          <p>
            <b>What we do:</b> We simplify mobility by connecting users to a variety of vehicles through a smooth digital experience. 
            You can browse, compare, and book your desired ride in minutes.
          </p>
          <p>
            <b>How we do it:</b> Our platform leverages smart technology to ensure real-time availability, transparent pricing, and seamless booking. 
            We partner with trusted suppliers and maintain our fleet to the highest standards for your comfort and safety.
          </p>
          <p>
            Our dedicated support team is always here for you. If you have any questions or need assistance, feel free to <Link to="/contact">Contact Us</Link>.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;