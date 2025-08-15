import { cars } from "../constant/featuredCars";
import ".././Style/FeaturedCars.css";

const Featured: React.FC = () => (
  <div className="featured-cars-container">
    <h2 className="featured-cars-title">Featured Cars</h2>
    <div className="featured-cars-list">
      {cars.map(car => (
        <div key={car.id} className="car-card">
          <img src={car.image} alt={car.name} className="car-image" />
          <h3 className="car-title">{car.name} {car.year}</h3>
          <div className="car-details">
            <span>{car.transmission}</span> | <span>{car.fuel}</span> | <span>{car.mileage}</span>
          </div>
          <span className="car-price">{car.price}</span>
          <span className="car-monthly">{car.monthly}</span>
        </div>
      ))}
    </div>
  </div>
);

export default Featured;