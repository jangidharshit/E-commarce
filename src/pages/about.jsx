import React from 'react';
import '../style/about.css';

function About() {
  return (
    <div className="about-wrapper">
      <h2 className="about-title">About Aashi Fashion</h2>

      <div className="about-card">
        <h3>Our Mission</h3>
        <p>
          We aim to revolutionize fashion by offering trendy, high-quality clothing at affordable prices.
          Aashi Fashion brings comfort and elegance together.
        </p>
      </div>

      <div className="about-card">
        <h3>Our Journey</h3>
        <p>
          Started in 2024, we’ve quickly grown into a community of passionate fashion lovers.
          With customer-first service and handpicked designs, we're building something unique.
        </p>
      </div>

      <div className="about-card">
        <h3>Get in Touch</h3>
        <p>Email: support@aashifashion.com</p>
        <p>Phone: +91 98765 43210</p>
      </div>
    </div>
  );
}

export default About;
