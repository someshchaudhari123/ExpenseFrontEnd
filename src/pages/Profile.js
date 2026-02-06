// import { useEffect, useState } from "react";
// import api from "../api/axiosConfig";

// function Profile() {
//   const [user, setUser] = useState(null);
//   const [edit, setEdit] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const fetchProfile = async () => {
//     try {
//       const res = await api.get("/users/me");
//       setUser(res.data);
//     } catch {
//       setError("Failed to load profile");
//     }
//   };

//   const handleChange = (e) => {
//     setUser({ ...user, [e.target.name]: e.target.value });
//   };

//   const saveProfile = async () => {
//     try {
//       await api.put("/users/me", {
//         name: user.name
//       });
//       setSuccess("Profile updated successfully");
//       setEdit(false);
//     } catch {
//       setError("Update failed");
//     }
//   };

//   if (error) return <p style={styles.error}>{error}</p>;
//   if (!user) return <p style={styles.loading}>Loading...</p>;

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>
//         <div style={styles.avatar}>
//           {user.name?.charAt(0).toUpperCase()}
//         </div>

//         {edit ? (
//           <input
//             style={styles.input}
//             name="name"
//             value={user.name}
//             onChange={handleChange}
//           />
//         ) : (
//           <h2>{user.name}</h2>
//         )}

//         <p style={styles.role}>User Account</p>

//         <div style={styles.info}>
//           <div style={styles.row}>
//             <span>Email</span>
//             <span>{user.email}</span>
//           </div>

//           <div style={styles.row}>
//             <span>Role</span>
//             <span>{user.role}</span>
//           </div>

//           <div style={styles.row}>
//             <span>Joined On</span>
//             <span>{user.createdAt?.substring(0, 10)}</span>
//           </div>
//         </div>

//         {edit ? (
//           <button style={styles.saveBtn} onClick={saveProfile}>
//             Save Changes
//           </button>
//         ) : (
//           <button style={styles.editBtn} onClick={() => setEdit(true)}>
//             Edit Profile
//           </button>
//         )}

//         {success && <p style={styles.success}>{success}</p>}
//       </div>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     minHeight: "100vh",
//     background: "#0f172a",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     color: "#e5e7eb",
//   },
//   card: {
//     width: "380px",
//     background: "#1f2937",
//     padding: "30px",
//     borderRadius: "20px",
//     textAlign: "center",
//   },
//   avatar: {
//     width: 80,
//     height: 80,
//     borderRadius: "50%",
//     background: "linear-gradient(135deg,#38bdf8,#2563eb)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     fontSize: 32,
//     margin: "0 auto 10px",
//   },
//   input: {
//     width: "100%",
//     padding: "10px",
//     borderRadius: "10px",
//     marginBottom: "10px",
//   },
//   row: {
//     display: "flex",
//     justifyContent: "space-between",
//     borderBottom: "1px solid #334155",
//     padding: "8px 0",
//   },
//   editBtn: {
//     width: "100%",
//     padding: "12px",
//     borderRadius: "12px",
//     background: "#2563eb",
//     color: "#fff",
//     border: "none",
//     cursor: "pointer",
//   },
//   saveBtn: {
//     width: "100%",
//     padding: "12px",
//     borderRadius: "12px",
//     background: "#22c55e",
//     color: "#020617",
//     border: "none",
//     cursor: "pointer",
//   },
//   success: { color: "#22c55e", marginTop: 10 },
//   error: { color: "#f87171" },
//   loading: { color: "#9ca3af" },
// };

// export default Profile;

// import { useEffect, useState } from "react";
// import api from "../api/axiosConfig";

// function Profile() {
//   const [user, setUser] = useState(null);
//   const [edit, setEdit] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const fetchProfile = async () => {
//     try {
//       setError("");
//       const res = await api.get("/users/me");
//       setUser(res.data);
//     } catch (err) {
//       setError("Failed to load profile");
//     }
//   };

//   const handleChange = (e) => {
//     if (!user) return; // ✅ safety guard
//     setUser((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const saveProfile = async () => {
//     try {
//       setError("");
//       setSuccess("");

//       const res = await api.put("/users/me", {
//         name: user.name,
//       });

//       // ✅ ensure UI matches backend data
//       setUser(res.data ?? user);

//       setSuccess("Profile updated successfully");
//       setEdit(false);
//     } catch (err) {
//       setError("Update failed");
//     }
//   };

//   if (error) return <p style={styles.error}>{error}</p>;
//   if (!user) return <p style={styles.loading}>Loading...</p>;

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>
//         <div style={styles.avatar}>
//           {user.name?.charAt(0)?.toUpperCase()}
//         </div>

//         {edit ? (
//           <input
//             style={styles.input}
//             name="name"
//             value={user.name || ""}
//             onChange={handleChange}
//           />
//         ) : (
//           <h2>{user.name}</h2>
//         )}

