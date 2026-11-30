export default function CityList({ onSelectCity }) {
  const cities = [
    { key: "NewYork", name: "New York" },
    { key: "London", name: "London" },
    { key: "Tokyo", name: "Tokyo" },
  ];

  return (
    <section>
      <h2>Choose a City</h2>

      <div className="city-buttons">
        {cities.map((city) => (
          <button
            key={city.key}
            type="button"
            onClick={() => onSelectCity(city.key)}
          >
            {city.name}
          </button>
        ))}
      </div>
    </section>
  );
}