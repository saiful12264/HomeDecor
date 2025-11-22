import React from 'react';

const Card = ({p,setWish}) => {
    const {name,category,image, price,id} = p;

    const handleRomve =(id) =>{
        const existingProducts = JSON.parse(localStorage.getItem('wishList'));
        const updateProducts = existingProducts.filter(pr => pr.id !== id);
        
        localStorage.setItem('wishList', JSON.stringify(updateProducts));

        setWish(pre =>pre.filter(pre => pre.id !== id));

    }
    return (
        <div className='flex space-y-10 border-2 border-gray-400 gap-10 mt-10'>
         
         
                <img className='w-40 h-28 object-cover m-0' src={image} alt="" />
            
         
          <div className='body flex justify-between items-center flex-1'> 
            <div>
                <h1 className='text-3xl font-bold text-black'>{name}</h1>
                 <p className='text-xl font-medium'>{category}</p>
            </div>
            <div className='flex items-center gap-10'>
                <p className='text-xl'> $ {price}</p>
                <button onClick={()=>handleRomve(id)} className='btn btn-outline bg-gray-200 mr-6'>Remove</button>
            </div>
          </div>
        </div>
    );
};

export default Card;