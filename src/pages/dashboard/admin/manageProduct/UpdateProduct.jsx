import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useFetchProductByIdQuery, useUpdateProductMutation } from '../../../../redux/features/products/productsApi';
import { useSelector } from 'react-redux';
import TextInput from '../addProduct/TextInput';
import SelectInput from '../addProduct/SelectInput';
import UploadImage from '../addProduct/UploadImage';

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

const UpdateProduct = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const {user} = useSelector((state) => state.auth)
    const [product, setProduct] = useState({
        name: '',
        category: '',
        color: '',
        price: '',
        description: '',
        image: '',
    })

    const {data: productData, isLoading: isProductLoading, error: fetchError, refetch} = useFetchProductByIdQuery(id);

    const [newImage, setNewImage] = useState(null)

    const {name, category, color, description, image: imageURL, price } = productData?.product || {};

    const [updateProduct, {isLoading: isUpdating, error: updateError}] = useUpdateProductMutation();

    useEffect(() => {
        if(productData){
            setProduct({
                name: name || '',
                category: category || '',
                color: color || '',
                price: price || '',
                description: description || '',
                image: imageURL || ''
            })
        }
    }, [productData])

    
    const handleChange = (e) => {
        const {name, value} = e.target;
        setProduct({
            ...product,
            [name]: value
        });
    
    
    };

    const handleImageChange= (image) => {
        setNewImage(image);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const updatedProduct = {
            ...product,
            image: newImage ? newImage : product.image,
            author: user?._id
        };

        try {
            await updateProduct({id: id, ...updatedProduct}).unwrap();
            alert('პროდუქტი წარმატებით განახლდა');
            await refetch();
            navigate("/dashboard/manage-products")
        } catch (error) {
           console.error('პროდუქტის განახლება ვერ მოხერხდა:', error);
        }

    }

    if(isProductLoading) return <div>იტვირთება...</div>
    if(fetchError) return <div>პროდუქტის ჩატვირთვა ვერ მოხერხდა!...</div>
  return (
    <div className='container mx-auto mt-8'>
        <h2 className='text-2xl font-bold mb-6'>პროდუქტის განახლება</h2>
        <form onSubmit={handleSubmit} className='space-y-4'>
            <TextInput
            Label="პროდუქტის სახელი"
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="Ex: ბრილიანტის საყურეები"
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
                value={newImage || product.image}
                placeholder="სურათის ატვირთვა"
                setImage={handleImageChange}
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
                            
                >{isUpdating ? 'Updating...' : 'Update Product'}</button>
                </div>

        </form>
    </div>
  )
}

export default UpdateProduct