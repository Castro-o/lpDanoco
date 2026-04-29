"use client";

import { useTextScramble } from "@/hooks/useTextScramble";

interface ScrambleTextProps {
  text: string;
  className?: string;
  as?: React.ElementType;
  speed?: number;
}

export default function ScrambleText({
  text,
  className = "",
  as: Tag = "span",
  speed = 30,
}: ScrambleTextProps) {
  const { display, scramble, reset } = useTextScramble(text, speed);

  return (
    <Tag
      className={className}
      onMouseEnter={scramble}
      onMouseLeave={reset}
    >
      {display}
    </Tag>
  );
}
