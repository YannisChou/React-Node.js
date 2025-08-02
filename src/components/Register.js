import React, { useState } from 'react';
import axios from '../services/api';
import './Register.css';  // 引入样式文件

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/auth/register', { email, password });
      alert('注册成功');
    } catch (err) {
      alert('注册失败');
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>注册</h2>
        <input
          type="email"
          value={email}
          placeholder="邮箱"
          required
          onChange={(e) => setEmail(e.target.value)}
          className="register-input"
        />
        <input
          type="password"
          value={password}
          placeholder="密码"
          required
          onChange={(e) => setPassword(e.target.value)}
          className="register-input"
        />
        <button type="submit" className="register-button">注册</button>
      </form>
    </div>
  );
};

export default Register;