//         <p style={styles.role}>User Account</p>

//         <div style={styles.info}>
//           <div style={styles.row}>
//             <span>Email</span>
//             <span>{user.email}</span>
//           </div>

//           <div style={styles.row}>
//             <span>Role</span>
//             <span>{user.role}</span>
//           </div>

//           <div style={styles.row}>
//             <span>Joined On</span>
//             <span>{user.createdAt?.substring(0, 10)}</span>
//           </div>
//         </div>

//         {edit ? (
//           <button style={styles.saveBtn} onClick={saveProfile}>
//             Save Changes
//           </button>
//         ) : (
//           <button style={styles.editBtn} onClick={() => setEdit(true)}>
//             Edit Profile
//           </button>
//         )}

//         {success && <p style={styles.success}>{success}</p>}
//       </div>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     minHeight: "100vh",
//     background: "#0f172a",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     color: "#e5e7eb",
//   },
//   card: {
//     width: "380px",
//     background: "#1f2937",
//     padding: "30px",
//     borderRadius: "20px",
//     textAlign: "center",
//   },
//   avatar: {
//     width: 80,
//     height: 80,
//     borderRadius: "50%",
//     background: "linear-gradient(135deg,#38bdf8,#2563eb)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     fontSize: 32,
//     margin: "0 auto 10px",
//   },
//   input: {
//     width: "100%",
//     padding: "10px",
//     borderRadius: "10px",
//     marginBottom: "10px",
//   },
//   row: {
//     display: "flex",
//     justifyContent: "space-between",
//     borderBottom: "1px solid #334155",
//     padding: "8px 0",
//   },
//   editBtn: {
//     width: "100%",
//     padding: "12px",
//     borderRadius: "12px",
//     background: "#2563eb",
//     color: "#fff",
//     border: "none",
//     cursor: "pointer",
//   },
//   saveBtn: {
//     width: "100%",
//     padding: "12px",
//     borderRadius: "12px",
//     background: "#22c55e",
//     color: "#020617",
//     border: "none",
//     cursor: "pointer",
//   },
//   success: { color: "#22c55e", marginTop: 10 },
//   error: { color: "#f87171" },
//   loading: { color: "#9ca3af" },
// };

// export default Profile;

import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function Profile() {
  const [user, setUser] = useState(null);
  const [edit, setEdit] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setError("");
      const res = await api.get("/users/me");
      setUser(res.data);
    } catch {
      setError("Failed to load profile");
    }
  };

  const handleChange = (e) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const saveProfile = async () => {
    try {
      setError("");
      setSuccess("");

      await api.put("/users/me", {
        name: user.name,
      });

      setSuccess("Profile updated successfully");
      setEdit(false);
    } catch {
      setError("Update failed");
    }
  };

  if (error) return <p style={styles.error}>{error}</p>;
  if (!user) return <p style={styles.loading}>Loading...</p>;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.avatar}>
          {user.name?.charAt(0).toUpperCase()}
        </div>

        {edit ? (
          <input
            style={styles.input}
            name="name"
            value={user.name || ""}
            onChange={handleChange}
          />
        ) : (
          <h2>{user.name}</h2>
        )}

        <p style={styles.role}>User Account</p>

        <div>
          <div style={styles.row}>
            <span>Email</span>
            <span>{user.email}</span>
          </div>

          <div style={styles.row}>
            <span>Role</span>
            <span>{user.role}</span>
          </div>

          <div style={styles.row}>
            <span>Joined On</span>
            <span>{user.createdAt?.substring(0, 10)}</span>
          </div>
        </div>

        {edit ? (
          <button style={styles.saveBtn} onClick={saveProfile}>
            Save Changes
          </button>
        ) : (
          <button style={styles.editBtn} onClick={() => setEdit(true)}>
            Edit Profile
          </button>
        )}

        {success && <p style={styles.success}>{success}</p>}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f172a",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#e5e7eb",
  },
  card: {
    width: "380px",
    background: "#1f2937",
    padding: "30px",
    borderRadius: "20px",
    textAlign: "center",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: "50%",
    background: "linear-gradient(135deg,#38bdf8,#2563eb)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: 32,
    margin: "0 auto 10px",
    color: "#fff",
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "10px",
    background: "#020617",     // ✅ FIX
    color: "#e5e7eb",          // ✅ FIX
    border: "1px solid #334155",
    outline: "none",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    borderBottom: "1px solid #334155",
    padding: "8px 0",
  },
  editBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "12px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    outline: "none",          // ✅ FIX
  },
  saveBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "12px",
    background: "#22c55e",
    color: "#020617",
    border: "none",
    cursor: "pointer",
    outline: "none",          // ✅ FIX
  },
  success: { color: "#22c55e", marginTop: 10 },
  error: { color: "#f87171" },
  loading: { color: "#9ca3af" },
  role: { color: "#9ca3af", marginBottom: 15 },
};

export default Profile;
