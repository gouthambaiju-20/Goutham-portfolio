const GridBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div
        className="
          absolute inset-0
          bg-[linear-gradient(rgba(0,229,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.05)_1px,transparent_1px)]
          bg-[size:50px_50px]
        "
      />
      
      <div
        className="
          absolute top-0 left-1/2
          w-[700px] h-[700px]
          bg-cyan-500/10 blur-[180px]
          -translate-x-1/2
        "
      />
    </div>
  );
};

export default GridBackground;
