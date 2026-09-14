import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export const pillVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full border-0 font-sans font-bold uppercase tracking-[0.14em] transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        primary: "bg-plum text-cream hover:bg-plum-soft",
        cream: "bg-cream text-plum hover:bg-blush hover:text-plum",
        blush: "bg-blush text-plum hover:brightness-105",
        outline: "bg-transparent text-plum ring-1 ring-inset ring-plum/30 hover:bg-plum/5",
        blushOutline: "bg-transparent text-blush ring-2 ring-inset ring-blush hover:bg-blush hover:text-plum",
        ghostCream: "bg-cream/15 text-cream hover:bg-cream/25",
        blushToPlum: "bg-blush text-plum hover:bg-plum hover:text-cream active:bg-plum active:text-cream",
      },
      size: {
        sm: "h-9 px-4 text-[10px]",
        md: "h-11 px-6 text-[11px]",
        lg: "h-14 px-8 text-xs",
        icon: "size-10 tracking-normal",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface PillButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof pillVariants> {
  asChild?: boolean;
}

export function PillButton({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: PillButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(pillVariants({ variant, size }), className)} {...props} />;
}
