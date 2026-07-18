import { Outlet, Link } from 'react-router-dom';

const Layout = () => {
  // Giả lập: sau này bạn sẽ thay bằng giá trị lấy từ LocalStorage hoặc Context sau khi Login thành công
  const userRole = "admin"; 

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <nav style={{ width: '250px', background: '#2c3e50', color: '#fff', padding: '20px' }}>
        <h2>Menu</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '15px' }}>
            <Link to="/admin" style={{ color: '#fff', textDecoration: 'none' }}>Dashboard</Link>
          </li>
          
          {/* Các mục chỉ hiển thị cho Admin */}
          {userRole === "admin" && (
            <>
              <li style={{ marginBottom: '15px' }}>
                <Link to="/admin/khoa-luan" style={{ color: '#fff', textDecoration: 'none' }}>Quản lý khóa luận</Link>
              </li>
              <li style={{ marginBottom: '15px' }}>
                <Link to="/admin/tai-khoan" style={{ color: '#fff', textDecoration: 'none' }}>Quản lý tài khoản</Link>
              </li>
              <li style={{ marginBottom: '15px' }}>
                <Link to="/admin/hoc-ky" style={{ color: '#fff', textDecoration: 'none' }}>Quản lý học kỳ</Link>
              </li>
              {/* Mục Phân công giảng viên đã được thêm vào */}
              <li style={{ marginBottom: '15px' }}>
                <Link to="/admin/phan-cong" style={{ color: '#fff', textDecoration: 'none' }}>Phân công GV</Link>
              </li>
            </>
          )}
        </ul>
      </nav>
      <main style={{ flex: 1, padding: '20px', background: '#f4f4f4' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;