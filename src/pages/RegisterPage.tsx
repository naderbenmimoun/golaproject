import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, UserPlus } from 'lucide-react'
import GolaLogo from '../components/GolaLogo'
import './AuthPages.css'

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password !== form.confirm) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    }, 1600)
  }

  return (
    <div className="auth page-enter">
      <div className="auth__split">
        {/* Left panel */}
        <div className="auth__panel auth__panel--brand">
          <div className="auth__brand-content">
            <GolaLogo size={100} />
            <h1 className="auth__brand-name">GOLA SERVICES</h1>
            <p className="auth__brand-tagline">Join our community</p>
            <div className="auth__brand-features">
              {['Track your orders', 'Save custom builds', 'Exclusive deals', 'Priority support'].map(f => (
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
            <h2 className="auth__form-title">Create account</h2>
            <p className="auth__form-sub">Start your GOLA SERVICES journey today</p>

            {success ? (
              <div className="auth__success animate-fadeIn">
                <span>🎉</span>
                <p>Account created! Welcome to GOLA SERVICES.</p>
              </div>
            ) : (
              <form className="auth__form" onSubmit={handleSubmit}>
                <div className="auth__field">
                  <label className="auth__label" htmlFor="reg-name">Full name</label>
                  <input
                    id="reg-name"
                    type="text"
                    className="auth__input"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={set('name')}
                    required
                  />
                </div>

                <div className="auth__field">
                  <label className="auth__label" htmlFor="reg-email">Email address</label>
                  <input
                    id="reg-email"
                    type="email"
                    className="auth__input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={set('email')}
                    required
                  />
                </div>

                <div className="auth__field">
                  <label className="auth__label" htmlFor="reg-pwd">Password</label>
                  <div className="auth__input-wrap">
                    <input
                      id="reg-pwd"
                      type={showPwd ? 'text' : 'password'}
                      className="auth__input"
                      placeholder="Min 8 characters"
                      value={form.password}
                      onChange={set('password')}
                      minLength={8}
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

                <div className="auth__field">
                  <label className="auth__label" htmlFor="reg-confirm">Confirm password</label>
                  <input
                    id="reg-confirm"
                    type="password"
                    className={`auth__input${form.confirm && form.confirm !== form.password ? ' auth__input--error' : ''}`}
                    placeholder="Repeat your password"
                    value={form.confirm}
                    onChange={set('confirm')}
                    required
                  />
                  {form.confirm && form.confirm !== form.password && (
                    <span className="auth__error-msg">Passwords don't match</span>
                  )}
                </div>

                <div className="auth__terms">
                  <label className="auth__check-label">
                    <input type="checkbox" required /> I agree to the{' '}
                    <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                  </label>
                </div>

                <button
                  type="submit"
                  className={`btn btn-primary auth__submit${loading ? ' auth__submit--loading' : ''}`}
                  disabled={loading || (!!form.confirm && form.password !== form.confirm)}
                >
                  {loading ? (
                    <span className="auth__spinner" />
                  ) : (
                    <><UserPlus size={16} /> Create account</>
                  )}
                </button>
              </form>
            )}

            <p className="auth__switch">
              Already have an account? <Link to="/login">Sign in →</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
