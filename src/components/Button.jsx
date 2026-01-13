function Button({ children, ...props }) {
  return (
    <button
      className="px-5 py-2.5 rounded-lg bg-[rgb(63,114,175)] text-[rgb(249,247,247)] font-medium text-sm md:text-base 
             hover:bg-[rgb(49,92,141)] transition-colors focus:outline-none focus:ring-2 focus:ring-[rgb(63,114,175)]"
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
