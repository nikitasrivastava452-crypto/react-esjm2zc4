import React, { Card } from 'react';
import './style.css';
import ProfileCard from './ProfileCard';
import Valentine from './Valentine';

export default function App() {
  return (
    <div>
      {/* <ProfileCard name="Rahul" role="Backend developer " status="Active" /> */}
      <Valentine />
    </div>
  );
}
