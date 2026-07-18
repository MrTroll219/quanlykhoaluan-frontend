const PhanCongGiangVien = () => {
  return (
    <div style={{ padding: '20px', background: 'white', borderRadius: '8px' }}>
      <h1>Phân công giảng viên</h1>
      <p>Đây là trang quản lý phân công giảng viên hướng dẫn cho sinh viên.</p>
      {/* Bạn có thể thêm bảng hoặc form tại đây */}
      <table border={1} style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>STT</th>
            <th>Tên sinh viên</th>
            <th>Giảng viên</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Nguyễn Văn A</td>
            <td>Nguyễn Văn B</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default PhanCongGiangVien;