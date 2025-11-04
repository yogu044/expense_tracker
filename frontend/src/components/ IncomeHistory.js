import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../css/Incomehis.css'


export default function ExpenseHistory() {
    const [income,setincome]=useState([])

    useEffect(()=>{
         const token = localStorage.getItem("token");
        axios.get("http://localhost:3000/users/get-income", {
            headers: {
                Authorization: `Bearer ${token}`,
                cache: "no-store"
            },       
        })
        .then((res)=>{
            const incomeData = res.data.data;
            setincome(Array.isArray(incomeData) ? incomeData : []);

        })
        .catch((err)=>{
            console.log(err);
        })

        
    },[])
  return (
  <div className="income-history-container">
    <table className="income-history-table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Amount</th>
          <th>Type</th>
          <th>Date</th>
          <th>Category</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {income.map(x => (
          <tr key={x.id}>
            <td>{x.title}</td>
            <td className="income-amount">{x.amount}</td>
            <td>{x.type}</td>
            <td>{x.date}</td>
            <td>{x.category}</td>
            <td>{x.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

}
