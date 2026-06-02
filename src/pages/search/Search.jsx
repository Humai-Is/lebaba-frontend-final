import React, { useState } from 'react'

import productsData from "../../data/products.json"
import ProductCards from '../shop/ProductCards';

const Search = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredProducts, setFilteredProducts] = useState(productsData);

    const handleSearch = () => {
        const query = searchQuery.toLowerCase();

        const filtered = productsData.filter(product => product.name.toLowerCase().includes
        (query) || product.description.toLowerCase().includes(query));

        setFilteredProducts(filtered);
    }
  return (
    <>
        <section className='section__container bg-pink-50'>
            <h2 className='section__header capitalize'>პროდუქციის ძებნა</h2>
            <p className='section__subheader'>დაათვალიერეთ მრავალფეროვანი კატეგორიები, დახვეწილი კაბებიდან მრავალმხრივ აქსესუარებამდე. 
            განაახლეთ თქვენი სტილი დღესვე!</p>
        </section> 

        <section className='section__container'>
            <div className='w-full mb-12 flex flex-col md:flex-row items-center
            justify-center gap-4'>
                <input type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='search-bar w-full max-w-4xl p-2 border rounded'
                placeholder='პროდუქტების ძებნა...' />

                <button 
                onClick={handleSearch}
                className='search-button w-full md:w-auto py-2 px-8 bg-red-500 text-white rounded'>მოძებნე</button>
            </div>

            <ProductCards products={filteredProducts}/>
        </section>
    </>
  )
}

export default Search