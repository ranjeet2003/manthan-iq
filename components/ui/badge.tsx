import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-semibold leading-none [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        navy: "bg-navy-50 text-navy-800 ring-1 ring-inset ring-navy-100",
        saffron:
          "bg-saffron-50 text-saffron-800 ring-1 ring-inset ring-saffron-200",
        live: "bg-danger-soft text-danger ring-1 ring-inset ring-danger/15",
        success:
          "bg-success-soft text-success ring-1 ring-inset ring-success/15",
        outline: "text-muted ring-1 ring-inset ring-line-strong",
        solid: "bg-navy-900 text-white",
        glass: "bg-white/12 text-white ring-1 ring-inset ring-white/20 backdrop-blur",
      },
      size: {
        sm: "px-2 py-1 text-[0.6875rem]",
        md: "px-2.5 py-1.5 text-xs",
      },
    },
    defaultVariants: { variant: "navy", size: "md" },
  },
);

function Badge({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
