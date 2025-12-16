import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../components/NewsCard.jsx';

const CategoryNews = () => {

    const {id}= useParams()
    const data = useLoaderData()

    const [categoryData, setCategoryData] = useState([])

    useEffect(()=>{

        if(id == "0"){
            setCategoryData(data)
        }
        else if(id == "1"){
           const filteredNews = data.filter(news => news.others.is_today_pick == true)
           setCategoryData(filteredNews)
        }
        else{
             const filteredNews = data.filter(news => news.category_id == id)
    
            setCategoryData(filteredNews)
        }
    },[data, id])

    return (
        <div>
            <h2 className='font-bold mb-5'>Total <span className='text-secondary'>{categoryData.length}</span> news found</h2>

            <div className='grid grid-cols-1 gap-5'>
            {
                categoryData.map(news=> <NewsCard key={news.id} news={news}></NewsCard>)
            }
            </div>

        </div>
    );
};

export default CategoryNews;