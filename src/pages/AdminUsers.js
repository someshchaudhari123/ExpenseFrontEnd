// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axiosConfig";

// function AdminUsers() {
//   const [users, setUsers] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     api.get("/admin/users")
//       .then(res => setUsers(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   return (
//     <div>
//       <h2>👥 Users ({users.length})</h2>

//       <table border="1" width="100%">
//         <thead>
//           <tr>
//             <th>#</th>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Role</th>
//             <th>Status</th>
//             <th>Expenses</th>
//           </tr>
//         </thead>

//         <tbody>
//           {users.map((u, index) => (
//             <tr key={u.id}>
//               <td>{index + 1}</td>
//               <td>{u.name}</td>
//               <td>{u.email}</td>
//               <td>{u.role}</td>
//               <td>{u.enabled ? "ACTIVE" : "BLOCKED"}</td>
//               <td>
//                 <button
//                   onClick={() =>
//                     navigate(`/admin/users/${u.id}/expenses`)
//                   }
//                 >
//                   View
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default AdminUsers;
