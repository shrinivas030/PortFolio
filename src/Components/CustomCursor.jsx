import {useState, useEffect} from 'react'

const CustomCursor = () => {
const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() =>{
    const mouseHandler=(e)=>{
      setPosition({ x: e.clientX, y: e.clientY})
    };
    window.addEventListener("mousemove", mouseHandler);

    return() => window.removeEventListener("mousemove", mouseHandler);
  })

  return (
    <div className='pointer-events-none fixed top-0 left-0 z-[9999]'
    style={{transform: `translate(${position.x -40}px , ${position.y -40}px)`}}>
      <div className='w-20 h-20 rounded-full bg-gradient-to-r from-fuchsia-600 to-orange-500 blur-3xl '/>
    </div>
  )
}

export default CustomCursor
