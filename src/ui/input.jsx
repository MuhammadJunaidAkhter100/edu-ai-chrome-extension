import * as React from "react";
import { cn } from "./lib/utils";
import { useTheme } from "next-themes"; // Import the useTheme hook

const Input = React.forwardRef(({ className, type, linkIcon: LinkIcon, imageIcon: ImageIcon, ...props }, ref) => {
  const { theme } = useTheme();
  const isLightMode = theme === "light";

  return (
    <div className="relative flex items-center">
      <input
        type={type}
        className={cn(
          `flex h-9 w-100 rounded-md border-input ${
            theme=="light" ? "bg-[#121212] border-[#F1F894] text-[#FFFFFF] placeholder:text-[#ffffff]" : "bg-[#F1F894] border-black text-[#121212] placeholder:text-[#121212]"
          } px-3 py-2 pr-10 text-sm font-semibold ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground  focus-visible:outline-none 
          //focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1//
          disabled:cursor-not-allowed disabled:opacity-50`,
          className
        )}
        ref={ref}
        {...props}
      />
      {LinkIcon && (
        <div className="absolute right-10">
          <LinkIcon  className={`h-6 w-6 ${isLightMode ? "text-[#FFFFFF]" : "text-[#121212]"}`} />
        </div>
      )}
      {ImageIcon && (
        <div className="absolute right-3">
          <ImageIcon className={`h-6 w-6 ${isLightMode ? "text-[#FFFFFF]" : "text-[#121212]"}`} />
        </div>
      )}
    </div>
  );
});

Input.displayName = "Input";

export { Input };
