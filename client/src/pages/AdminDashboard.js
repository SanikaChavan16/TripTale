// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import './AdminDashboard.css';

// const AdminDashboard = () => {
//   const [title, setTitle] = useState('');
//   const [message, setMessage] = useState('');
//   const [announcements, setAnnouncements] = useState([]);

//   useEffect(() => {
//     fetchAnnouncements();
//   }, []);

//   const fetchAnnouncements = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/announcements');
//       setAnnouncements(res.data);
//     } catch (error) {
//       console.error("Failed to load announcements:", error);
//     }
//   };

//   const handleAddAnnouncement = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post('http://localhost:5000/api/announcements', {
//         title,
//         message
//       });
//       setTitle('');
//       setMessage('');
//       fetchAnnouncements();
//     } catch (error) {
//       console.error("Failed to add announcement:", error);
//     }
//   };

//   return (
//     <div className="admin-dashboard">
//       <h2>📢 Admin Dashboard</h2>

//       <form onSubmit={handleAddAnnouncement} className="announcement-form">
//         <input
//           type="text"
//           placeholder="Announcement Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           required
//         />
//         <textarea
//           placeholder="Enter your message..."
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           required
//         ></textarea>
//         <button type="submit">Add Announcement</button>
//       </form>

//       <h3>🔔 Existing Announcements</h3>
//       <div className="announcement-list">
//         {announcements.map((a) => (
//           <div key={a.id} className="announcement-card">
//             <h4>{a.title}</h4>
//             <p>{a.message}</p>
//             <small>📅 {new Date(a.created_at).toLocaleString()}</small>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;
// // import React, { useState, useEffect } from "react";
// // import axios from "axios";

// // const AdminDashboard = () => {
// //   const [title, setTitle] = useState("");
// //   const [message, setMessage] = useState("");
// //   const [announcements, setAnnouncements] = useState([]);

// //   const fetchAnnouncements = async () => {
// //     try {
// //       const response = await axios.get("http://localhost:5000/api/announcements");
// //       setAnnouncements(response.data);
// //     } catch (error) {
// //       console.error("Error fetching announcements:", error);
// //     }
// //   };

// //   const handleAddAnnouncement = async () => {
// //     try {
// //       await axios.post("http://localhost:5000/api/announcements", { title, message });
// //       setTitle("");
// //       setMessage("");
// //       fetchAnnouncements(); // 👈 refresh list after adding
// //     } catch (error) {
// //       console.error("Error adding announcement:", error);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchAnnouncements(); // 👈 fetch on load
// //   }, []);

// //   return (
// //     <div>
// //       <h2>📢 Admin Dashboard</h2>
// //       <input
// //         type="text"
// //         placeholder="Announcement Title"
// //         value={title}
// //         onChange={(e) => setTitle(e.target.value)}
// //       />
// //       <textarea
// //         placeholder="Announcement Message"
// //         value={message}
// //         onChange={(e) => setMessage(e.target.value)}
// //       />
// //       <button onClick={handleAddAnnouncement}>Add Announcement</button>

// //       <h3>🔔 Existing Announcements</h3>
// //       <ul>
// //         {announcements.map((announcement) => (
// //           <li key={announcement.id}>
// //             <strong>{announcement.title}</strong>: {announcement.message}
// //           </li>
// //         ))}
// //       </ul>
// //     </div>
// //   );
// // };

// // export default AdminDashboard;
// // import React, { useState, useEffect } from "react";
// // import axios from "axios";
// // import './AdminDashboard.css'; // optional if you want styling

// // const AdminDashboard = () => {
// //   const [title, setTitle] = useState("");
// //   const [message, setMessage] = useState("");
// //   const [announcements, setAnnouncements] = useState([]);

// //   useEffect(() => {
// //     fetchAnnouncements(); // Load on page load
// //   }, []);

// //   const fetchAnnouncements = async () => {
// //     try {
// //       const response = await axios.get("http://localhost:5000/api/announcements");
// //       setAnnouncements(response.data);
// //     } catch (error) {
// //       console.error("Error fetching announcements:", error);
// //     }
// //   };

// //   const handleAddAnnouncement = async (e) => {
// //     e.preventDefault();
// //     try {
// //       await axios.post("http://localhost:5000/api/announcements", {
// //         title,
// //         message,
// //       });
// //       setTitle("");
// //       setMessage("");
// //       fetchAnnouncements(); // Refresh after adding
// //     } catch (error) {
// //       console.error("Error adding announcement:", error);
// //     }
// //   };

// //   return (
// //     <div className="admin-dashboard">
// //       <h2>📢 Admin Dashboard</h2>

// //       <form onSubmit={handleAddAnnouncement} className="announcement-form">
// //         <input
// //           type="text"
// //           placeholder="Announcement Title"
// //           value={title}
// //           onChange={(e) => setTitle(e.target.value)}
// //           required
// //         />
// //         <textarea
// //           placeholder="Enter your message..."
// //           value={message}
// //           onChange={(e) => setMessage(e.target.value)}
// //           required
// //         ></textarea>
// //         <button type="submit">Add Announcement</button>
// //       </form>

// //       <h3>🔔 Existing Announcements</h3>
// //       <div className="announcement-list">
// //         {announcements.map((a) => (
// //           <div key={a.id} className="announcement-card">
// //             <h4>{a.title}</h4>
// //             <p>{a.message}</p>
// //             {a.created_at && (
// //               <small>📅 {new Date(a.created_at).toLocaleString()}</small>
// //             )}
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default AdminDashboard;








import React, { useState, useEffect } from "react";
import axios from "axios";
import './AdminDashboard.css'; // Make sure this file exists for styling

const AdminDashboard = () => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    fetchAnnouncements(); // Load announcements on mount
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/announcements");
      setAnnouncements(response.data);
    } catch (error) {
      console.error("Error fetching announcements:", error);
    }
  };

  const handleAddAnnouncement = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/announcements", {
        title,
        message,
      });
      setTitle("");
      setMessage("");
      fetchAnnouncements(); // Refresh list
      alert("✅ Announcement added successfully!");
    } catch (error) {
      console.error("Error adding announcement:", error);
      alert("❌ Failed to add announcement.");
    }
  };

  return (
    <div className="admin-dashboard">
      <h2>📢 Admin Dashboard</h2>

      <form onSubmit={handleAddAnnouncement} className="announcement-form">
        <input
          type="text"
          placeholder="Announcement Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Enter your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        ></textarea>
        <button type="submit">Add Announcement</button>
      </form>

      <h3>🔔 Existing Announcements</h3>
      <div className="announcement-list">
        {announcements.map((a) => (
          <div key={a.id} className="announcement-card">
            <h4>{a.title}</h4>
            <p>{a.message}</p>
            {a.created_at && (
              <small>📅 {new Date(a.created_at).toLocaleString()}</small>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
