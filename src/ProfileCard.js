import React from 'react';

function ProfileCard({ name, role, status = 'Active' }) {
  const statusColor = status === 'Active' ? 'green' : 'red';

  return (
    <div>
      <h2>{name}</h2>
      <h2>{role}</h2>
      <p style={{ color: statusColor }}>Status: {status}</p>
    </div>
  );
}

export default ProfileCard;
