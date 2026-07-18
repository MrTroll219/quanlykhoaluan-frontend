import React, { useState } from 'react';

const BaoVeKhoaLuan = () => {
  // Dữ liệu giả lập
  const [thongTinHoiDong] = useState({
    thoiGian: "2026-09-15 08:00",
    diaDiem: "Phòng A201 - Can Tho University",
    thanhVien: ["TS. Nguyễn Văn A (Chủ tịch)", "TS. Trần Thị B (Thư ký)", "TS. Lê Văn C (Phản biện)"]
  });

  const [ketQua] = useState({
    diemTrungBinh: 8.5,
    nhanXet: "Khóa luận có tính thực tiễn cao, cần chỉnh sửa lại format tài liệu."
  });

  return (
    <div style={{ padding: '20px' }}>
      <h2>Bảo vệ khóa luận</h2>

      {/* UC-10: Xem lịch bảo vệ */}
      <div style={{ margin: '20px 0', padding: '15px', border: '1px solid #27ae60', borderRadius: '8px', background: '#e8f8f0' }}>
        <h4>📅 Lịch bảo vệ</h4>
        <p><strong>Thời gian:</strong> {thongTinHoiDong.thoiGian}</p>
        <p><strong>Địa điểm:</strong> {thongTinHoiDong.diaDiem}</p>
        <p><strong>Hội đồng:</strong> {thongTinHoiDong.thanhVien.join(', ')}</p>
      </div>

      {/* UC-11: Xem kết quả đánh giá */}
      <div style={{ margin: '20px 0', padding: '15px', border: '1px solid #f39c12', borderRadius: '8px', background: '#fef9e7' }}>
        <h4>📊 Kết quả đánh giá</h4>
        <p><strong>Điểm trung bình:</strong> {ketQua.diemTrungBinh}</p>
        <p><strong>Nhận xét:</strong> {ketQua.nhanXet}</p>
      </div>

      {/* UC-12: Nộp bản chỉnh sửa cuối cùng */}
      <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h4>📤 Nộp bản chỉnh sửa cuối cùng</h4>
        <input type="file" />
        <button onClick={() => alert("Đã nộp bản cuối cùng!")} style={{ marginLeft: '10px' }}>Nộp Final</button>
      </div>
    </div>
  );
};
export default BaoVeKhoaLuan;