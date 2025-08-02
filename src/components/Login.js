import React, { useEffect, useState } from 'react';
import axios from '../services/api';
import './Login.css';  // 引入样式文件
import bgImage from '../background/background.jpg';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {

    document.body.style.backgroundImage = `url(${bgImage})`;
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.height = '100vh';
    document.body.style.margin = '0';
    document.body.style.overflow = 'hidden'; 


    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js';
    script.onload = () => {
      const ripplesScript = document.createElement('script');
      ripplesScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/jquery.ripples/0.5.3/jquery.ripples.min.js';
      ripplesScript.onload = () => {

        const $ = window.$;

        // 禁用自动涟漪交互，改为点击触发
        $('body').ripples({
          resolution: 256,
          dropRadius: 20,
          perturbance: 0.02,
          interactive: false
        });

        $('body').on('click', function (e) {
          $('body').ripples('drop', e.pageX, e.pageY, 20, 0.04);
        });
      };
      document.body.appendChild(ripplesScript);
    };
    document.body.appendChild(script);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      alert('登录成功: ' + res.data.token);
    } catch (err) {
      alert('登录失败');
    }
  };

  const createRipple = (event) => {
    const button = event.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];

    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>登录</h2>
        <input
          type="email"
          value={email}
          placeholder="邮箱"
          required
          onChange={(e) => setEmail(e.target.value)}
          className="login-input"/>
        <input
          type="password"
          value={password}
          placeholder="密码"
          required
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
        />
        <button type="submit" className="login-button" onClick={createRipple}>登录</button>
      </form>
    </div>
  );
};

export default Login;