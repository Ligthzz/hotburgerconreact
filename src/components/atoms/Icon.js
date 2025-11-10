const Icon = ({ icon, size = 2, onClick }) => {
  return (
    <i
      className={`bi bi-${icon}`}
      style={{ fontSize: `${size}rem`, cursor: onClick ? 'pointer' : 'default' }}
      onClick={onClick}
    ></i>
  );
};

export default Icon;

