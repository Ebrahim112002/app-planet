import React from 'react';

const Health = ({card}) => {
    const {name,thumbnail,rating}=card;

    return (
        <div>
            <div className="card bg-base-100 lg:w-[80%] h-90  mx-auto shadow-lg">
  <figure>
    <img
    className='h-60 lg:w-full rounded-2xl object-cover mx-auto sm:mx-0 bg-red-400'
      src={thumbnail}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{name}</h2>
    <p className="text-yellow-500 font-semibold">⭐ {rating}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Downloads</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Health;