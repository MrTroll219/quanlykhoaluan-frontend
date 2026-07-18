import { Outlet, Link, useLocation } from 'react-router-dom';

const TeacherLayout = () => {
  // Lấy đường dẫn hiện tại để làm nổi bật menu đang chọn
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard GV", path: "/teacher" },
    { name: "Danh sách khóa luận", path: "/teacher/khoa-luan" },
    { name: "Chấm điểm sinh viên", path: "/teacher/cham-diem" },
    { name: "Lịch hướng dẫn", path: "/teacher/lich" },
    { name: "Danh sách sinh viên", path: "/teacher/sinh-vien" },
    { name: "Duyệt đề cương", path: "/teacher/duyet-de-cuong" },
    { name: "Nhật ký hướng dẫn", path: "/teacher/nhat-ky" },
    { name: "Thiết lập lịch", path: "/teacher/thiet-lap-lich" },
    { name: "Quản lý Milestone", path: "/teacher/milestone" },
  ];

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif' }}>
      {/* Sidebar */}
      <nav style={{ width: '250px', background: '#2c3e50', color: '#fff', padding: '20px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '30px', textAlign: 'center' }}>Giảng Viên</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={index} style={{ marginBottom: '10px' }}>
                <Link 
                  to={item.path} 
                  style={{ 
                    color: isActive ? '#fff' : '#bdc3c7', 
                    textDecoration: 'none', 
                    fontSize: '16px',
                    display: 'block',
                    padding: '12px 15px',
                    background: isActive ? '#34495e' : 'transparent',
                    borderRadius: '5px',
                    transition: '0.3s'
                  }}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {/* Main Content */}
      <main style={{ flex: 1, padding: '30px', background: '#ecf0f1', overflowY: 'auto' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default TeacherLayout;