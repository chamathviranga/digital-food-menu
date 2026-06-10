export default function InputLabel({
    value,
    className = '',
    children,
    ...props
}) {
    return (
        <label
            {...props}
            className={
                `block text-[9px] text-gray-500 uppercase tracking-widest font-bold font-mono ` +
                className
            }
        >
            {value ? value : children}
        </label>
    );
}
