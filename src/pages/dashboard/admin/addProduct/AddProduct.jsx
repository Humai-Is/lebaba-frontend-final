import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import TextInput from './TextInput'
import SelectInput from './SelectInput'
import UploadImage from './UploadImage'
import { useAddProductMutation } from '../../../../redux/features/products/productsApi'
import { useNavigate } from 'react-router-dom'

const categories = [
    {label: 'აირჩიეთ კატეგორია', value: ''},
    {label: 'აქსესუარები', value: 'აქსესუარები'},
    {label: 'კაბა', value: 'კაბა'},
    {label: 'სამკაულები', value: 'სამკაულები'},
    {label: 'კოსმეტიკა', value: 'კოსმეტიკა'},
    {label: 'კანის მოვლა', value: 'კანის მოვლა'},
];
const colors = [
    {label: 'აირჩიეთ ფერი', value: ''},
    {label: 'შავი', value: 'შავი'},
    {label: 'წითელი', value: 'წითელი'},
    {label: 'ოქროსფერი', value: 'ოქროსფერი'},
    {label: 'ლურჯი', value: 'ლურჯი'},
    {label: 'ვერცხლისფერი', value: 'ვერცხლისფერი'},
    {label: 'ბეჟი', value: 'ბეჟი'},
    {label: 'მწვანე', value: 'მწვანე'},
];


const AddProduct = () => {
    const {user} = useSelector((state) => state.auth);
    const [product, setProduct] = useState({
        name: '',
        category: '',
        color: '',
        price: '',
        description: ''
    })
    const [image, setImage] = useState('');

    const [AddProduct, {isLoading, error}] = useAddProductMutation()


    const handleChange = (e) => {
        const {name, value} = e.target;
        setProduct({
            ...product,
            [name]: value
        });
    
    
    };

    const navigate = useNavigate()
    
    
    const handleSubmit = async(e) => {
        e.preventDefault();
        if(!product.name || !product.category || !product.price || !product.description || !product.color){
        alert('Please fill all the required fields');
        return;
        }

        try {
            await AddProduct({...product, image, author: user?._id}).unwrap();
            alert('პროდუქტი წარმატებით დაემატა');
            setProduct({name: '',
               category: '',
               color: '',
               price: '',
               description: ''})
               setImage('');
               navigate("/shop")
        } catch (error) {
            console.log("Failed to submit product", error);
        }
    }
  return (
    <div className='container mx-auto mt-8'>
        <h2 className='text-2xl font-bold mb-6'>ახალი პროდუქტის დამატება</h2>
        <form onSubmit={handleSubmit} className='space-y-4'>
            <TextInput
                Label="პროდუქტის სახელი"
                name="name"
                value={product.name}
                onChange={handleChange}
                type="text" 
              placeholder="პროდუქტის სახელი"
            />
            <SelectInput
               Label="კატეგორია"
               name="category"
               value={product.category}
               onChange={handleChange}
               options={categories}
            />
            <SelectInput
               Label="ფერები"
               name="color"
               value={product.color}
               onChange={handleChange}
               options={colors}
            />
            <TextInput
                Label="ფასი"
                name="price"
                value={product.price}
                onChange={handleChange}
                type="number" 
                placeholder="50"
            />
            <UploadImage
            name="image"
            id="image"
            value={e => setImage(e.target.value)}
            placeholder="სურათის ატვირთვა"
            setImage={setImage}
            />
            <div>
                <label htmlFor="description" className='block text-sm font-medium text-gray-700'>აღწერა</label>
                <textarea name="description" id="description"
                className='add-product-InputCSS'
                value={product.description}
                placeholder='შეიყვანეთ პროდუქტის აღწერა'
                onChange={handleChange}
                ></textarea>
            </div>

            <div>
                <button type='submit'
                className='add-product-btn'
                
                >პროდუქტის დამატება</button>
            </div>

        </form>
    </div>
  )
}

export default AddProduct