function GridBox({ span, children }) {
  return (
    <div className={`grid-box span-${span}`}>
      {children}
    </div>
  );
}

export default GridBox;