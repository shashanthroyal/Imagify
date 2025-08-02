import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { motion } from 'framer-motion'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

function Header() {

    const {user , setShowLogin} = useContext(AppContext)
    const navigate = useNavigate()

    const onClickHandler = () => {
        if(user){
            navigate('/result')
        }else{
            setShowLogin(true)
        }
    }
  
    return (  
    <motion.div className='flex flex-col justify-center items-center text-center my-20'
    
    initial={{opacity:0.2, y:100}}
    transition={{duration:1}}
    whileInView={{opacity: 1, y: 0}}
    viewport={{once: true}}
    >

      

        <h1 className='text-4xl max-w-[300px] sm:text-7xl sm:max-w-[590px] mx-auto mt-10 text-center'>Turn your text into <span className='text-blue-600'>Images</span></h1>

        <p className='text-center max-w-xl mx-auto mt-5'>Unleash your creativity with AI. turn your imagination into visual art in seconds - just type, and watch the magic happens.</p>

        <button onClick={onClickHandler} className='sm:text-lg text-white bg-black w-auto mt-8 px-12 py-2.5 flex items-center gap-2 rounded-full'>Generate Images 
            
        </button>

        <div className='flex flex-wrap justify-center mt-16 gap-3 '>
            {Array(6).fill('').map((item , index)=>(
                <img className='rounded hover:scale-105 transition-all duration-300 cursior-pointer max-sm:w-10' src={index % 2 === 0 ? assets.sample_img_2 :assets.sample_img_1} alt="" key={index} width={70} />
            ))}
        </div>

        <p className='mt-2 text-neutral-600'>Generated images from imagify</p>

    </motion.div>
  )
}

export default Header
