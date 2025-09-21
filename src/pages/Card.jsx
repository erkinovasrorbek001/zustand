 
 import React from 'react';
import './Card.css';
import useFavouriteStore from '../store/Favorite.store';

function Card() {
  const addFavourite = useFavouriteStore((state) => state.addFavourite);

 const data = [
    { id: 1, name: "BMW M5", price: "$80,000", image: "https://i.ytimg.com/vi/b5u1Uh6D2UA/maxresdefault.jpg" },
    { id: 2, name: "Mercedes AMG", price: "$90,000", image: "https://frankfurt.apollo.olxcdn.com/v1/files/qdh3p7zotd0r1-UZ/image;s=1080x1086" },
    { id: 3, name: "Audi RS7", price: "$85,000", image: "https://storage.kun.uz/source/slide35263asdfg3.jpg" },
    { id: 4, name: "Tesla Model S", price: "$100,000", image: "https://i.ytimg.com/vi/tpa-r8EHVKI/maxresdefault.jpg" },
    { id: 5, name: "Lamborghini Huracan", price: "$200,000", image: "https://storage.kun.uz/source/slide35263asdfg3.jpg" },
    { id: 6, name: "Ferrari 488", price: "$220,000", image: "https://avatars.mds.yandex.net/get-pdb/33827/2a8b76f6-c8f9-460f-960d-86c1509eb016/orig" },
    { id: 7, name: "Porsche 911", price: "$150,000", image: "https://imgp24.ru/i/u_items/thumbs/16248613618723224_384.jpg" },
    { id: 8, name: "Range Rover Sport", price: "$95,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAS0wAqJzFTELR1YoEsjg_VsB-p6XsgDJw2w&s" },
  ];

  return (
    <div className="card-wrapper">
      <h1 className="card-title">Available Cars</h1>
      <div className="card-grid">
        {data.map(car => (
          <div key={car.id} className="card">
            <img src={car.image} alt={car.name} className="card-image" />
            <div className="card-body">
              <h3 className="card-name">{car.name}</h3>
              <p className="card-price">{car.price}</p>
              <button className="fav-btn" onClick={() => addFavourite(car)}>❤️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;

 