import React from 'react';
import '../style/Categories.css';

import img1 from '../assets/luxury category 1.png';
import img2 from '../assets/luxury category 2.png';
import img3 from '../assets/luxury category 3.png';
import img4 from '../assets/luxury category 4.png';

const Categories = () => {
  return (
    <div className="categories" id="categories-section">
      <h2 className="title">Our Categories</h2>
      <div className="slider"></div>
      
      <div className="category-grid">
        <div className="category-card">
          <img src={img1} alt="Special Edition" onClick={() => openImage(img1)} />
          <div className="label">Special Edition</div>
        </div>
        <div className="category-card">
          <img src={img2} alt="Luxury Collection" onClick={() => openImage(img2)} />
          <div className="label">Luxury Collection</div>
        </div>
        <div className="category-card">
          <img src={img3} alt="Summer Edition" onClick={() => openImage(img3)} />
          <div className="label">Summer Edition</div>
        </div>
        <div className="category-card">
          <img src={img4} alt="Unique Collection" onClick={() => openImage(img4)} />
          <div className="label">Unique Collection</div>
        </div>
      </div>

     
      <div id="imageModal" className="modal" onClick={closeModal}>
        <span className="close">&times;</span>
        <img className="modal-content" id="modalImage" alt="Expanded Category" />
      </div>
    </div>
  );
};


function openImage(src) {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  modal.style.display = 'block';
  modalImg.src = src;
}


function closeModal() {
  const modal = document.getElementById('imageModal');
  modal.style.display = 'none';
}

export default Categories;
