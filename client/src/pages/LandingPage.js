
// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import './LandingPage.css';
// import axios from 'axios';

// const images = [
//   "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=600&auto=format&fit=crop&q=60",
//   "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=600&auto=format&fit=crop&q=60",
//   "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=600&auto=format&fit=crop&q=60"
// ];

// const LandingPage = () => {
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [announcements, setAnnouncements] = useState([]);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImageIndex(prev => (prev + 1) % images.length);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   // Fetch announcements from backend
//   useEffect(() => {
//     axios.get('http://localhost:5000/api/announcements')
//       .then(res => setAnnouncements(res.data))
//       .catch(err => console.error('Failed to fetch announcements:', err));
//   }, []);

//   return (
//     <div>
//       {/* Header */}
//       <header className="landing-header">
//         <div className="logo">
//           <h1>TripTales</h1>
//         </div>
//         <nav>
//           <Link to="/login" className="btn">Login</Link>
//           <Link to="/register" className="btn">Register</Link>
//         </nav>
//       </header>

//       {/* Carousel */}
//       <div className="carousel">
//         <img src={images[currentImageIndex]} alt="Travel Pic" />
//       </div>

//       {/* Announcements Section */}
//       <section className="landing-announcements">
//         <h2>📢 Latest Announcements</h2>
//         <div className="announcement-list">
//           {announcements.length > 0 ? (
//             announcements.map((a) => (
//               <div key={a.id} className="announcement-card">
//                 <h4>{a.title}</h4>
//                 <p>{a.message}</p>
//                 <small>📅 {new Date(a.created_at).toLocaleString()}</small>
//               </div>
//             ))
//           ) : (
//             <p>No announcements yet.</p>
//           )}
//         </div>
//       </section>
//     </div>
//   );
// };

// export default LandingPage;

import React, { useState, useEffect } from 'react';
import './LandingPage.css';
import axios from 'axios';

const carouselImages = [
  {
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8blm1j6kN-_UiRlKRt2ogsRSSV9ANrpisPA&s',
    label: 'BEACH'
  },
  {
    url: 'https://media.istockphoto.com/id/486220306/photo/sunrise-at-pyramid-lake.jpg?s=612x612&w=0&k=20&c=T0jJYrSbEFZVg1hhmJbfxaBRBDk28kd-l9zSHgg-xxk=',
    label: 'NATURE'
  },
  {
    url: 'https://cdn.sanity.io/images/ocl5w36p/prod5/c55bfc092d743aa870f29190637e8ee331f16983-1280x1760.jpg?w=380',
    label: 'HOTEL'
  },
  {
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZAHKqhXj17jU9eAqci-qaB7mhW3WbiedOOg&s',
    label: 'MOUNTAINS'
  },
  {
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOFNoLwtSDImW0DP1pLXT2pcsK9SnubqVfZg&s',
    label: 'TEMPLE'
  }
];

export default function LandingPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    axios.get('http://localhost:5000/api/announcements')
      .then(res => setAnnouncements(res.data))
      .catch(err => console.error('Failed to fetch announcements:', err));
  }, []);

  // Rotating carousel logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
    }, 3000); // Change image every 3 seconds
    return () => clearInterval(interval);
  }, []);

  // Get visible images (3 at a time, rotating)
  const getVisibleImages = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(carouselImages[(carouselIndex + i) % carouselImages.length]);
    }
    return visible;
  };

  return (
    <div className="landing-container">
      <header className="landing-header">
        <div className="logo"> TripTales</div>
        <nav>
          <a href="/login" className="btn">Login</a>
          <a href="/register" className="btn">Register</a>
        </nav>
      </header>

      <div className="main-section">
        <div className="left-text">
          <h2>NEVER STOP <br /> EXPLORING THE <br /> WORLD.</h2>
          <p>"Discover, share, and relive your most unforgettable journeys. TripTales isn't just about travel — it's about the stories that stay with you forever."</p>
          <button className="learn-btn">LEARN MORE</button>
        </div>

        <div className="carousel-cards">
          {getVisibleImages().map((item, index) => (
            <div className="carousel-card" key={index}>
              <img src={item.url} alt={item.label} />
              <div className="label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="announcements-bar">
        <h3>📢 Latest Announcements</h3>
        <div className="announcement-list">
          {announcements.length > 0 ? (
            announcements.map((a, i) => (
              <div className="announcement-card" key={i}>
                <h4>{a.title}</h4>
                <p>{a.message}</p>
                <small>📅 {new Date(a.created_at).toLocaleString()}</small>
              </div>
            ))
          ) : (
            <p>No announcements yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
