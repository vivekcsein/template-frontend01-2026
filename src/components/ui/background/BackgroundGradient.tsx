const BackgroundGradient = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-linear-to-b from-background via-background to-slate-50 dark:to-slate-950">
      {children}
    </div>
  );
};

export default BackgroundGradient;
