import { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
const FRAME_COUNT = 240;

function pad(n: number) {
  return n.toString().padStart(3, '0');
}

export default function FrameScrubber() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Map scroll progress of the container to frame index
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

  useEffect(() => {
    let loadedCount = 0;

    // Preload all frames aggressively into memory
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/images/frames/ezgif-frame-${pad(i)}.jpg`;
      img.onload = () => {
        loadedCount++;
        setLoadingProgress(Math.floor((loadedCount / FRAME_COUNT) * 100));
        if (loadedCount === FRAME_COUNT) {
          setLoaded(true);
        }
      };
      images[i] = img; // 1-indexed to match frames
    }
  }, [images]);

  useEffect(() => {
    let animationFrameId: number;
    let lastDrawnIndex = -1;

    const renderCanvas = () => {
      const currentFrame = Math.min(FRAME_COUNT, Math.max(1, Math.round(frameIndex.get())));

      const needsResize = canvasRef.current && (
        canvasRef.current.width !== canvasRef.current.clientWidth ||
        canvasRef.current.height !== canvasRef.current.clientHeight
      );

      if (loaded && canvasRef.current && images.length) {
        if (currentFrame !== lastDrawnIndex || needsResize) {

          const canvas = canvasRef.current;
          const context = canvas.getContext('2d');

          if (needsResize) {
            // Match internal resolution to displayed size for sharp rendering
            canvas.width = canvas.clientWidth;
            canvas.height = canvas.clientHeight;
          }

          if (context) {
            const img = images[currentFrame];
            if (img && img.complete && img.naturalWidth > 0) {
              const canvasRatio = canvas.width / canvas.height;
              const imgRatio = img.naturalWidth / img.naturalHeight;

              let drawWidth, drawHeight, offsetX, offsetY;

              // Simulate object-fit: cover
              if (canvasRatio > imgRatio) {
                drawWidth = canvas.width;
                drawHeight = canvas.width / imgRatio;
                offsetX = 0;
                offsetY = (canvas.height - drawHeight) / 2;
              } else {
                drawWidth = canvas.height * imgRatio;
                drawHeight = canvas.height;
                offsetX = (canvas.width - drawWidth) / 2;
                offsetY = 0;
              }

              context.clearRect(0, 0, canvas.width, canvas.height);
              context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

              lastDrawnIndex = currentFrame;
            }
          }
        }
      }
      animationFrameId = requestAnimationFrame(renderCanvas);
    };

    renderCanvas();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [loaded, frameIndex, images]);

  // Content opacity fades in during the final frames
  const textOpacity = useTransform(frameIndex, [200, 230], [0, 1]);
  const textY = useTransform(frameIndex, [200, 230], [20, 0]);



  return (
    <div ref={containerRef} className="relative w-full" style={{ height: "400vh" }}>
      {/* Sticky container covering the full viewport */}
      <div className="sticky top-0 w-full overflow-hidden bg-black flex items-center justify-center text-white" style={{ height: "100vh" }}>

        {/* Loader */}
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900 z-30">
            <div className="text-sky-500 font-bold text-2xl mb-4 animate-pulse">Loading Experience...</div>
            <div className="w-64 h-2 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-sky-500 transition-all duration-300" style={{ width: `${loadingProgress}%` }}></div>
            </div>
            <div className="mt-2 text-sm text-gray-400">{loadingProgress}%</div>
          </div>
        )}

        {/* Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 block"></canvas>

        {/* Overlay Content at the end inside the sticky container */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center z-[100] text-center pointer-events-none"
          style={{ opacity: textOpacity, y: textY }}
        >
          <div className="pointer-events-auto container mx-auto px-4 mt-32">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] text-white">
              Welcome to <span className="text-yellow-400">Apex Academy</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-xl mx-auto text-gray-100 drop-shadow-lg font-medium">
              Where excellence meets opportunity. Nurturing the leaders of tomorrow through holistic education.
            </p>
            <div className="flex justify-center">
              <Link to="/admissions" className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-full font-bold text-base transition-all duration-300 transform hover:-translate-y-1 shadow-2xl flex items-center justify-center gap-2">
                Apply for Admission <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
