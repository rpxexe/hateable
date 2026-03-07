"use clint"

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";


interface HintProps{
    children: React.ReactNode;
    text: string;
    side?: "right" | "left" | "top" | "bottom";
    align?: "start" | "center" | "end";
}
export const Hint = ({
    children,
    text,
    side = "right",
    align="center",
}:HintProps) => {
  return (
      <TooltipProvider>
          <Tooltip>
              <TooltipTrigger asChild>
                  {children}
              </TooltipTrigger>
              <TooltipContent side={side} align={align}>
                  <p>{text}</p>
              </TooltipContent>
          </Tooltip>
    </TooltipProvider>
  )
}