import { useState } from 'react';

const QuanLyTaiKhoan = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Nguyễn Văn A", role: "Sinh viên" },
    { id: 2, name: "Trần Minh T", role: "Giảng viên" },
    { id: 3, name: "Admin", role: "Giáo vụ" }
  ]);

  const [name, setName] = useState("");
  const [role, setRole] = useState("Sinh viên");

  const addUser = () => {
    setUsers([...users, { id: Date.now(), name, role }]);
    setName("");
  };

  const deleteUser = (id: number) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div>
      <h2>Quản lý tài khoản & Phân quyền</h2>
      
      {/* Form thêm tài khoản */}
      <div style={{ marginBottom: '20px', background: '#f9f9f9', padding: '15px' }}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Tên người dùng" />
        <select value={role} onChange={e => setRole(e.target.value)} style={{ margin: '0 10px' }}>
          <option>Sinh viên</option>
          <option>Giảng viên</option>
          <option>Hội đồng</option>
          <option>Giáo vụ</option>
        </select>
        <button onClick={addUser}>Thêm tài khoản</button>
      </div>

      <table border={1} cellPadding={10} style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Quyền</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.role}</td>
              <td>
                <button onClick={() => deleteUser(u.id)} style={{ background: '#ffcccc' }}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default QuanLyTaiKhoan;