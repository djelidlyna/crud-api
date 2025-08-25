import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Product from './Product';

function Products() {
  const [products, setProducts] = useState([]);

  const getProducts = () => {
    axios.get('https://fakestoreapi.com/products')
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getProducts();
  }, []);

  // suppression
  const handleDelete = (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) {
      axios.delete(`https://fakestoreapi.com/products/${id}`)
        .then(() => {
          setProducts(products.filter((p) => p.id !== id));
          alert("Produit supprimé avec succès");
        })
        .catch((error) => {
          console.error(error);
        });
    }
  };

  // mise à jour
  const handleUpdate = (id, updatedData) => {
    axios.put(`https://fakestoreapi.com/products/${id}`, updatedData)
      .then((res) => {
        setProducts(products.map((p) => (p.id === id ? res.data : p)));
        alert("Produit mis à jour avec succès");
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div className='row'>
      {products.map((product) => (
        <div className="col-2" key={product.id}>
          <Product 
            product={product} 
            onDelete={handleDelete} 
            onUpdate={handleUpdate} 
          />
        </div>
      ))}
    </div>
  );
}

export default Products;
