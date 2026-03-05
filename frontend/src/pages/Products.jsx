import React from 'react';
import { productAPI } from '../api/productApi';
import { useFetch } from '../hooks/useFetch';
import ProductList from '../components/products/ProductList';

const Products = () => {
  const { data: products, loading, error } = useFetch(productAPI.getAll);

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">All Products</h1>
        <div className="text-sm text-gray-500">
          Showing {products?.length || 0} items
        </div>
      </div>
      
      {error && <div className="p-4 bg-red-100 text-red-700 rounded mb-4">{error}</div>}
      
      <ProductList products={products || []} loading={loading} />
    </div>
  );
};

export default Products;
