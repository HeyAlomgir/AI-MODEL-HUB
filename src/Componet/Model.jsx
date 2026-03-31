import React, { use } from 'react';
import Card from './Card';

const Model = ({modelPromise,carts,setCarts}) => {
    const models = use(modelPromise);
    // console.log(models);
    return (
        <div className='m-4'>

            <div className='text-center py-5'> 
                <h2 className=' text-4xl md:text-5xl font-bold' >Chose Your AI Model</h2>
                <p className='text-xl font-semibold text-[#777777] '>One subscription gives you access to all frontier AI models</p>
            </div>


            <div className='container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 my-10'>

             {models.map(model => <Card 
             model={model}
              key={model.id}
              carts={carts}
              setCarts={setCarts} models={models}></Card> )}
            </div>
            
        </div>
    );
};

export default Model;