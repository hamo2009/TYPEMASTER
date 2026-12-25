import "../styles/Features.css";
import data from "../data/data";

function Features() {
  return (
    <section className="features">
      {data.map((item) => (
        <div className="feature" key={item.id}>
          <div className="feature-icon">
            {item.icon}
          </div>

          <h3>{item.title}</h3>

          <p>{item.text}</p>
        </div>
      ))}
    </section>
  );
}

export default Features;