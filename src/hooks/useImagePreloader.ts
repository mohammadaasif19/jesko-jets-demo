"use client";
import { useState, useEffect } from "react";

export function useImagePreloader(
    folderPath: string,
    frameCount: number,
    padLength: number = 4,
    prefix: string = "",
    extension: string = ".jpg"
) {
    const [state, setState] = useState({
        images: [] as HTMLImageElement[],
        progress: 0,
        isLoaded: false,
    });

    useEffect(() => {
        let imagesLoaded = 0;
        const images: HTMLImageElement[] = [];

        const onLoad = () => {
            imagesLoaded++;
            if (imagesLoaded === frameCount) {
                setState((prev) => ({
                    ...prev,
                    progress: 100,
                    isLoaded: true,
                }));
            } else {
                setState((prev) => ({
                    ...prev,
                    progress: (imagesLoaded / frameCount) * 100,
                }));
            }
        };

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = `${folderPath}${prefix}${String(i).padStart(padLength, '0')}${extension}`;
            img.onload = onLoad;
            img.onerror = () => {
                console.error(`Failed to load image: ${img.src}`);
                onLoad();
            }
            images.push(img);
        }

        setState(prev => ({ ...prev, images }));
    }, [folderPath, frameCount, padLength, prefix, extension]);

    return state;
}
