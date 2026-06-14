import { useRef } from "react";

export default function useSound() {
    const audioRef=useRef(null);
    const unlockedRef=useRef(false);

    const playSound=(src) => {
        if (!src) return;

        if (!audioRef.current) {
            audioRef.current=new Audio();
        }

        const audio=audioRef.current;

        audio.pause();
        audio.currentTime=0;
        audio.src=src;
        audio.volume=0.4;

        const playPromise=audio.play();

        playPromise
            .then(() => {
                unlockedRef.current=true;
            })
            .catch((err) => {
                console.log("Blocked until user click:", err);
            });
    };

    return { playSound };
}
