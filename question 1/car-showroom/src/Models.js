const cars = [
  { id: 1, name: "Sedan X1", price: "₹8,50,000", fuel: "Petrol", seats: 5 },
  { id: 2, name: "SUV Pro", price: "₹14,00,000", fuel: "Diesel", seats: 7 },
];

function Models() {
  return (
    <div className="page">
      <h2>Our Car Models</h2>
      <div className="cars-grid">
        {cars.map(car => (
          <div className="card" key={car.id}>
            <h3>{car.name}</h3>
            <p>Price: {car.price}</p>
            <p>Fuel: {car.fuel}</p>
            <p>Seats: {car.seats}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Models;
