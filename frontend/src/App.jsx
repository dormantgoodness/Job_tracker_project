import { useState, useEffect } from 'react';
import { listApps, createApp, updateApp, deleteApp, fetchStats } from './lib/api';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [editing, setEditing] = useState(null);
  const [stats, setStats] = useState({});
  const [form, setForm] = useState({ company: '', position: '', status: 'APPLIED', deadline: '', notes: '' });

  const fetchData = async () => {
    try {
      const apps = await listApps();
      setApplications(apps);
      const statsData = await fetchStats();
      setStats(statsData);
    } catch (err) {
      console.error("Error fetching data:", err.response?.data || err.message);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateApp(editing.id, form);
        setEditing(null);
      } else {
        await createApp(form);
      }
      setForm({ company: '', position: '', status: 'APPLIED', deadline: '', notes: '' });
      fetchData();
    } catch (err) {
      console.error('Error submitting application:', err.response?.data || err.message);
      alert('Failed to add/update application. Check console for details.');
    }
  };

  const handleEdit = (app) => {
    setEditing(app);
    setForm({
      company: app.company,
      position: app.position,
      status: app.status,
      deadline: app.deadline ? app.deadline.slice(0,10) : '',
      notes: app.notes || ''
    });
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this application?')) {
      try {
        await deleteApp(id);
        fetchData();
      } catch (err) {
        console.error('Error deleting application:', err.response?.data || err.message);
        alert('Failed to delete application. Check console for details.');
      }
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: '20px auto', padding: 20 }}>
      <h1>Job Tracker</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          placeholder="Company"
          value={form.company}
          onChange={e => setForm({ ...form, company: e.target.value })}
          required
        />
        <input
          placeholder="Role"
          value={form.position}
          onChange={e => setForm({ ...form, position: e.target.value })}
          required
        />
        <select
          value={form.status}
          onChange={e => setForm({ ...form, status: e.target.value })}
        >
          {['SAVED','APPLIED','INTERVIEW','OFFER','REJECTED','GHOSTED'].map(s => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <input
          type="date"
          value={form.deadline}
          onChange={e => setForm({ ...form, deadline: e.target.value })}
        />
        <textarea
          placeholder="Notes"
          value={form.notes}
          onChange={e => setForm({ ...form, notes: e.target.value })}
        />
        <button type="submit">{editing ? 'Update' : 'Add'} Application</button>
      </form>

      <table border="1" cellPadding="5" style={{ width: '100%', marginBottom: 20 }}>
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Status</th>
            <th>Deadline</th>
            <th>Notes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map(app => (
            <tr key={app.id}>
              <td>{app.company}</td>
              <td>{app.position}</td>
              <td>{app.status}</td>
              <td>{app.deadline ? app.deadline.slice(0,10) : '—'}</td>
              <td>{app.notes || '—'}</td>
              <td>
                <button onClick={() => handleEdit(app)}>Edit</button>
                <button onClick={() => handleDelete(app.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <h3>Stats</h3>
        {Object.entries(stats).map(([status, count]) => (
          <div key={status}>{status}: {count}</div>
        ))}
      </div>
    </div>
  );
}
