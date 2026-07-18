// src/teacher/DanhSachSinhVien.tsx
interface SinhVien {
  mssv: string;
  hoTen: string;
  tenDeTai: string;
  trangThai: string;
}

const TeacherSV = () => {
  // Dữ liệu mẫu (sau này bạn có thể lấy từ API)
  const danhSach: SinhVien[] = [
    { mssv: "B2303905", hoTen: "Nguyễn Văn A", tenDeTai: "Website sách", trangThai: "Đang thực hiện" },
    { mssv: "B2300000", hoTen: "Sinh viên B", tenDeTai: "Ứng dụng quản lý khóa luận", trangThai: "Đã xong" }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Danh sách sinh viên hướng dẫn</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr style={{ background: '#34495e', color: '#fff' }}>
            <th style={{ padding: '10px' }}>MSSV</th>
            <th style={{ padding: '10px' }}>Họ và tên</th>
            <th style={{ padding: '10px' }}>Tên đề tài</th>
            <th style={{ padding: '10px' }}>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {danhSach.map((sv, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px', textAlign: 'center' }}>{sv.mssv}</td>
              <td style={{ padding: '10px' }}>{sv.hoTen}</td>
              <td style={{ padding: '10px' }}>{sv.tenDeTai}</td>
              <td style={{ padding: '10px', textAlign: 'center' }}>{sv.trangThai}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TeacherSV;