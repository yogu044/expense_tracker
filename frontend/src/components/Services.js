import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Services.css'

export default function Services() {
  const navigate = useNavigate();
  return (
    <div className="services-container">
      <h2>The available services are</h2>
      <div className="service-item">
        <h3>Income History</h3>
        <button onClick={() => navigate('/income-history')}>Click</button>
      </div>
      <div className="service-item">
        <h3>Expense History</h3>
        <button onClick={() => navigate('/expense-history')}>Click</button>
      </div>
      
      
      <div className="service-item">
        <h3>Bank</h3>
        <button onClick={() => navigate('/bank')}>Click</button>
      </div>
      <div className="service-item">
        <h3>Loan</h3>
        <button onClick={() => navigate('/loan')}>Click</button>
      </div>
      <div className="service-item">
        <h3>Goals</h3>
        <button onClick={() => navigate('/goals')}>Click</button>
      </div>
      <div className="service-item">
        <h3>Investments</h3>
        <button onClick={() => navigate('/investment')}>Click</button>
      </div>
      <div className="more">
        <h4>More coming soon...</h4>
      </div>
    </div>
  );
}
