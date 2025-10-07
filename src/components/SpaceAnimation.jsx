import { useEffect, useRef } from "react";
import planet1 from "../assets/planet1.png";
import planet2 from "../assets/planet2.png";

export default function SpaceAnimation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let meteors = [];
    const numMeteors = 10;
    const planets = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create meteors
    for (let i = 0; i < numMeteors; i++) {
      meteors.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: Math.random() * 100 + 50,
        speed: Math.random() * 5 + 3,
        angle: Math.random() * 0.2 + 0.2,
      });
    }

    // Create planets (use images)
    planets.push({
      img: new Image(),
      x: canvas.width * 0.1,
      y: canvas.height * 0.2,
      scale: 0.15,
    });
    planets[0].img.src = planet1;

    planets.push({
      img: new Image(),
      x: canvas.width * 0.7,
      y: canvas.height * 0.3,
      scale: 0.2,
    });
    planets[1].img.src = planet2;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw meteors
      ctx.strokeStyle = "white";
      ctx.lineWidth = 2;
      meteors.forEach((m) => {
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.length * m.angle, m.y + m.length);
        ctx.stroke();

        m.x -= m.speed * m.angle;
        m.y += m.speed;

        if (m.y > canvas.height || m.x < 0) {
          m.x = Math.random() * canvas.width;
          m.y = -50;
          m.length = Math.random() * 100 + 50;
          m.speed = Math.random() * 5 + 3;
          m.angle = Math.random() * 0.2 + 0.2;
        }
      });

      // Draw planets
      planets.forEach((p) => {
        ctx.drawImage(
          p.img,
          p.x,
          p.y,
          p.img.width * p.scale,
          p.img.height * p.scale
        );
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />
  );
}
