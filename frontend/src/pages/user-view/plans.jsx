import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPlans } from '../../store/admin'


const Plans = () => {
  const dispatch = useDispatch();

  // Get plans state from Redux
  const { plans = [], loading, error } = useSelector((state) => state.plan);

  // Fetch plans on component mount
  useEffect(() => {
    dispatch(fetchPlans());
  }, [dispatch]);

  if (loading) return <p className="text-center mt-10">Loading plans...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="max-w-4xl mx-auto p-4 mt-10 bg-white shadow-md rounded-md">
      <h2 className="text-2xl font-bold mb-4">All Plans</h2>

      {plans.length === 0 ? (
        <p>No plans available.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Name</th>
              <th className="border p-2">Speed (Mbps)</th>
              <th className="border p-2">Quota (GB)</th>
              <th className="border p-2">Price (₹)</th>
              <th className="border p-2">Validity (days)</th>
            </tr>
          </thead>
          <tbody>
            {plans.map((plan) => (
              <tr key={plan._id} className="text-center">
                <td className="border p-2">{plan.name}</td>
                <td className="border p-2">{plan.speed}</td>
                <td className="border p-2">{plan.quota}</td>
                <td className="border p-2">{plan.price}</td>
                <td className="border p-2">{plan.validity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Plans;
