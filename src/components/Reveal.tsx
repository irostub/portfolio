import { createElement, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

interface Props {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
}

// 화면에 들어올 때 fade + translate로 등장한다. delay(ms)로 리스트 stagger를 만든다.
export function Reveal({ as = "div", delay = 0, className = "", children }: Props) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return createElement(
    as,
    {
      ref,
      className: `reveal ${className}`.trim(),
      style: { "--d": `${delay}ms` } as CSSProperties,
    },
    children,
  );
}
