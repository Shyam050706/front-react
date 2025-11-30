import { useState, useEffect } from 'react';
import './App.css';
import AdminPortal from './pages/AdminPortal';
import StudentPortal from './pages/StudentPortal';
import Captcha from './components/Captcha';

type UserRole = 'admin' | 'student' | null;

function App() {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const savedRole = localStorage.getItem('userRole');
    const savedName = localStorage.getItem('userName');
    if (savedRole) {
      setUserRole(savedRole as UserRole);
      setUserName(savedName || '');
    }
  }, []);

  const handleLogin = (role: 'admin' | 'student', name: string) => {
    setUserRole(role);
    setUserName(name);
    localStorage.setItem('userRole', role);
    localStorage.setItem('userName', name);
  };

  const handleLogout = () => {
    setUserRole(null);
    setUserName('');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
  };

  if (!userRole) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>Student Feedback & Evaluation System</h1>
          <div className="user-info">
            <span>{userName} ({userRole === 'admin' ? 'Teacher/Institution' : 'Student'})</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>
      <main className="app-main">
        {userRole === 'admin' ? (
          <AdminPortal />
        ) : (
          <StudentPortal />
        )}
      </main>
    </div>
  );
}

interface LoginPageProps {
  onLogin: (role: 'admin' | 'student', name: string) => void;
}

function LoginPage({ onLogin }: LoginPageProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState<'admin' | 'student'>('student');
  const [error, setError] = useState('');
  const [captchaVerified, setCaptchaVerified] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!captchaVerified) {
      setError('Please verify the CAPTCHA first');
      return;
    }
    onLogin(role, name);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Welcome</h1>
        <p>Student Feedback & Evaluation System</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name:</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Role:</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value as 'admin' | 'student')}
            >
              <option value="student">Student</option>
              <option value="admin">Teacher/Institution Admin</option>
            </select>
          </div>

          <Captcha onVerify={setCaptchaVerified} />

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-btn" disabled={!captchaVerified}>Login</button>
        </form>

        <div className="role-info">
          <h3>Demo Credentials:</h3>
          <p><strong>Student:</strong> Any name, select "Student" role</p>
          <p><strong>Admin:</strong> Any name, select "Teacher/Institution Admin" role</p>
        </div>
      </div>
    </div>
  );
}

export default App
