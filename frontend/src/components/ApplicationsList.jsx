import React, { useEffect, useState } from 'react';
import { listApps } from '../lib/api';

const ApplicationsList = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await listApps();
        setApps(data);
      } catch (error) {
        console.error("Error fetching applications:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Job Applications</h1>
      {apps.length === 0 ? (
        <p>No applications found.</p>
      ) : (
        <ul>
          {apps.map(app => (
            <li key={app.id}>
              {app.company} - {app.position} ({app.status})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ApplicationsList;
