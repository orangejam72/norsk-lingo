export default function PageContainer({ children, style = {} }) {
  return (
    <div style={{
      maxWidth: 480,
      margin: '0 auto',
      padding: '0 16px 16px',
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      ...style,
    }}>
      {children}
    </div>
  );
}
