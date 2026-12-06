export const LoginFormDivider = () => {
  return (
    <div className="flex items-center gap-4 my-6">
      <div className="flex-1 h-px bg-foreground/8" />
      <span className="text-foreground/25 text-xs uppercase tracking-wider">
        or continue with
      </span>
      <div className="flex-1 h-px bg-foreground/8" />
    </div>
  );
};
