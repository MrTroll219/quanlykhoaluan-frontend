import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css'; // Import file CSS bạn vừa tạo

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate(); 

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setTimeout(() => {
      if (username === 'admin' && password === '123') {
        navigate('/admin'); 
      } else {
        alert('Tài khoản hoặc mật khẩu không đúng!');
      }
    }, 1000);
  };

 return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Đăng nhập</h2>
        <input 
          type="text" 
          placeholder="Tên đăng nhập" 
          value={username} // Thêm dòng này
          onChange={(e) => setUsername(e.target.value)} // Thêm dòng này
        />
        <input 
          type="password" 
          placeholder="Mật khẩu" 
          value={password} // Thêm dòng này
          onChange={(e) => setPassword(e.target.value)} // Thêm dòng này
        />
        <button type="submit">Đăng nhập</button>
      </form>
    </div>
  );
};

export default Login;