import React, { useEffect, useState } from 'react';
import Card from '../Component/Card';
import { Bar, BarChart, CartesianGrid, Legend, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const Wishlist = () => {

    const [wish,setWish] = useState([]);
    const [sortOrder,setSortOrder] = useState('none');
    

    useEffect(()=>{
        const savedList = JSON.parse(localStorage.getItem("wishList"));
       
         savedList && setWish(savedList);
        
    },[])
    if(wish.length === 0) return <p>No data is available</p>

   
    const sortItem = (
      () =>{
      if(sortOrder === 'none')
      {
        return wish;
      }
      else if(sortOrder === 'asc')
      {
         return [...wish].sort((a,b)=>a.price - b.price);
      }
      else
      {
        return [...wish].sort((a,b) =>b.price - a.price);
      }
    }
    ) ();

    // let categoryChartData = {};

    // wish.forEach(p =>{
    //   const category = p.category;
    //   categoryChartData[category] = (categoryChartData[category] || 0) + p.price;
      
     
    // })
    // const chartData = Object.keys(categoryChartData).map(p => ({
    //   category : p ,
    //   price : categoryChartData[p],

    // }));
    // console.log(chartData);

    const categoryObj = {};
    wish.forEach(p => {
      const category = p.category;
      categoryObj[category] = (categoryObj[category] || 0) +  p.price;


    })

    const chartData = Object.keys(categoryObj).map(category => ({
      category,
      price : categoryObj[category]
      
    }))


   
    return (
        <div>
            
             <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold">
          All Products{" "}
          <span className="text-sm text-gray-500">
            ({wish.length}) Products Found
          </span>
        </h1>

        {/* <label className='form-control w-full max-w-xs' >
          <select className='select select-bordered' value={sortOrder} onChange={e => setSortOrder(e.target.value)} >
            <option value="none">Sort by Price</option>
            <option value="sort-asc">Low-&gt;High </option>
            <option value="sort-desc">High-&gt;Low</option>


          </select>
        </label> */}
        <label className='form-control w-full max-w-xs'>
          <select className='select select-neutral' value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
            <option value="none">Sort by Price</option>
            <option value="asc">Low-&gt;High</option>
            <option value="sort-desc">High-&gt;Low</option>
          </select>
        </label>
      </div>
      {
        sortItem.map(p => <Card key={p.id} p = {p} setWish = {setWish}></Card>)
      }


      {/* //BarChart */}
      <div className='mt-4 '>
        <h1 className='text-center text-3xl font-semibold ' >WishList Summary</h1>

        <div className='bg-base-100 rounded-2xl p-5 h-80 mb-64'>
         <BarChart
      style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      data={chartData}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="category" />
      <YAxis  />
      <Tooltip />
      <Legend />
      <Bar dataKey="price" fill="#8884d8" activeBar={<Rectangle fill="red" stroke="blue" />} />
      
    </BarChart>

        </div>

      </div>
   
      
        
    
        </div>
    );
};

export default Wishlist;