import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

const NewsDetailsCard = ({news}) => {
    
    return (
        <div className='p-5 shadow'>
            <img className='w-full h-[320px] object-cover rounded-xs' src={news.image_url} alt="" />
            <h1 className='font-bold text-xl mt-5 mb-4'>{news.title}</h1>
            <p className='text-accent'>{news.details}</p>
            <Link to={`/category/${news.category_id}`} className='btn btn-secondary mt-5'><ArrowLeft />All news in this category</Link>
        </div>
    );
};

export default NewsDetailsCard;