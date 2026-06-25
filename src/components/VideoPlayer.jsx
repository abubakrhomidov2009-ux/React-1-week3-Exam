import React, { useState, useRef } from 'react';
import { Play } from 'lucide-react';

export const VideoPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef(null);

    const togglePlay = () => {
        if (isPlaying) {
            videoRef.current.pause();
            setIsPlaying(false);
        } else {
            videoRef.current.play();
            setIsPlaying(true);
        }
    };

    return (
        <div className="max-w-360 m-auto px-4 lg:px-0 my-10">
            <div
                className="relative w-full aspect-1800/921 rounded-lg overflow-hidden cursor-pointer group bg-black"
                onClick={togglePlay}
            >
                <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" 
                    loop
                    playsInline
                />

                <div
                    className={`absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity duration-300 ${isPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'
                        }`}
                >
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FCD54C] rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-300 hover:scale-110">
                        <Play className="w-6 h-6 md:w-8 md:h-8 text-black fill-black ml-1" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoPlayer;