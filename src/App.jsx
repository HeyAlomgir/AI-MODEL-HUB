
import { Suspense, useState } from 'react'
import './App.css'
import Banner from './Banner'
import Footer from './Footer'
import NavBar from './Navbar'
import Model from './Componet/Model'
import Cart from './Cart'
import { ToastContainer } from 'react-toastify'


const modelPromise = fetch("/models.json")
.then(res => res.json())

function App() {

  const [activeTab,setActiveTab]=useState("model");
  console.log(activeTab);


  const [carts,setCarts]=useState([])

  console.log(carts);


  return (
    <>
        <NavBar></NavBar>
        <Banner></Banner>



        {/* name of each tab group should be unique */}
{/* <div className='flex justify-center gap-5'> */}

<div className="tabs tabs-box flex justify-center container mx-auto">

  <input type="radio" name="my_tabs_1" className="tab w-3xs text-3xl h-auto py-4 " aria-label="Model" 
  onClick={()=>setActiveTab("model")}
  defaultChecked />



  <input type="radio" name="my_tabs_1" className="tab w-3xs text-3xl h-auto py-4" aria-label={`Cart (${carts.length})`} 
  onClick={()=>setActiveTab("cart")} />


</div>
  

{/* </div> */}

        <Suspense
         fallback={<span className="loading loading-bars loading-xl w-5xl  bg-zinc-300"></span>}>

         { activeTab ==="model" && <Model
          modelPromise={modelPromise}
          carts={carts}
          setCarts={setCarts}></Model>}



         {activeTab ==="cart" && <Cart carts={carts} setCarts={setCarts}></Cart>}

          
        </Suspense>

        <Footer></Footer>
        <ToastContainer></ToastContainer>
    </>
  )
}

export default App
