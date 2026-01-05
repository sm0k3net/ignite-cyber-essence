import { useCountUp } from "@/hooks/useCountUp";

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  delay?: number;
  className?: string;
}

const AnimatedCounter = ({ 
  end, 
  suffix = "", 
  prefix = "",
  duration = 2000, 
  delay = 0,
  className = ""
}: AnimatedCounterProps) => {
  const { count, ref } = useCountUp({ end, duration, delay });

  return (
    <div ref={ref} className={className}>
      {prefix}{count}{suffix}
    </div>
  );
};

export default AnimatedCounter;
