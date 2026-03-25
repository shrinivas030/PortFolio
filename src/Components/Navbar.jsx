import React, { useEffect, useRef, useState } from 'react'
import OverlayerMenu from './OverlayerMenu'
import Logo from '../Assets/Logo.png'
import { FiMenu } from "react-icons/fi"

const Navbar = () => {
   const [menuopen , setMenuopen] = useState(false);
   const [visible , setVisible] = useState(true);
   const [forecevisible, setForcevisible]= useState(false);

    const lastScrolly = useRef(0);
    const timerId = useRef(null);
     
    useEffect(()=>{
      const homeSection = document.querySelector('#Home');
      const observer = new IntersectionObserver(
        ([entry])=>{
          if(entry.isIntersecting){
            setForcevisible(true);
            setVisible(true);
          }
            else{
              setForcevisible(false);
            }
    },{threshold:0.1})
    if(homeSection) observer.observe(homeSection);
    return()=>{
      if(homeSection) observer.unobserve(homeSection);
    }
    },[])
    useEffect(()=>{
      const handleScroll = ()=>{
        if(forecevisible){
          setVisible(true);
          return;
        }
        const currentScrolly = window.scrollY;
        if(currentScrolly > lastScrolly.current && currentScrolly > 100){
          setVisible(false);
        }else{
          setVisible(true);
          if(timerId.current)
            clearTimeout(timerId.current);
            timerId.current = setTimeout(()=>{
              setVisible(false);
            },3000);
          }
          lastScrolly.current = currentScrolly;
        }

      window.addEventListener('scroll', handleScroll);
      return () => {
        window.removeEventListener('scroll', handleScroll);
        if(timerId.current)
          clearTimeout(timerId.current);
        }
        },[forecevisible])

  return (
   <>
   <nav className={`fixed top-0 left-0 w-full flex items-center justify-between px-4 py-4 z-50 transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-full"}`}>
    <div className='flex items-center space-x-2'>
      <img src={Logo} alt="Logo" className='w-10 h-10'/>
    <div className='text-2xl font-bold text-white hidden sm:block'>
    SHRINIVAS
    </div>
    </div>
    <div className='block lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2'>
    
    <button onClick={() => setMenuopen(true)}
      className="text-3xl text-white focus:outline-none" aria-label='open Menu'>
      <FiMenu />
    </button>
     </div>

    <div className='hidden lg:block'>
      <a href='#contact'
      className='bg-gradient-to-r from-pink-500 to-blue-500 text-white px-5 py-2 rounded-full font-medium shadow-lg hover:opacity-90 transition-opacity duration-300'>
        Reach Out
      </a>

   

    </div>
   </nav>
   
   <OverlayerMenu isOpen = {menuopen} onClose = {()=>setMenuopen(false)} />
   </>
  )
}

export default Navbar
