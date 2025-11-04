import React from "react";
import '../css/about.css'

export default function AboutPage() {
  return (
    <div className="about-container">
     
      <h1> Welcome to GrowFi</h1>
      <p>Your smart companion for managing money, tracking expenses, and achieving financial goals — all in one place.</p>

      <div className="features">
        <div className="feature-card">
          <h3> Track Your Spending</h3>
          <p>Get detailed insights into where your money goes each month.</p>
        </div>
        <div className="feature-card">
          <h3> Set Goals</h3>
          <p>Save for your dream vacation, a new car, or financial independence.</p>
        </div>
        <div className="feature-card">
          <h3> Smart Analytics</h3>
          <p>Our AI-driven insights help you make better financial decisions.</p>
        </div>
      </div>

      <div className="cta-buttons">
        <a href="/login" className="btn-primary">Login</a>
        <a href="/register" className="btn-secondary">Get Started</a>
      </div>
    </div>
  );
}
