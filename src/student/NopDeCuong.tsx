import React, { useState } from 'react';

const NopDeCuong = () => {
  // Trạng thái đề cương và nhận xét
  const [trangThai, setTrangThai] = useState("Đang chờ duyệt");
  const [nhanXet, setNhanXet] = useState("Chưa có nhận xét nào.");
  const [file, setFile] = useState(null);

  const handleFileChange = (e: any) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (file) {
      alert("Đã nộp/cập nhật đề cương thành công!");
      setTrangThai("Đang chờ duyệt");
      setNhanXet("Đã nhận bản mới, giảng viên đang xem xét.");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Quản lý đề cương</h2>
      
      {/* Hiển thị trạng thái theo UC-05 */}
      <div style={{ 
        margin: '20px 0', 
        padding: '15px', 
        border: '1px solid #3498db', 
        borderRadius: '8px', 
        background: '#eaf2f8' 
      }}>
        <p><strong>Trạng thái hiện tại:</strong> <span style={{ color: '#2980b9', fontWeight: 'bold' }}>{trangThai}</span></p>
        <p><strong>Nhận xét từ giảng viên:</strong> {nhanXet}</p>
      </div>

      {/* UC-04: Nộp/Cập nhật đề cương */}
      <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h4>Tải lên / Cập nhật đề cương</h4>
        <input type="file" onChange={handleFileChange} />
        <button onClick={handleUpload} style={{ marginLeft: '10px', padding: '5px 15px', cursor: 'pointer' }}>Nộp đề cương</button>
      </div>
    </div>
  );
};

export default NopDeCuong;