import React, { Suspense, useEffect, useState } from 'react';
import Health from './Health';

const HealthJson = () => {
    const [data, setData] = useState([]);
          
            useEffect(() => {
              fetch('/health.json')
                .then(res => res.json())
                .then(setData);
            }, []);
    
            console.log(data)
            const [produc, setProduc] = useState(false)
    
            const displayAllProduc = produc ? data : data.slice(0,4);
            // console.log(data)
            const sortedData = [...displayAllProduc].sort((a, b) => b.rating - a.rating);
            return (
                <div>
                    <h1 className='text-3xl font-medium my-8'>Health</h1>
                    <div className='grid sm:grid-cols-1 lg:grid-cols-4 gap-8  mx-auto'>
                        <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
                             {
                        sortedData.map(card=><Health key={card.id} card={card}> </Health>)
                        }
                        </Suspense>
                       
                    </div>
                    {
                        data.length > 3 &&(
                            <div className='text-center mt-8'>
                            <button
                                onClick={() => setProduc(!produc)}
                                className="btn bg-[#0EA106] text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition-all"
                            >
                                {produc ? "Show Less" : "Show All App"}
                            </button>
                        </div>
                        )
                    }
                </div>
            );
};

export default HealthJson;