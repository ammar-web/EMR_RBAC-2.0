function GlassCard({ children, className = "" }) {
  return (
    <div className={`glass ${className}`}>
      {children}
    </div>
  );
}

export default GlassCard;