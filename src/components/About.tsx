import "./../Style/About.css";
import { aboutContent } from "../constant/about"; 

function About() {
  return (
    <section className="about">
      <h1 className = "title">{aboutContent.title}</h1>
      <p className = "text">{aboutContent.text}</p>
    </section>
  );
}

export default About;
