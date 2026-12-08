import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "../hooks";

type Props = {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
};

export default function Reveal({ children, delay = 0, as: Tag = "div", className = "", style }: Props) {
  const [ref, inView] = useInView<HTMLElement>(0.12);
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "in" : ""} ${className}`}
      style={{ ...style, ["--d" as string]: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
