// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import api from "../api/axiosConfig";

// function AdminUserExpenses() {
//   const { userId } = useParams();
//   const [expenses, setExpenses] = useState([]);

//   useEffect(() => {
//     api.get(`/admin/users/${userId}/expenses`)
//       .then(res => setExpenses(res.data))
//       .catch(err => console.error(err));
//   }, [userId]);

//   return (
//     <div>
//       <h2>💰 Expenses ({expenses.length})</h2>

//       {expenses.length === 0 ? (
//         <p>No expenses found</p>
//       ) : (
//         <table border="1" width="100%">
//           <thead>
//             <tr>
//               <th>#</th>
//               <th>Amount</th>
//               <th>Category</th>
//               <th>Type</th>
//               <th>Date</th>
//             </tr>
//           </thead>

//           <tbody>
//             {expenses.map((e, index) => (
//               <tr key={e.id}>
//                 <td>{index + 1}</td>
//                 <td>₹{e.amount}</td>
//                 <td>{e.category}</td>
//                 <td>{e.type}</td>
//                 <td>{e.date}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

// export default AdminUserExpenses;
