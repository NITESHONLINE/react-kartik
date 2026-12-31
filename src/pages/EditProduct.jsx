import React from 'react'
import { useParams } from 'react-router';
import AddProduct from '../components/AddProduct';

const EditProduct = () => {

    const {id} = useParams()
    const products = JSON.parse(localStorage.getItem("products"));

    const product = products[id]

  return (
    <>

    <AddProduct
        
    />


    </>
  )
}

export default EditProduct
