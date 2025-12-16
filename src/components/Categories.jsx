import React, { use } from 'react';
import { NavLink } from 'react-router';

const CategoriesPromise = fetch("/categories.json").then(res => res.json())

const Categories = () => {
    
    
    const categoriesData = use(CategoriesPromise) 

    return (
        <div>
            <h1 className='font-bold '>All Categories ({categoriesData.length})</h1>

            <div className='mt-4'>

                {
                    categoriesData.map(category => <NavLink className="grid grid-cols-1 btn bg-base-100 font-semibold mt-2 text-accent hover:bg-base-200 border-0" key={category.id} to={`/category/${category.id}`}>{category.name}</NavLink>)
                }
            </div>
        </div>
    );
};

export default Categories;