import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "../../utils/class";


export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;


export function DialogContent({ className, ...props }) {
return (
<DialogPrimitive.Portal>
<DialogPrimitive.Overlay className="fixed inset-0 bg-black/40" />
<DialogPrimitive.Content
className={cn(
"fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg",
className
)}
{...props}
/>
</DialogPrimitive.Portal>
);
}