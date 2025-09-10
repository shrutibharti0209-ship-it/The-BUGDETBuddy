
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Nav.css';

const Nav = () => {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (name.trim()) {
      navigate('/dashboard', { state: { userName: name } });
    }
  };

  return (
    <div className='context'>
      <h1 style={{ color: 'white' }}>Take Control Of,</h1>
      <h1 style={{ color: 'cyan' }}>Your Money</h1>
      <h4 style={{ color: 'white' }}>Personal budgeting is the secret to financial freedom.</h4>
      <h4 style={{ color: 'white' }}>Start your journey today</h4>
      <input
        type='text'
        placeholder='Enter your name'
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: '0.5rem', marginTop: '1rem' }}
      />
      <br />
      <button onClick={handleSubmit} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>
        Continue
      </button>
    </div>
  );
};

export default Nav;
