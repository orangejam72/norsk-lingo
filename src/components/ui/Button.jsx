export default function Button({ children, onClick, variant = 'primary', disabled = false, fullWidth = false, style = {} }) {
  const styles = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 56,
    padding: '0 24px',
    borderRadius: 'var(--radius)',
    fontSize: 18,
    fontWeight: 800,
    letterSpacing: '.5px',
    transition: 'transform .1s, box-shadow .1s',
    width: fullWidth ? '100%' : undefined,
    opacity: disabled ? .5 : 1,
    cursor: disabled ? 'not-allowed' : 'pointer',
    ...variantStyle(variant),
    ...style,
  };

  return (
    <button
      style={styles}
      onClick={disabled ? undefined : onClick}
      onMouseDown={e => !disabled && (e.currentTarget.style.transform = 'translateY(3px)')}
      onMouseUp={e => (e.currentTarget.style.transform = '')}
      onMouseLeave={e => (e.currentTarget.style.transform = '')}
    >
      {children}
    </button>
  );
}

function variantStyle(variant) {
  switch (variant) {
    case 'primary':
      return { background: 'var(--green)', color: '#fff', boxShadow: '0 4px 0 var(--green-dk)' };
    case 'blue':
      return { background: 'var(--blue)', color: '#fff', boxShadow: '0 4px 0 var(--blue-dk)' };
    case 'danger':
      return { background: 'var(--red)', color: '#fff', boxShadow: '0 4px 0 var(--red-dk)' };
    case 'ghost':
      return { background: 'transparent', color: 'var(--gray-dk)', border: '2px solid var(--gray)' };
    case 'white':
      return { background: '#fff', color: 'var(--text)', boxShadow: '0 4px 0 var(--gray)' };
    default:
      return {};
  }
}
