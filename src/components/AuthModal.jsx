import React from 'react'

const AuthModal = ({
  show,
  mode,
  setMode,
  authData,
  setAuthData,
  loading,
  onClose,
  onLogin,
  onSignup,
}) => {
  if (!show) return null

  const isSignup = mode === 'signup'

  const handleChange = (e) => {
    setAuthData({
      ...authData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (isSignup) {
      onSignup()
    } else {
      onLogin()
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center transition cursor-pointer"
        >
          ✕
        </button>

        {/* Header */}
        <div className="px-7 pt-8 pb-5">

          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#d9833e] to-[#f3bd8b] flex items-center justify-center text-white font-black text-xl shadow-lg shadow-orange-500/20 mb-5">
            G
          </div>

          <h2 className="text-2xl font-black text-gray-900">
            {isSignup ? 'Create your account' : 'Welcome back'}
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            {isSignup
              ? 'Start tracking your goals with Goalify.'
              : 'Login to continue tracking your goals.'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-7 pb-7">

          {/* Name */}
          {isSignup && (
            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={authData.name}
                onChange={handleChange}
                placeholder="Rafia Panjwani"
                autoComplete="name"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:bg-white focus:border-[#d9833e] focus:ring-2 focus:ring-[#d9833e]/20 transition-all"
              />
            </div>
          )}

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={authData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:bg-white focus:border-[#d9833e] focus:ring-2 focus:ring-[#d9833e]/20 transition-all"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={authData.password}
              onChange={handleChange}
              placeholder="••••••••"
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:bg-white focus:border-[#d9833e] focus:ring-2 focus:ring-[#d9833e]/20 transition-all"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#d9833e] hover:bg-[#c97532] text-white font-bold shadow-lg shadow-orange-500/20 transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {loading
              ? isSignup
                ? 'Creating Account...'
                : 'Logging In...'
              : isSignup
              ? 'Create Account'
              : 'Login'}
          </button>

          {/* Switch */}
          <div className="text-center mt-6 text-sm text-gray-500">
            {isSignup ? (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="font-bold text-[#c97532] hover:underline cursor-pointer"
                >
                  Login
                </button>
              </>
            ) : (
              <>
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="font-bold text-[#c97532] hover:underline cursor-pointer"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

        </form>
      </div>
    </div>
  )
}

export default AuthModal