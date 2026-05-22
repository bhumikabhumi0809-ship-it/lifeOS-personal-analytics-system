// FULL effects/background.js

export function initBackgroundEffects(){

  const oldCanvas =
  document.getElementById(
    'bgCanvas'
  );

  if(oldCanvas){

    oldCanvas.remove();
  }

  const canvas =
  document.createElement(
    'canvas'
  );

  canvas.id =
    'bgCanvas';

  document.body.appendChild(
    canvas
  );

  const ctx =
    canvas.getContext(
      '2d'
    );

  let particles = [];

  function resize(){

    canvas.width =
      window.innerWidth;

    canvas.height =
      window.innerHeight;
  }

  resize();

  window.addEventListener(
    'resize',
    resize
  );

  /* PARTICLES */

  for(let i=0;i<70;i++){

    particles.push({

      x:
        Math.random() *
        canvas.width,

      y:
        Math.random() *
        canvas.height,

      radius:
        Math.random()*3,

      dx:
        (Math.random()-0.5)
        *0.3,

      dy:
        (Math.random()-0.5)
        *0.3
    });
  }

  function animate(){

    ctx.clearRect(

      0,
      0,

      canvas.width,
      canvas.height
    );

    particles.forEach(p=>{

      ctx.beginPath();

      ctx.arc(

        p.x,
        p.y,

        p.radius,

        0,
        Math.PI*2
      );

      ctx.fillStyle =

        'rgba(139,92,246,0.15)';

      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      if(
        p.x < 0 ||
        p.x > canvas.width
      ){

        p.dx *= -1;
      }

      if(
        p.y < 0 ||
        p.y > canvas.height
      ){

        p.dy *= -1;
      }
    });

    requestAnimationFrame(
      animate
    );
  }

  animate();
}