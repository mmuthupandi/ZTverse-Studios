import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ padding: '100px 20px', textAlign: 'center' }}>
      <h2>404</h2>
      <h1>Page Not Found</h1>
      <p>The specified page was not found on this website. Please check the URL for mistakes and try again.</p>
      <Link to="/" style={{ display: 'inline-block', marginTop: '20px', padding: '10px 20px', background: '#039be5', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Go Home</Link>
    </div>
  );
}
