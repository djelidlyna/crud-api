import React, { useState,useContext } from 'react';
import axios from 'axios';
import '../../../my-app/src/index.css'
import { Mycontext } from '../App';
function Addproduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [product, setProduit] = useState({});
  const [load, setLoad] = useState(false);
  const createContext = useContext(Mycontext);

  const handlesubmit = (event) => {
    event.preventDefault();
    const data = { title, price, category, image, description };
    axios.post('https://fakestoreapi.com/products', data)
      .then((res) => {
        setProduit(res.data);
        // createContext.getProducts()
        console.log(res.data);
        
        alert('Votre produit est ajouté avec succès');
        setLoad(true);
      }).catch((error) => {
        console.error(error);
      });
  }

  return (
    <div className="add-product-container">
      <h2 className="form-title">Ajouter un nouveau produit</h2>
      
      <form onSubmit={handlesubmit} className="product-form">
        <div className="form-group">
          <label>Titre du produit</label>
          <input 
            type="text" 
            placeholder="Product Title" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            required
          />
        </div>
        
        <div className="form-group">
          <label>Prix</label>
          <input 
            type="number" 
            placeholder="Product Price" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
            required
          />
        </div>
        
        <div className="form-group">
          <label>Catégorie</label>
          <input 
            type="text" 
            placeholder="Product Category" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
            required
          />
        </div>
        
        <div className="form-group">
          <label>Description</label>
          <textarea 
            placeholder="Product Description" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            required
          />
        </div>
        
        <div className="form-group">
          <label>URL de l'image</label>
          <input 
            type="url" 
            placeholder="Product Image URL" 
            value={image} 
            onChange={(e) => setImage(e.target.value)} 
            required
          />
        </div>
        
        <button type="submit" className="submit-btn">Ajouter le produit</button>
      </form>

      {load && (
        <div className="product-preview">
          <h3>Prévisualisation du produit</h3>
          <section className="product-card">
            <div className="flex-price-box">
              <h4>{product.category}</h4>
              <div className="flex-price-right">
                <h2>£ {product.price}</h2>
              </div>
            </div>
            <img src={product.image} alt={product.title} />
            <div className="car-name">
              <h4>{product.title}</h4>
              <p>{product.description}</p>
            </div>
            <hr />
            
          </section>
        </div>
      )}
    </div>
  );
}


export default Addproduct;