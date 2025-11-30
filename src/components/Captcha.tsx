import { useState, useEffect } from 'react';

interface CaptchaProps {
  onVerify: (isValid: boolean) => void;
}

export default function Captcha({ onVerify }: CaptchaProps) {
  const [captchaCode, setCaptchaCode] = useState('');
  const [userInput, setUserInput] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    setCaptchaCode(code);
    setUserInput('');
    setIsVerified(false);
    setError('');
    onVerify(false);
  };

  const handleVerify = () => {
    if (userInput.toUpperCase() === captchaCode) {
      setIsVerified(true);
      setError('');
      onVerify(true);
    } else {
      setError('Incorrect CAPTCHA. Please try again.');
      generateCaptcha();
    }
  };

  const handleRefresh = () => {
    generateCaptcha();
  };

  return (
    <div className="captcha-container">
      <div className="captcha-box">
        <label htmlFor="captcha-display">Verify you're human</label>
        <div className="captcha-display-section">
          <svg
            className="captcha-canvas"
            width="250"
            height="80"
            viewBox="0 0 250 80"
          >
            {/* Background */}
            <rect width="250" height="80" fill="#f0f0f0" stroke="#ccc" strokeWidth="2" />
            
            {/* Noise lines */}
            {[...Array(3)].map((_, i) => (
              <line
                key={`line-${i}`}
                x1={Math.random() * 250}
                y1={Math.random() * 80}
                x2={Math.random() * 250}
                y2={Math.random() * 80}
                stroke="#999"
                strokeWidth="0.5"
                opacity="0.3"
              />
            ))}

            {/* CAPTCHA text */}
            {captchaCode.split('').map((char, index) => (
              <text
                key={index}
                x={20 + index * 38}
                y={55}
                fontSize="36"
                fontWeight="bold"
                fill="#333"
                fontFamily="monospace"
                transform={`rotate(${Math.random() * 20 - 10} ${35 + index * 38} 40)`}
                letterSpacing="2"
              >
                {char}
              </text>
            ))}

            {/* More noise dots */}
            {[...Array(15)].map((_, i) => (
              <circle
                key={`dot-${i}`}
                cx={Math.random() * 250}
                cy={Math.random() * 80}
                r={Math.random() * 1.5}
                fill="#999"
                opacity="0.4"
              />
            ))}
          </svg>

          <button
            type="button"
            onClick={handleRefresh}
            className="captcha-refresh-btn"
            title="Refresh CAPTCHA"
          >
            🔄
          </button>
        </div>

        <div className="captcha-input-group">
          <input
            id="captcha-input"
            type="text"
            value={userInput}
            onChange={(e) => {
              setUserInput(e.target.value);
              setError('');
            }}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleVerify();
              }
            }}
            placeholder="Enter the code above"
            maxLength={6}
            className={error ? 'error' : ''}
            disabled={isVerified}
          />
          <button
            type="button"
            onClick={handleVerify}
            className={`captcha-verify-btn ${isVerified ? 'verified' : ''}`}
            disabled={isVerified || userInput.length === 0}
          >
            {isVerified ? '✓ Verified' : 'Verify'}
          </button>
        </div>

        {error && <div className="captcha-error">{error}</div>}
        {isVerified && <div className="captcha-success">✓ CAPTCHA verified successfully!</div>}
      </div>
    </div>
  );
}
