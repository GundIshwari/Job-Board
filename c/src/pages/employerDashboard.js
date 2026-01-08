import React, { useState } from 'react';
import axios from 'axios';

const EmployerDashboard = () => {
  const [newJob, setNewJob] = useState({ title: '', description: '', location: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewJob({ ...newJob, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/jobs', newJob).then((response) => {
      console.log('Job posted successfully', response);
    });
  };

  return (
    <div>
      <h2>Employer Dashboard</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={newJob.title}
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          placeholder="Job Description"
          value={newJob.description}
          onChange={handleChange}
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={newJob.location}
          onChange={handleChange}
        />
        <button type="submit">Post Job</button>
      </form>
    </div>
  );
};

export default EmployerDashboard;
