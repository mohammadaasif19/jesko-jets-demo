"use client";
import { useEffect, useRef } from "react";
import { MotionValue } from "framer-motion";
import { useWindowSize } from "@/hooks/useWindowSize";

interface CanvasSequenceProps {
    images: HTMLImageElement[];
    frameIndex: number | MotionValue<number>;
}

export default function CanvasSequence({ images, frameIndex }: CanvasSequenceProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { width, height } = useWindowSize();

    useEffect(() => {
        if (!images || images.length === 0 || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        let animationFrameId: number;
        let lastRenderedIndex = -1;

        const render = () => {
            // Only resize if actual dimensions changed
            if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                lastRenderedIndex = -1; // Force re-render on resize
            }

            const currentIndex = typeof frameIndex === 'number' ? frameIndex : frameIndex.get();
            const targetIndex = Math.min(Math.floor(currentIndex), images.length - 1);

            if (targetIndex !== lastRenderedIndex) {
                const img = images[targetIndex];
                if (img) {
                    const imgRatio = img.width / img.height;
                    const canvasRatio = canvas.width / canvas.height;

                    let renderWidth, renderHeight, x, y;

                    if (canvasRatio > imgRatio) {
                        renderWidth = canvas.width;
                        renderHeight = canvas.width / imgRatio;
                        x = 0;
                        y = (canvas.height - renderHeight) / 2;
                    } else {
                        renderWidth = canvas.height * imgRatio;
                        renderHeight = canvas.height;
                        x = (canvas.width - renderWidth) / 2;
                        y = 0;
                    }

                    // No need to clearRect when drawing opaque image over entire canvas
                    ctx.drawImage(img, x, y, renderWidth, renderHeight);
                    lastRenderedIndex = targetIndex;
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        animationFrameId = requestAnimationFrame(render);

        return () => cancelAnimationFrame(animationFrameId);
    }, [width, height, images, frameIndex]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
        />
    );
}
