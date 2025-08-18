import "./../Style/About.css";
import { aboutContent } from "../constant/about"; 

function About() {
  return (
    <section className="w-full max-w-[1440px] mx-auto">
      <h1 className = "title">{aboutContent.title}</h1>
      <p className = "text">{aboutContent.text}</p>
    </section>
  );
}

export default About;
