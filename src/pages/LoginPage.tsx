import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, LogIn } from 'lucide-react'
import GolaLogo from '../components/GolaLogo'
import './AuthPages.css'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    }, 1500)
  }

  return (
    <div className="auth page-enter">
      <div className="auth__split">
        {/* Left panel */}
        <div className="auth__panel auth__panel--brand">
          <div className="auth__brand-content">
            <GolaLogo size={100} />
            <h1 className="auth__brand-name">GOLA SERVICES</h1>
            <p className="auth__brand-tagline">Tunisia's Premier PC Retailer</p>
            <div className="auth__brand-features">
              {['Custom PC Builds', 'Expert Hardware Service', 'Fast Nationwide Delivery', '24/7 Support'].map(f => (
                <span key={f} className="auth__brand-feat">✓ {f}</span>
              ))}
            </div>
          </div>
          <div className="auth__panel-deco" aria-hidden="true">
            <div className="auth__deco-circle auth__deco-circle--1" />
            <div className="auth__deco-circle auth__deco-circle--2" />
          </div>
        </div>

        {/* Right: form */}
        <div className="auth__form-side">
          <div className="auth__form-box">
            <h2 className="auth__form-title">Welcome back</h2>
            <p className="auth__form-sub">Sign in to your GOLA account</p>

            {success ? (
              <div className="auth__success animate-fadeIn">
                <span>🎉</span>
                <p>Logged in successfully! Redirecting…</p>
              </div>
            ) : (
              <form className="auth__form" onSubmit={handleSubmit}>
                <div className="auth__field">
                  <label className="auth__label" htmlFor="login-email">Email address</label>
                  <input
                    id="login-email"
                    type="email"
                    className="auth__input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="auth__field">
                  <label className="auth__label" htmlFor="login-pwd">Password</label>
                  <div className="auth__input-wrap">
                    <input
                      id="login-pwd"
                      type={showPwd ? 'text' : 'password'}
                      className="auth__input"
                      placeholder="••••••••"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="auth__pwd-toggle"
                      onClick={() => setShowPwd(v => !v)}
                    >
                      {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="auth__form-row">
                  <label className="auth__check-label">
                    <input type="checkbox" /> Remember me
                  </label>
                  <a href="#" className="auth__forgot">Forgot password?</a>
                </div>

                <button
                  type="submit"
                  className={`btn btn-primary auth__submit${loading ? ' auth__submit--loading' : ''}`}
                  disabled={loading}
                >
                  {loading ? (
                    <span className="auth__spinner" />
                  ) : (
                    <><LogIn size={16} /> Sign in</>
                  )}
                </button>
              </form>
            )}

            <p className="auth__switch">
              Don't have an account? <Link to="/register">Create one →</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
