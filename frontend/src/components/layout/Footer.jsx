import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t p-4 mt-auto text-center text-sm text-gray-500">
      &copy; {new Date().getFullYear()} FullStack API Project. All rights reserved.
    </footer>
  );
};

export default Footer;
