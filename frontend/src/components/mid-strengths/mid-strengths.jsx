import "./mid-strengths.css";

export default function MidStrengths() {
  const strengths = [
    {
      title: "Logo's Creations",
      description: "Craft unique and memorable logos that capture your brand's identity and leave a lasting impression on your audience."
    },
    {
      title: "OpenAI Integration",
      description: "Enhance the capabilities of your applications with our seamless plugin solutions, specifically designed for effortless integration with OpenAI."
    },
    {
      title: "Mobile Application Development",
      description: "Discover the power of mobile app development at Codestellar Technologies. With expertise in technologies like React Native and Flutter, we unlock the full potential of your business."
    },
    {
      title: "UX/UI Design",
      description: "Unleash the power of UX/UI design. Our unique designs are user-centric and visually stunning, guaranteed to captivate your audience."
    },
    {
      title: "Web Application Development",
      description: "At Zest digi media, we bring together an expert team of talented professionals and leverage modern technologies to deliver end-to-end solutions."
    },
    {
      title: "Full Stack Development",
      description: "Experience the power of full stack development. From front-end to back-end, we've got you covered."
    }
  ];

  return (
    <div className="app">
      <section className="strengths-section">
        <h2>Our Key Strengths</h2>
        <div className="strengths-grid">
          {strengths.map((strength, index) => (
            <div key={index} className="strength-card">
              <h3>{strength.title}</h3>
              <p>{strength.description}</p>
              <div className="card-hover-effect"></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
