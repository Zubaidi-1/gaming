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
                `block text-sm font-medium text-[#0b090a] ` +
                className
            }
        >
            {value ? value : children}
        </label>
    );
}
