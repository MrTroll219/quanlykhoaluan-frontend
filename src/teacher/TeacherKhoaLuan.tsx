// src/teacher/TeacherKhoaLuan.tsx
const TeacherKhoaLuan = () => {
  const dsNhom = [
    { id: 1, tenNhom: "Nhóm Web", tenDeTai: "Website sách" },
    { id: 2, tenNhom: "Nhóm Web", tenDeTai: "Website quản lý khóa luận" }
  ];

  return (
    <div>
      <h1>Khóa luận đang hướng dẫn</h1>
      <table border={1} style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr><th>Nhóm</th><th>Đề tài</th></tr></thead>
        <tbody>
          {dsNhom.map(n => <tr key={n.id}><td>{n.tenNhom}</td><td>{n.tenDeTai}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
};
export default TeacherKhoaLuan;