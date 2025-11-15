export function Textarea({ className, ...props }) {
return (
<textarea
className={`border rounded-md p-2 text-sm w-full min-h-[120px] ${className}`}
{...props}
/>
);
}