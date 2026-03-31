import React from 'react';
import { MdDelete } from 'react-icons/md';
import { toast } from 'react-toastify';

const Cart = ({carts,setCarts}) => {

    const totalPrice = carts.reduce((sum,item) => sum+item.price,0)

    const handlePayment=()=>{
        setCarts([]);
        toast.success("Payment ssuccessfull!")
    }

    const handleDeleteCard=(cart)=>{
        
         const filterArray = carts.filter(item => item.title !== cart.title )
         toast.success("Item a delete in cart!")
         setCarts(filterArray)
    
    }
    return (
        <div className='container mx-auto mt-10 my-10'>

           
            <h2 className='text-5xl font-bold py-5'>Your Cart</h2>
             {carts.length ===0 ? 
             <p className='text-center text-4xl font-bold shadow-lg w-fit mx-auto p-9 rounded-2xl'>Your cart empty</p>:
             <div className='space-y-7'>

            {carts.map(cart => <div className='flex justify-between items-center border rounded-2xl p-6 shadow-lg'>




                <div className='flex items-center gap-3.5'>
                    <img className='w-40  h-40 shadow-lg p-4 rounded-2xl' src={cart.image} alt="" />
                    <h2 className='text-3xl font-bold'>{cart.title} </h2>
                </div>
                <div className='flex gap-3 items-center'>
                    <p className='text-3xl font-bold'>${cart.price}/month</p>
                    <button onClick={()=>handleDeleteCard(cart)} className='text-4xl btn  '><MdDelete></MdDelete></button>
                </div>
                
            </div> )}

            <div className='flex justify-between bg-black text-white p-8 rounded-2xl  text-3xl font-bold'>
                <div>Total :</div>
                <div> {totalPrice} </div>
            </div>

            <div className=' text-center  rounded-2xl'>
                
                <button onClick={handlePayment} className='btn text-3xl font-bold text-white bg-red-500 p-8 w-full'>Proceed to Checkout</button>
            </div>

            </div>
             }
            
        </div>
    );
};

export default Cart;