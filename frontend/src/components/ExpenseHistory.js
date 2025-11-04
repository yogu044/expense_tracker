import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../css/Expensehis.css'


export default function ExpenseHistory() {
    const [expenses,setexpenses]=useState([])

    useEffect(()=>{
         const token = localStorage.getItem("token");
        axios.get("http://localhost:3000/users/get-expense", {
            headers: {
                Authorization: `Bearer ${token}`,
                cache: "no-store"
            },       
        })
        .then((res)=>{
            const expensesData = res.data.data;
            setexpenses(Array.isArray(expensesData) ? expensesData : []);

        })
        .catch((err)=>{
            console.log(err);
        })

        
    },[])
  return (
  <div className="expense-history-container">
    <table className="expense-history-table">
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
        {expenses.map(x => (
          <tr key={x.id}>
            <td>{x.title}</td>
            <td className={x.amount > 0 ? 'expense-amount-positive' : 'expense-amount-negative'}>
              {x.amount}
            </td>
            <td>{x.type}</td>
            <td>{x.date}</td>
            <td>{x.category}</td>
            <td>{x.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
}
