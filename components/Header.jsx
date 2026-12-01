const links = [
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

export default function Header() {
  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#top">Valli Ganti</a>
        <div className="nav">
          <nav aria-label="Sections">
            {links.map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
          <a className="btn gold" href="mailto:valliganti12@gmail.com">Hire Me →</a>
        </div>
      </div>
    </header>
  );
}
