import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Card = ({model,carts,setCarts}) => {
    const [isSubscribe,setIsSubcribe]=useState(false)

    const handleSubscription =()=>{

         setIsSubcribe(true)


        const isFound = carts.find(c => c.id === model.id)

        if(isFound){
            toast.error("Item alredy in cart!")
            return
        }


        setCarts([...carts,model])
        
        toast.success("Item addd in cart!")
    
    }
    return (
       <div className='border shadow-lg rounded-2xl overflow-hidden space-y-9'>
                            <div className='flex justify-center bg-zinc-300'>
                                <img className='h-52 w-2xs m-5' src={model.image} alt="" />
                            </div>
                            <div className='space-y-2 pl-2'>
                                <h2 className='text-4xl font-bold'>{model.title}</h2>
                                <p className='text-[#777777] font-semibold'>{model.description}</p>
                                <p className='text-3xl font-bold'>${model.price}/month</p>
                            </div>


                            <button 
                            onClick={handleSubscription}
                            className='btn bg-red-500 text-white w-full '>
                                {isSubscribe?"Subscribe":"Subscribe Now"} </button>

                        </div>
    );
};

export default Card;