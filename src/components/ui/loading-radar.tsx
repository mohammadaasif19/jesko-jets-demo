"use client";
import { motion } from "framer-motion";

const LoadingRadar: React.FC = () => {
    return (
        <div className="relative flex items-center justify-center w-[150px] h-[150px] rounded-full border border-neutral-800 shadow-[25px_25px_75px_rgba(0,0,0,0.55)] overflow-hidden">
            {/* inner dashed ring */}
            <div className="absolute inset-5 rounded-full border border-dashed border-neutral-700 shadow-[inset_-5px_-5px_25px_rgba(0,0,0,0.25),inset_5px_5px_35px_rgba(0,0,0,0.25)]" />

            {/* center dashed circle */}
            <div className="absolute w-[50px] h-[50px] rounded-full border border-dashed border-neutral-700 shadow-[inset_-5px_-5px_25px_rgba(0,0,0,0.25),inset_5px_5px_35px_rgba(0,0,0,0.25)]" />

            {/* radar sweep */}
            <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 w-1/2 h-full bg-transparent origin-top-left border-t border-dashed border-white/30"
            >
                <span className="absolute top-0 left-0 w-full h-full bg-[seagreen] origin-top-left rotate-[-55deg] blur-[30px] drop-shadow-[20px_20px_20px_seagreen]" />
            </motion.span>
        </div>
    );
};

export default LoadingRadar;
