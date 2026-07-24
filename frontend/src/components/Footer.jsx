function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="footer"
      aria-label="Application Footer"
    >
      <p>
        © {currentYear} Tool Lending Library
      </p>

      <span>
        Feature Complete CRUD • Client Project
      </span>
    </footer>
  );
}

export default Footer;