import './index.css';

const WhyJoin = () => {
  return (
    <section className="why-join-section">
      <h2 className="why-title">Why Join <span>STEM CLUB?</span></h2>
      <div className="why-content">
        <div className="why-card">
          <h3>Accessible & <span>Free for All</span></h3>
          <p>
            STEM CLUB offers access to everyone, especially focused on rural communities 
            in India, making professional skills and growth achievable without financial barriers.
          </p>
        </div>

        <div className="why-card">
          <h3>Build Skills with <span>Purpose</span></h3>
          <p>
            Our unique “social fee” system lets you contribute to social and environmental 
            causes, making each skill you gain a gift to your community.
          </p>
        </div>

        <div className="why-card">
          <h3>Community <span>Support & Guidance</span></h3>
          <p>
            Join a community of learners, share your progress, and get feedback from 
            instructors and peers.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyJoin;
