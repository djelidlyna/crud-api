import React, { useState } from 'react';

function Product({ product, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(product.title);
  const [price, setPrice] = useState(product.price);
  const [category, setCategory] = useState(product.category);
  const [description, setDescription] = useState(product.description);
  const [image, setImage] = useState(product.image);

  const handleSave = () => {
    const updatedData = { title, price, category, description, image };
    onUpdate(product.id, updatedData);
    setIsEditing(false);
  };

  return (
    <div className="product-container">
      {!isEditing ? (
        <section className="product-card">
          <div className="product-category">{product.category}</div>
          <img src={product.image} alt={product.title} className="product-image" />
          <div className="product-info">
            <h3 className="product-title">{product.title}</h3>
            <p className="product-description">
              {product.description.substring(0, 60)}...
            </p>
            <div className="product-price">£ {product.price}</div>
          </div>
          <div className="product-actions">
            <button className="btn-delete" onClick={() => onDelete(product.id)}>
              Supprimer
            </button>
            <button className="btn-edit" onClick={() => setIsEditing(true)}>
              Modifier
            </button>
          </div>
        </section>
      ) : (
        <section className="product-edit-form">
          <h3>Modifier le produit</h3>
          <div className="form-group">
            <label>Titre</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Prix</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Catégorie</label>
            <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div className="form-group">
            <label>URL de l'image</label>
            <input type="text" value={image} onChange={(e) => setImage(e.target.value)} />
          </div>
          <div className="form-actions">
            <button className="btn-cancel" onClick={() => setIsEditing(false)}>Annuler</button>
            <button className="btn-save" onClick={handleSave}>Enregistrer</button>
          </div>
        </section>
      )}
    </div>
  );
}

export default Product;
