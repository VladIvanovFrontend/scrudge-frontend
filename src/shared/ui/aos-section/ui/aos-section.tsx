import {ReactNode} from 'react';
import 'aos/dist/aos.css';

interface AOSSectionProps {
    children: ReactNode;
    delay?: number;
    animation?: string;
    className?: string;
}

export const AOSSection = ({
    children,
    delay = 0,
    animation = 'fade-up',
    className,
}: AOSSectionProps) => (
    <div
        data-aos={animation}
        data-aos-delay={delay * 100}
        className={className}
    >
        {children}
    </div>
);
