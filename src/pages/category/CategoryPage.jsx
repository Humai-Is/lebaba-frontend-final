import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import products from "../../data/products.json"
import ProductCards from '../shop/ProductCards';
import { use } from 'react';

const CategoryPage = () => {
    const {categoryName} = useParams();
    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(()=> {
        const filtered = products.filter((product) => product.category === categoryName.toLowerCase
        ());

        setFilteredProducts(filtered);
    },[categoryName])

    useEffect(() => {
        window.scrollTo(0, 0)
    })
    return (
    <>
    <section className='section__container bg-pink-50'>
        <h2 className='section__header capitalize'>{categoryName}</h2>
        <p className='section__subheader'>დაათვალიერეთ მრავალფეროვანი კატეგორიები, დახვეწილი კაბებიდან მრავალმხრივ აქსესუარებამდე. 
        განაახლეთ თქვენი სტილი დღესვე!</p>
    </section>    

    {/*products card*/}
    <div className='section__container'>
        <ProductCards products={filteredProducts}/>
    </div>
    </>
  )
}

export default CategoryPage