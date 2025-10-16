import React, { useState } from "react";
import gitarman from "../../assets/gitarman.png";
import mic from "../../assets/mic.png";
import skills from "../../assets/skills.png";
import creative from "../../assets/creative.png";
import community from "../../assets/community.png";
import female from '..//..//assets/female.png'
import green1 from '../../assets/green1.png'
import green2 from '../../assets/green2.png'
import green3 from '../../assets/green3.png'
import green4 from '../../assets/green4.png'

import "./index.css";

const Feed = () => {
  const slides = [
    {
      heading: "Feeding stray animals led me to discover my love for singing.",
      features: [
        { icon: mic, text: "Vocal Techniques" },
        { icon: skills, text: "Performance Skills" },
        { icon: creative, text: "Creative Expression" },
        { icon: community, text: "Community Building" },
      ],
      image: gitarman,
      name: "Amit Chauhan",
      role: "Singing Club Member",
      bgcolor: "linear-gradient(to bottom, #5ca9ff, #e8f4ff)",
    },
    {
      heading: "Coding gave me creativity, confidence, and purpose.",
      features: [
        { icon: green1, text: "Programming Logic" },
        { icon: green2, text: "Team Collaboration" },
        { icon: green3, text: "Problem Solving" },
        { icon: green4, text: "Community Learning" },
      ],
      image: female,
      name: "Rani Singh",
      role: "Painting Club Member",
      bgcolor: "linear-gradient(to bottom, #7EE347, #e8f4ff)",
      color:"#1B5B0B",
      memberClass:"member-green",
      bg:"bg-green"
    },
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  const { heading, features, image, name, role,bgcolor,color,memberClass,bg } = slides[index];

  return (
    <div className="slider-wrapper">
      <button className="arrow-btn prev" onClick={prevSlide}>
        &#10094;
      </button>

      <div className="slider-card" style={{ background: bgcolor }}>
        <div className="slider-content">
          <h2 className="slider-heading"  style={{ color: color }}>{heading}</h2>

          <div className={`slider-features ${bg}`}>
            {features.map((item, i) => (
              <div className="feature-item" key={i}>
                <img src={item.icon} alt="" />
                {item.text}
              </div>
            ))}
          </div>

          <button className="explore-link">Explore More</button>
        </div>

        <img src={image} alt={name} className="slider-image" />

        <div className={`member-info ${memberClass}`}>
          <p className="member-name">{name}</p>
          <p className="member-role">{role}</p>
        </div>
      </div>

      <button className="arrow-btn next" onClick={nextSlide}>
        &#10095;
      </button>
    </div>
  );
};

export default Feed;
