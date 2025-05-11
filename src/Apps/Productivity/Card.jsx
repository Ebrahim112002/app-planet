import React from 'react';
import { Link } from 'react-router';

const Card = ({card}) => {

    const {name,thumbnail,rating}=card;

    return (
      <Link to={`/appdetails/${card.id}`}> 
         <div  className=''>
            <div className="card bg-base-100 lg:w-[80%] h-90  mx-auto shadow-sm">
  <figure>
    <img
    className='h-60 lg:w-full rounded-2xl object-cover mx-auto sm:mx-0'
      src={thumbnail}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{name}</h2>
    <p className="text-yellow-500 font-semibold">⭐ {rating}</p>
    <div className="card-actions flex justify-between ">
<img src={thumbnail} alt="" className='size-10 shadow-2xl shadow-zinc-400'/>
      <button className="btn btn-primary">Downloads</button>
    </div>
  </div>
</div>
        </div></Link>
    
    );
};

export default Card;