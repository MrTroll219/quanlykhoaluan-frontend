import { useState } from 'react';

const KhoaLuan = () => {
  const [listKhoaLuan, setListKhoaLuan] = useState([
    { id: 1, ten: "Hệ thống IoT giám sát tôm", sinhVien: "Nguyễn Văn A", trangThai: "Chờ duyệt" },
    { id: 2, ten: "Web quản lý sách", sinhVien: "Trần Thị B", trangThai: "Đã duyệt" },
  ]);

  // State cho form nhập liệu
  const [tenMoi, setTenMoi] = useState("");
  const [svMoi, setSvMoi] = useState("");

  const handleAdd = () => {
    if (tenMoi === "" || svMoi === "") return alert("Vui lòng nhập đủ thông tin!");
    
    const newTopic = {
      id: listKhoaLuan.length + 1,
      ten: tenMoi,
      sinhVien: svMoi,
      trangThai: "Chờ duyệt"
    };
    
    setListKhoaLuan([...listKhoaLuan, newTopic]);
    setTenMoi(""); // Reset form
    setSvMoi("");
  };

  const handleApprove = (id: number) => {
    setListKhoaLuan(prev => prev.map(item => item.id === id ? { ...item, trangThai: "Đã duyệt" } : item));
  };

  const handleDelete = (id: number) => {
    setListKhoaLuan(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div>
      <h2>Quản lý khóa luận</h2>
      
      {/* Form thêm mới */}
      <div style={{ marginBottom: '20px', padding: '10px', background: '#eee' }}>
        <input placeholder="Tên khóa luận" value={tenMoi} onChange={(e) => setTenMoi(e.target.value)} />
        <input placeholder="Sinh viên" value={svMoi} onChange={(e) => setSvMoi(e.target.value)} style={{ margin: '0 10px' }} />
        <button onClick={handleAdd}>Thêm đề tài</button>
      </div>

      <table border={1} cellPadding={10} style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên khóa luận</th>
            <th>Sinh viên</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {listKhoaLuan.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.ten}</td>
              <td>{item.sinhVien}</td>
              <td>{item.trangThai}</td>
              <td>
                {item.trangThai === "Chờ duyệt" && (
                  <button onClick={() => handleApprove(item.id)}>Duyệt</button>
                )}
                <button onClick={() => handleDelete(item.id)} style={{ marginLeft: '5px' }}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default KhoaLuan;