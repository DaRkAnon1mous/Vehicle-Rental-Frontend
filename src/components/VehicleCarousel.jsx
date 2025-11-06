import React, { useRef, useEffect, useState } from "react";
import HomeVehicleCard from "./HomeVehicleCard";
import "./VehicleCarousel.css";

// Number of cards to show at once
const getCardsToShow = () => (window.innerWidth < 900 ? 1 : window.innerWidth < 1300 ? 2 : 3);

const VehicleCarousel = ({ vehicles }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(getCardsToShow());
  const intervalRef = useRef();

  // Responsive design: update cardsToShow on resize
  useEffect(() => {
    const onResize = () => setCardsToShow(getCardsToShow());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    if (!vehicles || vehicles.length <= cardsToShow) return;
    intervalRef.current = setInterval(() => {
      setActiveIdx((i) => (i + cardsToShow) % vehicles.length);
    }, 3900);
    return () => clearInterval(intervalRef.current);
  }, [vehicles.length, cardsToShow]);

  // Navigation
  const prev = () => {
    setActiveIdx((i) =>
      (i - cardsToShow + vehicles.length) % vehicles.length
    );
  };
  const next = () => {
    setActiveIdx((i) => (i + cardsToShow) % vehicles.length);
  };

  // Calculate which indices to show (wrap around)
  const visibleVehicles = [];
  for (let i = 0; i < cardsToShow; i++) {
    const idx = (activeIdx + i) % vehicles.length;
    visibleVehicles.push(vehicles[idx]);
  }

  if (!vehicles || vehicles.length === 0) return null;

  return (
    <div className="vehicle-carousel-root multi">
      <button className="carousel-arrow left" onClick={prev}>
        &lt;
      </button>
      <div className="carousel-cards-row">
        {visibleVehicles.map((vehicle, i) => (
          <div className="carousel-card-outer multi" key={vehicle.id || i}>
            <HomeVehicleCard vehicle={vehicle} />
          </div>
        ))}
      </div>
      <button className="carousel-arrow right" onClick={next}>
        &gt;
      </button>
      <div className="carousel-dots">
        {Array.from({ length: vehicles.length }).map((_, idx) => (
          <span
            key={idx}
            className={`carousel-dot${activeIdx === idx ? " active" : ""}`}
            onClick={() => setActiveIdx(idx)}
          />
        ))}
      </div>
    </div>
  );
};

export default VehicleCarousel;