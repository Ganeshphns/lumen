import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPlan } from '../../store/admin';


const NewPlans = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.plan);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    speed: '',
    quota: '',
    price: '',
    validity: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Convert numbers to proper type
    const planData = {
      ...formData,
      speed: Number(formData.speed),
      quota: Number(formData.quota),
      price: Number(formData.price),
      validity: Number(formData.validity)
    };

    dispatch(createPlan(planData))
      .unwrap()
      .then(() => {
        alert('Plan created successfully!');
        setFormData({
          name: '',
          description: '',
          speed: '',
          quota: '',
          price: '',
          validity: ''
        });
      })
      .catch((err) => {
        console.error(err);
        alert('Failed to create plan: ' + err);
      });
  };

  return (
    <div className="max-w-md mx-auto p-4 shadow-md mt-10 bg-white rounded-md">
      <h2 className="text-2xl font-bold mb-4">Create New Plan</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="name"
          placeholder="Plan Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="number"
          name="speed"
          placeholder="Speed (Mbps)"
          value={formData.speed}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="quota"
          placeholder="Data Quota (GB)"
          value={formData.quota}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price (₹)"
          value={formData.price}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="validity"
          placeholder="Validity (days)"
          value={formData.validity}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Create Plan'}
        </button>
        {error && <p className="text-red-500">{error}</p>}
      </form>
    </div>
  );
};

export default NewPlans;
