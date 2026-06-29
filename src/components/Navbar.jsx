const navItems = ['Catálogo', 'Novedades', 'Colecciones', 'Contacto'];

const styles = {
  navbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1rem 1.5rem',
    background: 'linear-gradient(90deg, #111827 0%, #1f2937 100%)',
    color: '#f9fafb',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.18)',
  },
  brand: {
    fontSize: '1.25rem',
    fontWeight: '700',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  links: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  link: {
    color: '#d1d5db',
    textDecoration: 'none',
    fontSize: '0.95rem',
    transition: 'color 0.2s ease',
  },
  button: {
    padding: '0.6rem 1rem',
    borderRadius: '999px',
    backgroundColor: '#f59e0b',
    color: '#111827',
    textDecoration: 'none',
    fontWeight: '600',
  },
};

export default function Navbar() {
  return (
    <nav style={styles.navbar}>
      <a href="#home" style={{ ...styles.brand, color: '#f9fafb', textDecoration: 'none' }}>
        Vaga Discos
      </a>

      <div style={styles.links}>
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
            style={styles.link}
          >
            {item}
          </a>
        ))}
      </div>

      <a href="#carrito" style={styles.button}>
        Comprar
      </a>
    </nav>
  );
}
