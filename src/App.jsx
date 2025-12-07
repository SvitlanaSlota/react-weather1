import React from 'react';
import '../src/index.css'; // Імпортуємо стилі

const cities = [
  { city: 'Lisbon', temp: 21, icon: 'day-sunny', size: 'half' },
  { city: 'Paris', temp: 11, icon: 'day-rain-mix' },
  { city: 'Belgrade', temp: 15, icon: 'day-cloudy' },
  { city: 'Venice', temp: 15, icon: 'day-cloudy-high' },
  { city: 'Tel-Avive', temp: 32, icon: 'hot' },
  { city: 'Cair', temp: 21, icon: 'day-sunny' },
  { city: 'New-York', temp: 17, icon: 'day-storm-showers' },
  { city: 'New-Delhi', temp: 17, icon: 'day-rain-mix' },
  { city: 'San-Francisco', temp: 15, icon: 'day-sunny-overcast', size: 'half' },
  { city: 'Tokyo', temp: 8, icon: 'night-clear' },
  { city: 'Sydney', temp: 25, icon: 'night-partly-cloudy', size: 'full' },
];

const WeatherForecast = () => {
  
  // Функція, яка спрацьовує при кліку
  const handleCityClick = (cityName) => {
    console.log(`Ви обрали місто: ${cityName}`);
    // Або можна зробити alert(`Погода у місті ${cityName}`);
  };

  return (
    <div className="container">
      <h1>CSS Weather Forecast <i className="wi wi-sunrise"></i></h1>
      <ul>
        {cities.map((item, index) => (
          <li 
            key={index} 
            className={item.size ? item.size : ''}
            // Додаємо обробник кліку
            onClick={() => handleCityClick(item.city)}
          >
            <h4>{item.city}</h4>
            <div className="forecast">
              <span>{item.temp}°C </span>
              <i className={`wi wi-${item.icon}`}></i>
            </div>
          </li>
        ))}
      </ul>
      <p>Have a nice day...</p>
    </div>
  );
};