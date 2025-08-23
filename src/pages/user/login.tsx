

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/coreService';
import '../../assets/styles/LoginPage.scss';

const LoginPage: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    //const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError('');
        setIsLoading(true);

        try {
        await loginUser({ email: username, password });
        console.log('Login successful');
        navigate('/dashboard');
        } catch (err) {
        setError('Failed to login. Please check your credentials.');
        console.error('Login error:', err);
        } finally {
        setIsLoading(false);
        }
    };

    return (
        <div className="login-page-container">
        <div className="login-box">
            <div className="login-content">
            <div className="login-header">
                <div className="logo-container">
                <svg className="logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z" />
                    <path d="M10 17l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                </svg>
                </div>
                <h1>Pramod Kirana Store</h1>
                <p>Welcome Back! Please log in to continue.</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
                {error && (
                <div className="error-message">
                    <i className="fas fa-exclamation-circle"></i>
                    <span>{error}</span>
                </div>
                )}
                
                <div className="form-group">
                <div className="input-icon">
                    <i className="fas fa-user"></i>
                </div>
                <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username or Email"
                    required
                    disabled={isLoading}
                />
                </div>

                <div className="form-group">
                <div className="input-icon">
                    <i className="fas fa-lock"></i>
                </div>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    disabled={isLoading}
                />
                {/* <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                >
                    <i className={showPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
                </button> */}
                </div>

                <div className="form-options">
                <label className="checkbox-container">
                    <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    disabled={isLoading}
                    />
                    <span className="checkmark"></span>
                    Remember me
                </label>

                <a href="#" className="forgot-password">Forgot Password?</a>
                </div>

                <button 
                type="submit" 
                className={`login-button ${isLoading ? 'loading' : ''}`}
                disabled={isLoading}
                >
                {isLoading ? (
                    <>
                    <div className="spinner"></div>
                    <span>Logging in...</span>
                    </>
                ) : (
                    <>
                    <span>Login</span>
                    <i className="fas fa-arrow-right"></i>
                    </>
                )}
                </button>

                <div className="divider">
                <div className="signup-link">
                Don't have an account? <a href="#">Sign up</a>
                </div>
                </div>
            </form>
            </div>
        </div>

        <div className="login-image">
            <div className="image-content">
            <h2>Pramod Kirana Store</h2>
            <p>Your one-stop shop for all daily needs</p>
            <div className="features">
                <div className="feature">
                <i className="fas fa-shopping-cart"></i>
                <span>Fresh Groceries</span>
                </div>
                {/* <div className="feature">
                <i className="fas fa-truck"></i>
                <span>Quick Delivery</span>
                </div> */}
                <div className="feature">
                <i className="fas fa-award"></i>
                <span>Best Quality</span>
                </div>
            </div>
            </div>
        </div>
        </div>
    );
};

export default LoginPage;