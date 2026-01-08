import React, { useEffect, useState } from 'react';
import axios from 'axios';

const JobListingsPage = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get('/api/jobs').then((response) => setJobs(response.data));
  }, []);

  return (
    <div>
      <h2>Job Listings</h2>
      {jobs.map((job) => (
        <div key={job._id}>
          <h3>{job.title}</h3>
          <p>{job.company}</p>
          <a href={`/jobs/${job._id}`}>View Details</a>
        </div>
      ))}
    </div>
  );
};

export default JobListingsPage;
