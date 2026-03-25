import React, { useRef , useEffect} from 'react'

const ParticlaBackground = () => {
 const canvasref= useRef()
 useEffect(()=>{
      const canvas = canvasref.current;
      const ctx = canvas.getContext('2d');

      let particles = [];
      const particlescount = 50;
      const colors = ['#ff1461', '#18ff92', '#5a87ff', '#fbf38c'];

      class Particle{
        constructor(){
          this.x = Math.random() *canvas.width;
          this.y = Math.random() *canvas.height;
          this.size = Math.random() *3 +1;
          this.color = colors[Math.floor(Math.random() *colors.length)];
          this.speedx = (Math.random() -0.5) *0.5;
          this.speedy = (Math.random() -0.5) *0.5;

        }

        draw(){
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI *2);
          ctx.shadowBlur = 10;
          ctx.shadowColor = this.color;
          ctx.fillStyle= this.color;
          ctx.fill();
        }

        update(){
          this.x += this.speedx;
          this.y += this.speedy;

          if(this.x < 0) this.x = canvas.width;
          if(this.x > canvas.width) this.x =0;
          if(this.y < 0) this.y = canvas.height;
          if(this.y > canvas.height) this.y =0;

          this.draw();
        }

      }

      function init(){
        particles = [];
        for(let i=0; i<particlescount; i++){
          particles.push(new Particle)
        }
      }

      function handleResize(){
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
      }

      handleResize();
      window.addEventListener('resize', handleResize);

      let animationId;
      function animate(){
        ctx.clearRect(0,0, canvas.width, canvas.height);
        particles.forEach(P => P.update());
        animationId = requestAnimationFrame(animate);
      }
      animate();
      return()=>{
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize',handleResize);
      }

    },[])

  return (
    <canvas ref={canvasref}
    className='pointer-events-none absolute top-0 left-0 w-full h-full z-0'
    >
      
    </canvas>
  )
}

export default ParticlaBackground
