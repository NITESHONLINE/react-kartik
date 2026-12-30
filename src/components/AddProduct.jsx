import React, { useState } from 'react'

const AddProduct = (props) => {

    const [name, setName ] = useState("")
    const [description, setDescription ] = useState("")
    const [price, setPrice ] = useState("")
    const [image, setImage ] = useState("")

    console.log("data from name input", name)

    const handleAddProduct = (e)=> {
        e.preventDefault()
        const singelProduct = {name,description,price,image};
        console.log(singelProduct);

        props.addproduct(singelProduct)
    }

    return (
        <>

            <section class="bg-neutral-secondary">
                <div class="flex flex-col items-center justify-center px-4 py-8 mx-auto lg:px-0 sm:py-16 lg:py-24">
                   
                    <div class="w-full bg-neutral-primary-soft rounded-base shadow border border-default md:mt-0 sm:max-w-md p-5 md:p-8">
                        <form onSubmit={handleAddProduct} action="#">
                            <h5 class="text-xl font-medium text-heading mb-6">Add your product</h5>
                            <div class="mb-4">
                                <label for="name" class="block mb-2.5 text-sm font-medium text-heading">Name</label>
                                <input type="text" onChange={(e)=> setName(e?.target?.value)} id="name" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
                            </div>    
                            <div class="mb-4">
                                <label for="description" class="block mb-2.5 text-sm font-medium text-heading">Description</label>
                                <input type="text" onChange={(e)=> setDescription(e?.target?.value)} id="description" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
                            </div>    
                            <div class="mb-4">
                                <label for="price" class="block mb-2.5 text-sm font-medium text-heading">Price</label>
                                <input type="number" onChange={(e)=> setPrice(e?.target?.value)} id="price" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
                            </div>    
                            <div class="mb-4">
                                <label for="image" class="block mb-2.5 text-sm font-medium text-heading">Image</label>
                                <input type="text" onChange={(e)=> setImage(e?.target?.value)} id="image" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
                            </div>    
                            <div class="flex items-center justify-between my-6">
                                <div class="flex items-center">
                                    <input id="checkbox-remember" type="checkbox" value="" class="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-4 focus:ring-brand-medium" />
                                    <label for="checkbox-remember" class="ms-2 text-sm text-heading font-medium select-none">Remember me</label>
                                </div>
                            </div>
                            <button type="submit" class="bg-green-600 text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3">Submit</button>
                        </form>
                    </div>
                </div>
            </section>

        </>
    )
}

export default AddProduct
