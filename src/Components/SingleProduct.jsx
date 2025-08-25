import axios from 'axios';
import React,{useEffect,useState} from 'react'
import {useParams} from 'react-router-dom'
function SingleProduct() {
    const [product, setProduct] = useState({});
  const { id } = useParams();



const getsingleProduct = () => {
    
      axios.get(`https://fakestoreapi.com/products/${id}`)
    .then(function (response){
        setProduct(response.data)
        }
    )

    .catch(function (error){
        console.log(error)
    })
}

    useEffect(() => {
        getsingleProduct();
    }, []);
  return (
    <div>
        <div className='row'>
        <div className="col-2">
             <section className="car">
        <div className="flex-price-box">
          <h4>{product.category}</h4>
          <div className="flex-price-right">
            <h2>£ {product.price}</h2>
          </div>
        </div>
        <img src={product.image} />
        <div className="car-name">
          <h4>{product.title}</h4>
          <p>Description</p>
        </div>
        <hr />
        <div className="car-control">
          {/* <button
            style={{ padding: "5px 10px", float: "right" }}
            onClick={function () {
              handleDeletingProduct(product.id);
            }}
          >
            delete
          </button> */}
        </div>
      </section>
        </div>
      </div>
    </div>
  )
}

export default SingleProduct
