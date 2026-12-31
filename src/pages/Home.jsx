import React from 'react'
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { useState } from 'react'
import AddProduct from '../components/AddProduct';
import { Link } from 'react-router';


const Home = () => {

  const initialProduct = [
    {
      name: "apple",
      price: 500,
      description: "best apple in Nepal",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9CQiQTwDM0icaz7ZLMEj5drPCU_Q3UnLSdaROGKjSVg&s=10",
    }
  ]


  const [product, setProduct] = useState(() => {
    const storage = JSON.parse(localStorage.getItem("products"));
    return storage ? storage : initialProduct;
  });



  const addProduct = (singelProduct) => {
    const updatedData = [singelProduct, ...product];
    setProduct(updatedData);

    localStorage.setItem("products", JSON.stringify(updatedData));

  }

  const deleteAllProduct = () => {
    localStorage.clear();
    location.reload();
  }

  const handleDeleteProduct = (i) => {
    const allData = JSON.parse(localStorage.getItem('products'));
    allData.splice(i, 1);
    localStorage.setItem('products', JSON.stringify(allData));
    setProduct(allData);
    alert("Product deleted successfully.");
    // location.reload(); 
  }

  return (
    <>

      <AddProduct addproduct={addProduct} />


      <button className='bg-red-600 py-3 px-2 text-white' onClick={deleteAllProduct}>Delete all</button>

      <section class="bg-white py-12 text-gray-700 sm:py-16 lg:py-20">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-md text-center">
            <h2 class="font-serif text-2xl font-bold sm:text-3xl">Fresh Fruits & Vegetables</h2>
          </div>

          <div class="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4 lg:mt-16">
            {product?.map((data, i) => (
              <article key={i} class="relative fldataex flex-col overflow-hidden rounded-lg border">
                <div class="aspect-square overflow-hidden">
                  <Link to={`/${i}`}>
                    <img class="h-full w-full object-cover transition-all duration-300 group-hover:scale-125" src={data?.image} alt="" />
                  </Link>
                </div>
                <div class="absolute top-0 m-2 rounded-full bg-white">
                  <p class="rounded-full bg-emerald-500 p-1 text-[8px] font-bold uppercase tracking-wide text-white sm:py-1 sm:px-3">Sale</p>
                </div>
                <div class="my-4 mx-auto flex w-10/12 flex-col items-start justify-between">
                  <div class="mb-2 flex">
                    <h2 class="mr-3 text-sm font-semibold">{data?.price}</h2>
                    <p class="text-xs text-gray-400">{data?.description}</p>
                  </div>
                  <h3 class="mb-2 text-sm text-gray-400">{data?.name}</h3>
                </div>
                <button onClick={() => handleDeleteProduct(i)}><MdDelete /></button>
                <Link to={`/edit/${i}`}><FaEdit /></Link>
                <button class="group mx-auto mb-2 flex h-10 w-10/12 items-stretch overflow-hidden rounded-md text-gray-600">
                  <div class="flex w-full items-center justify-center bg-gray-100 text-xs uppercase transition group-hover:bg-emerald-600 group-hover:text-white">Add</div>
                  <div class="flex items-center justify-center bg-gray-200 px-5 transition group-hover:bg-emerald-500 group-hover:text-white">+</div>
                </button>
              </article>
            ))}

          </div>
        </div>
      </section>

    </>
  )
}

export default Home
