import React from 'react';

export const APP_VERSION = 'v1.0';

export default function App() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <div style={{ background: '#1e293b', padding: '40px', borderRadius: '14px', textAlign: 'center', maxWidth: '520px', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
        <h1 style={{ color: '#38bdf8', marginBottom: '10px' }}>Cloud DevOps CI/CD Dashboard</h1>
        <p><strong>Student:</strong> Muhammad Fahaz Khan (24SP-047-CS)</p>
        <p><strong>Course:</strong> CNS 303 – Cloud Computing Fundamentals</p>
        <p><strong>Build Release:</strong> Release {APP_VERSION}</p>
        <span style={{ display: 'inline-block', marginTop: '14px', padding: '8px 18px', background: '#22c55e', color: '#052e16', fontWeight: 'bold', borderRadius: '20px' }}>
          Pipeline Active
        </span>
      </div>
    </div>
  );
}
