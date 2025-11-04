import React, { useState } from 'react'
import axios from 'axios'
import '../css/Incomeform.css'

export default function IncomeForm(){
    const [formdata,setformdata]=useState({
        title: '',
        amount: '',
        type: 'income',
        date: '',
        category: '',
        description: ''
    })
    const handleChange=(e)=>{
        const{name,value}=e.target;
        setformdata(prev=>({
            ...prev,[name]:value
        }))
    }
   

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");
    if (Object.values(formdata).some(v => v === '')) {
      alert("Please fill all fields");
      return;
    }
 
    const response = await axios.post(
      `http://localhost:3000/users/add-income`,
      formdata,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    alert(response.data.message || "income added successfully!");
    
    setformdata({
      title: '',
      amount: '',
      type: 'income',
      date: '',
      category: '',
      description: '',
    });

  } catch (error) {
    console.error("Error adding income:", error);
    alert(error.response?.data?.message || "Something went wrong. Please try again.");
  }
};

  return (
  <div className="income-form-container">
    <form onSubmit={handleSubmit}>
      <label>Title</label>
      <input name="title" type="text" value={formdata.title} onChange={handleChange} />

      <label>Amount</label>
      <input name="amount" type="number" value={formdata.amount} onChange={handleChange} />

      <label>Type</label>
      <select name="type" id="type-select" value={formdata.type} onChange={handleChange}>
        <option value="income">Income</option>
      </select>

      <label>Date</label>
      <input name="date" type="date" value={formdata.date} onChange={handleChange} />

      <label>Category</label>
      <input name="category" type="text" value={formdata.category} onChange={handleChange} />

      <label>Description</label>
      <input name="description" type="text" value={formdata.description} onChange={handleChange} />

      <button type="submit">Add</button>
    </form>
  </div>
)

}
