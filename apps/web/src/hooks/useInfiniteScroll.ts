import { useEffect, useRef } from "react";

export const useInfiniteScroll = (
    callback: () => void,
    hasMore: boolean
) => {
    const observerRef = useRef<IntersectionObserver | null>(null);
    const targetRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!hasMore) return;

        observerRef.current = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                callback();
            }
        });

        if (targetRef.current) {
            observerRef.current.observe(targetRef.current);
        }

        return () => {
            observerRef.current?.disconnect();
        };
    }, [callback, hasMore]);

    return targetRef;
};