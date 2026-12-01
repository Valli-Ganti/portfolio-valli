import Typewriter from "./Typewriter";

const words = ["React interfaces", "Next.js apps", "responsive layouts", "REST APIs with Node.js"];
const d = (ms) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <div className="hero">
      <p className="hi rise code" style={d(0)}>Hi, I’m</p>
      <h1>
        <span className="mask"><span style={d(100)}>Valli</span></span>
        <span className="mask"><span style={d(230)}>Sushmitha</span></span>
        <span className="mask"><span style={d(360)}>Ganti</span></span>
      </h1>
      <p className="type rise" style={d(700)}>I build <Typewriter words={words} /></p>
      <p className="lede rise" style={d(850)}>
        Front-end developer in Hyderabad with 2+ years of experience building responsive,
        user-friendly web apps with React.js and Next.js.
      </p>
      <div className="cta rise" style={d(1000)}>
        <a className="btn gold" href="#projects">See my projects</a>
        <a className="btn line" href="#contact">Get in touch</a>
      </div>
    </div>
  );
}
