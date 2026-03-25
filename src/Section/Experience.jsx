import { useTransform, motion,useScroll } from 'framer-motion';
import React, { useEffect, useMemo } from 'react'
import { useRef, useState} from 'react';


function ExperienceItem({exp, idx, start, end, scrollYProgress, layout}) {
 const scale = useTransform(scrollYProgress, [start, end], [0, 1]);
 const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
 
const y = useTransform(scrollYProgress, [start, end], [idx%2===0 ? 50: -50, 0]);
const x= useTransform(scrollYProgress, [start, end], [-24, 0]);
if(layout === 'desktop'){
   const isEven = idx % 2 === 0;
  return(
    <div className='relative flex flex-1 justify-center items-center min-w-0'>
      <motion.div
          className="z-10 w-7 h-7 rounded-full bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.1)]"
          style={{ scale, opacity }}
        >

      </motion.div>
      <motion.div
          className={`absolute w-[3px] bg-white/40 ${isEven ? 'top-[50%] pt-6' : 'bottom-[50%] pb-6'}`}
          style={{ height: '4rem', opacity, transformOrigin: isEven ? 'top' : 'bottom' }}
        />
        <motion.article
          className={`absolute w-[320px] p-6 bg-gray-900/80 backdrop-blur border border-gray-700/50 rounded-xl shadow-lg
            ${isEven ? 'top-24' : 'bottom-24'} 
          `}
        style={{opacity, y,}}
        transition={{ duration:0.4, delay: idx*0.15}}
        >
<h3 className='text-xl font-semibold'>
  {exp.role}
</h3>
<p className='text-md text-gray-400 mb-3'>
  {exp.company} | {exp.duration}
</p>
<p className='text-md text-gray-300 break-words'>
  {exp.description}
</p>
        </motion.article>

    </div>
  )
}
return(
  <div className='relative flex items-start'>
    <motion.div className=" absolute -left-[14px] top-3 z-10 w-7 h-7 rounded-full bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.1)] "
    style={{scale, opacity}}>

    </motion.div>
    <motion.article className='bg-gray-900/80 backdrop-blur border-gray-700/70 rounded-xl p-5 w-[90vw] max-w-sm ml-6 shadow-lg'
    
    style= {{opacity, x}}
    transition= {{duration:0.4, delay: idx*0.15}}
    >
    <h3 className='text-lg font-semibold break-word'>
      {exp.role}
    </h3>
    <p className='text-sm text-gray-400 break-word'>
      {exp.company} | {exp.duration}
    </p>
    <p className='text-sm text-gray-300 break-word'>
      {exp.description}
    </p>
    </motion.article>

  </div>
)
}

const Experience = () => {
  const experiences = [
  {
    role: "Web Developer",
    company: "Brain Mentors",
    duration: "2022",
    description: "Built high-performance apps, integrated AI features, improved engagement by 10%.",
  },
  {
    role: "Web Developer Intern",
    company: "Mobisoft Technologies",
    duration: "2022 - 2023",
    description: "Gained hands-on web development experience.",
  },
  {
    role: "Graduate Engineer",
    company: "HCL Technologies",
    duration: "2024 - 2025",
    description: "Built frontend of GenAI-powered PV Intake App with Next.js & TS for US client.",
  },
];


const sceneRef = useRef(null);
const [isMobile, setIsMobile] = useState(false);

useEffect(() => {
  const checkMobile = ()=> setIsMobile(window.innerWidth < 768);
  checkMobile();
  window.addEventListener('resize', checkMobile);
  return () => window.removeEventListener('resize', checkMobile);
}, []);

const SCENE_HEIGHT = isMobile ? 160*experiences.length : 120*experiences.length;
const {scrollYProgress} = useScroll({
  target: sceneRef,
  offset: ["start start", "end end"]
});

const threshold = useMemo(()=>experiences.map((_, i) => (i + 1) / experiences.length), []);
const lineSize = useTransform(scrollYProgress, (v) => `${v*100}%`);

  return (
    <section id='experience' className='relative bg-black text-white'>
      <div ref={sceneRef}
      style={{height: `${SCENE_HEIGHT}vh`, minHeight:"120vh"}}
      className='relative'
      >
        <div className='sticky top-0 h-screen flex flex-col'>
          <h2 className='text-4xl sm:text-5xl font-semibold mt-5 text-center'>
            Experience
          </h2>
          <div className='flex flex-1 items-center justify-center px-6 pb-10'>
    {
      !isMobile &&(
        <div className='relative w-full max-w-7xl'>
          <div className='relative h-[6px] bg-white/15 rounded w-full overflow-hidden'>
          <motion.div className='absolute left-0 top-0 h-[6px] bg-white rounded origin-left'
          style={{width:lineSize}}
          >

          </motion.div>
          
          </div>
          <div className='relative flex justify-between mt-0 '>
            {experiences.map((exp, idx) => (
              <ExperienceItem
              key={idx}
              exp={exp}
              idx={idx}
              start={idx===0 ? 0 :threshold[idx-1] }
              end={threshold[idx]}
              scrollYProgress={scrollYProgress}
              layout="desktop"
              />
            ))}

          </div>
          </div>
    )}
    {
      isMobile &&(
        <div className='relative w-full max-w-md'>
          <div className='absolute left-0 top-0 bottom-0 w-[6px] bg-white/15 rounded'>
            <motion.div className='absolute top-0 left-0 w-[6px] bg-white rounded origin-top'
            style={{height: lineSize}}
            >

            </motion.div>
            </div>
            <div className='relative flex flex-col gap-10 ml-10 mt-10 pb-28'>
        {experiences.map((exp, idx) =>(
          <ExperienceItem
          key={idx}
              exp={exp}
              idx={idx}
              start={idx===0 ? 0 :threshold[idx-1] }
              end={threshold[idx]}
              scrollYProgress={scrollYProgress}
              layout="mobile"
          />
        ))}
          </div>
        </div>
    )}
          </div>

        </div>

      </div>
    </section>
  )
}

export default Experience
