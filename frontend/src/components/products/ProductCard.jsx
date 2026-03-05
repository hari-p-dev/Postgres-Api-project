import React from 'react';
import Button from '../common/Button';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {product.imageUrl ? (
        <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
      ) : (
        <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400 font-medium">No Image</div>
      )}
      <div className="p-3">
        <h3 className="font-bold text-lg mb-1">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-blue-600 font-bold">${product.price}</span>
          <Button variant="secondary" className="text-xs">View Details</Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
