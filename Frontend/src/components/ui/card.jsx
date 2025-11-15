export function Card({ className, children }) {
return <div className={`border rounded-lg p-6 shadow-sm ${className}`}>{children}</div>;
}