import React from 'react';
import useFavouriteStore from '../store/Favorite.store';
import './Favourite.css'
function Favourite() {
  const { favourites, removeFavourite } = useFavouriteStore();

  return (
    <div className="card-wrapper">
      <h1 className="card-title">Favourite Cars</h1>
      {favourites.length === 0 ? (
        <p>No favourite cars added.</p>
      ) : (
        <div className="card-grid">
          {favourites.map((car) => (
            <div key={car.id} className="card">
              <img src={car.image} alt={car.name} className="card-image" />
              <div className="card-body">
                <h3 className="card-name">{car.name}</h3>
                <p className="card-price">{car.price}</p>
                <button className="fav-btn" onClick={() => removeFavourite(car.id)}>🗑 Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favourite;
