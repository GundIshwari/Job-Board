import React, { useEffect, useState } from 'react';
import axios from 'axios';

const HomePage = () => {
  const [featuredJobs, setFeaturedJobs] = useState([]);

  useEffect(() => {
    axios.get('/api/jobs').then((response) => setFeaturedJobs(response.data));
  }, []);

  return (
    <div>
      <h1>Welcome to the Job Board</h1>
      <h2>Featured Jobs</h2>
      <div>
        {featuredJobs.map((job) => (
          <div key={job._id}>
            <h3>{job.title}</h3>
            <p>{job.company}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
