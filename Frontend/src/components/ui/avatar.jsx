import * as AvatarPrimitive from "@radix-ui/react-avatar";


export function Avatar({ src, name }) {
return (
<AvatarPrimitive.Root className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
<AvatarPrimitive.Image src={src} alt={name} />
<AvatarPrimitive.Fallback>{name?.charAt(0)}</AvatarPrimitive.Fallback>
</AvatarPrimitive.Root>
);
}