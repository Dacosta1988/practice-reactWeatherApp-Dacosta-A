import { useEffect, useRef, useState } from "react";
import { weatherData } from "../weatherData.js";

export default function CityForecast({ city }) {
  const [forecast, setForecast] = useState(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setForecast(weatherData[city] ?? null);
    }, 500);

    return () => clearTimeout(timer);
  }, [city]);

  if (!forecast) {
    return <p>Loading forecast...</p>;
  }

  return (
    <section>
      <h2>{city === "NewYork" ? "New York" : city} Forecast</h2>
      <p>{forecast.summary}</p>

      <button
        type="button"
        onClick={() =>
          detailsRef.current?.scrollIntoView({
            behavior: "smooth",
          })
        }
      >
        View Details
      </button>

      <div ref={detailsRef} className="weather-details">
        <h3>Weather Details</h3>
        <p>{forecast.details}</p>
      </div>
    </section>
  );
}