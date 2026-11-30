import { useState } from "react";
import CityList from "./components/CityList.jsx";
import CityForecast from "./components/CityForecast.jsx";
import "./App.css";

export default function App() {
  const [selectedCity, setSelectedCity] = useState("");

  return (
    <main>
      <h1>Weather App</h1>
      <p>Sample forecasts using mock weather data.</p>

      <CityList onSelectCity={setSelectedCity} />

      {selectedCity ? (
        <CityForecast key={selectedCity} city={selectedCity} />
      ) : (
        <p>Select a city to see its forecast.</p>
      )}
    </main>
  );
}