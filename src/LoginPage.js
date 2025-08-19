import React, { useState } from 'react';
import './LoginPage.css';

function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ username: '', password: '' });
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Example profile info (replace with real data in production)
  const profile = {
    username: form.username,
    name: 'John Doe',
    email: 'johndoe@example.com',
    bio: 'Welcome to my profile!',
    avatar: 'https://i.pravatar.cc/100?u=' + form.username,
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      alert('Account created!');
      setIsRegister(false);
    } else {
      setIsLoggedIn(true);
    }
  };

  if (isLoggedIn) {
    return (
      <div className="profile-container">
        <img src={profile.avatar} alt="avatar" className="profile-avatar" />
        <h2>{profile.name}</h2>
        <p><strong>Username:</strong> {profile.username}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Bio:</strong> {profile.bio}</p>
        <button onClick={() => setIsLoggedIn(false)}>Logout</button>
      </div>
    );
  }

  return (
    <div className="login-container">
      <h2>{isRegister ? 'Create Account' : 'Login to Instagram'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">{isRegister ? 'Sign Up' : 'Login'}</button>
      </form>
      <p>
        {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button
          type="button"
          onClick={() => setIsRegister(!isRegister)}
          className="toggle-btn"
        >
          {isRegister ? 'Login' : 'Create Account'}
        </button>
      </p>
    </div>
  );
}

export default LoginPage;