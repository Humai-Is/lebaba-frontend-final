import React, { useEffect, useState } from 'react'

import productsData from "../../data/products.json"
import ProductCards from './ProductCards';
import ShopFiltering from './ShopFiltering';
import { useFetchAllProductsQuery } from '../../redux/features/products/productsApi';

const filters= {
  categories:['ყველა','აქსესუარები','კაბა','სამკაულები','კოსმეტიკა'],
  colors:['ყველა','შავი','წითელი','ოქროსფერი','ლურჯი','ვერცხლისფერი','ბეჟი','მწვანე'],
  priceRanges:[
    {label:'50 ლარამდე',min:0,max:50},
    {label:'50ლ-100ლ',min:50,max:100},
    {label:'100ლ-200ლ',min:100,max:200},
    {label:'200ლ და მეტი',min:200,max:Infinity}
  ]
};


const ShopPage = () => {
  const[filtersState,setFiltersState]=useState({
    category:'ყველა',
    color:'ყველა',
    priceRange:''
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [ProductsPerPage] = useState(8);

  const { category, color, priceRange} = filtersState;
  const [minPrice, maxPrice] = priceRange.split('-').map(Number);

  const {data: {products = [], totalPages, totalProducts} ={}, error, isLoading} = useFetchAllProductsQuery({
    category: category !== 'ყველა' ? category: '', 
    color: color !== 'ყველა' ? color: '', 
    minPrice: isNaN(minPrice) ? '' : minPrice, 
    maxPrice: isNaN(maxPrice) ? '' : maxPrice, 
    page: currentPage, 
    limit: ProductsPerPage,
  })

  //clear the filters
  const clearFilters =()=>{
    setFiltersState({
      category:'ყველა',
      color:'ყველა',
      priceRange:''
    })
  }

  // handle page change
  const handlePageChange = (pageNumber) => {
    if(pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber)
    }
  }

  if(isLoading) return <div>იტვირთება...</div>
  if(error) return <div>პროდუქტების ჩატვირთვა ვერ მოხერხდა.</div>

  const startProduct = (currentPage - 1) * ProductsPerPage + 1;
  const endProduct = startProduct + products.length - 1;

  return (
    <>
      <section className='section__container bg-pink-50'>
        <h2 className='section__header capitalize'>მაღაზიის გვერდი</h2>
        <p className='section__subheader'>აღმოაჩინეთ საუკეთესო არჩევანი: შექმენით გამორჩეული სტილი ქალის მოდური კოლექციით.</p>
      </section>   

    <section className='section__container'>
      <div className='flex flex-col md:flex-row md:gap-12 gap-8'>
        {/*left side*/}
        <ShopFiltering
        filters={filters} 
        filtersState={filtersState} 
        setFiltersState={setFiltersState} 
        clearFilters={clearFilters}
        />

        {/*right side*/}
        <div>
          <h3 className='text-xl font-medium mb-4'>
            ნაჩვენებია {startProduct} დან {endProduct} მდე {totalProducts} პროდუქტი
          </h3>
          <ProductCards products={products}/>

          {/* pagination controls */}
          <div className='mt-6 flex justify-center'>
            <button 
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className='px-4 py-2 bg-gray-300 text-gray-700 rounded-md mr-2'>წინა</button>

            {
              [...Array(totalPages)].map((_, index) =>(
                <button key={index}
                onClick={() => handlePageChange(index + 1)}
                className={`px-4 py-2 ${currentPage === index + 1 ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-700'}
                rounded-md mx-1
                `}
                >{index + 1}</button>
              ))
            }

            <button
            disabled={currentPage === totalPages} 
            onClick={() => handlePageChange(currentPage + 1)}
            className='px-4 py-2 bg-gray-300 text-gray-700 rounded-md ml-2'>შემდეგი</button>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default ShopPage