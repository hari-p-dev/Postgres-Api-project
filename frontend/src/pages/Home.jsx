import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

const Home = () => {
  return (
    <div className="text-center py-20 px-4">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-gray-900 animate-fade-in">
        Welcome to your <span className="text-blue-600">Full-Stack App</span>
      </h1>
      <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
        A complete project structure with React, Node.js, Express, and PostgreSQL. 
        Ready for production with Tailwind CSS and Docker.
      </p>
      <div className="flex gap-4 justify-center">
        <Link to="/products">
          <Button className="px-6 py-2 text-lg">Browse Products</Button>
        </Link>
        <Link to="/register">
          <Button variant="secondary" className="px-6 py-2 text-lg">Get Started</Button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
