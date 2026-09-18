
import React, { useState } from 'react'

const AuthPage = ({
  mode = 'login',
  setMode,
  authData,
  setAuthData,
  loading,
  onLogin,
  onSignup,
}) => {
  const [isLogin, setIsLogin] = useState(mode !== 'signup')

  const switchMode = (newMode) => {
    const loginMode = newMode === 'login'

    setIsLogin(loginMode)

    if (setMode) {
      setMode(newMode)
    }
  }

  const handleChange = (e) => {
    setAuthData({
      ...authData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (isLogin) {
      onLogin()
    } else {
      onSignup()
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#FFF8F2] flex items-center justify-center p-4 md:p-8">

      {/* Main Auth Container */}
      <div className="relative w-full max-w-6xl min-h-[650px] bg-white rounded-[32px] shadow-2xl shadow-orange-900/10 overflow-hidden border border-orange-100">

        {/* ================= FORM SECTION ================= */}
        <div
          className={`
            absolute top-0 h-full w-full md:w-1/2
            flex items-center justify-center
            px-6 sm:px-10 lg:px-16
            transition-all duration-700 ease-in-out
            z-20
            ${
              isLogin
                ? 'md:left-1/2'
                : 'md:left-0'
            }
          `}
        >

          <div className="w-full max-w-md">

            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">

              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#D9833E] to-[#F3BD8B] flex items-center justify-center text-white font-black text-xl shadow-lg shadow-orange-500/20">
                G
              </div>

              <div>
                <h1 className="text-xl font-black text-gray-900">
                  Goalify<span className="text-[#D9833E]">.</span>
                </h1>

                <p className="text-[9px] uppercase tracking-[0.18em] text-gray-400 font-bold">
                  Personal Goal Tracker
                </p>
              </div>

            </div>

            {/* Heading */}
            <div className="mb-7">

              <p className="text-sm font-bold text-[#D9833E] mb-2">
                {isLogin ? 'Welcome back 👋' : 'Start your journey 🚀'}
              </p>

              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900">
                {isLogin
                  ? 'Login to Goalify'
                  : 'Create your account'}
              </h2>

              <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                {isLogin
                  ? 'Continue working toward your goals and keep your progress on track.'
                  : 'Create your account and start turning your goals into progress.'}
              </p>

            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>

              {/* Full Name */}
              {!isLogin && (
                <div className="mb-4">

                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Full Name
                  </label>

                  <div className="relative">

                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      👤
                    </span>

                    <input
                      type="text"
                      name="name"
                      value={authData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      autoComplete="name"
                      required
                      className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50/80 outline-none text-sm text-gray-800 placeholder:text-gray-400 focus:bg-white focus:border-[#D9833E] focus:ring-4 focus:ring-[#D9833E]/10 transition-all"
                    />

                  </div>

                </div>
              )}

              {/* Email */}
              <div className="mb-4">

                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Email Address
                </label>

                <div className="relative">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    ✉
                  </span>

                  <input
                    type="email"
                    name="email"
                    value={authData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50/80 outline-none text-sm text-gray-800 placeholder:text-gray-400 focus:bg-white focus:border-[#D9833E] focus:ring-4 focus:ring-[#D9833E]/10 transition-all"
                  />

                </div>

              </div>

              {/* Password */}
              <div className="mb-6">

                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Password
                </label>

                <div className="relative">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    🔒
                  </span>

                  <input
                    type="password"
                    name="password"
                    value={authData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    autoComplete={
                      isLogin
                        ? 'current-password'
                        : 'new-password'
                    }
                    required
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50/80 outline-none text-sm text-gray-800 placeholder:text-gray-400 focus:bg-white focus:border-[#D9833E] focus:ring-4 focus:ring-[#D9833E]/10 transition-all"
                  />

                </div>

              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-[#D9833E] hover:bg-[#C97532] text-white font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-all duration-300 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading
                  ? isLogin
                    ? 'Logging In...'
                    : 'Creating Account...'
                  : isLogin
                  ? 'Login to Goalify →'
                  : 'Create Account →'}
              </button>

            </form>

            {/* Switch Mode */}
            <div className="text-center mt-6 text-sm text-gray-500">

              {isLogin ? (
                <>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="font-extrabold text-[#C97532] hover:text-[#D9833E] hover:underline transition cursor-pointer"
                  >
                    Sign Up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-extrabold text-[#C97532] hover:text-[#D9833E] hover:underline transition cursor-pointer"
                  >
                    Login
                  </button>
                </>
              )}

            </div>

          </div>

        </div>


        {/* ================= SLIDING BRAND PANEL ================= */}
        <div
          className={`
            hidden md:flex
            absolute top-0 h-full w-1/2
            items-center justify-center
            overflow-hidden
            transition-all duration-700 ease-in-out
            z-30
            ${
              isLogin
                ? 'left-0'
                : 'left-1/2'
            }
          `}
        >

          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#D9833E] via-[#E39A61] to-[#F3BD8B]" />

          {/* Decorative circles */}
          <div className="absolute -top-28 -left-28 w-72 h-72 rounded-full bg-white/10" />
          <div className="absolute -bottom-32 -right-24 w-80 h-80 rounded-full bg-white/10" />
          <div className="absolute top-1/2 -left-20 w-40 h-40 rounded-full bg-white/5" />

          {/* Content */}
          <div className="relative z-10 px-12 text-center text-white max-w-lg">

            {/* Illustration Card */}
            <div className="mx-auto mb-8 w-28 h-28 rounded-[32px] bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-2xl">

              <div className="text-6xl">
                🎯
              </div>

            </div>

            {/* Heading */}
            <h2 className="text-4xl font-black tracking-tight leading-tight">
              {isLogin
                ? 'New here?'
                : 'Already have an account?'}
            </h2>

            <p className="mt-4 text-white/80 text-sm leading-7 max-w-sm mx-auto">
              {isLogin
                ? 'Create your Goalify account and start organizing your goals, tracking your progress, and building better habits.'
                : 'Welcome back! Login to continue managing your goals and keep moving forward.'}
            </p>

            {/* Switch Button */}
            <button
              type="button"
              onClick={() =>
                switchMode(isLogin ? 'signup' : 'login')
              }
              className="mt-8 px-7 py-3 rounded-full border-2 border-white/80 text-white font-bold text-sm hover:bg-white hover:text-[#D9833E] transition-all duration-300 active:scale-95 cursor-pointer"
            >
              {isLogin
                ? 'Create Account'
                : 'Login'}
            </button>

            {/* Mini Features */}
            <div className="mt-10 flex items-center justify-center gap-6 text-xs text-white/75">

              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white" />
                Track Goals
              </span>

              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white" />
                Stay Focused
              </span>

            </div>

          </div>

        </div>


        {/* ================= MOBILE BRAND HEADER ================= */}
        <div className="md:hidden bg-gradient-to-br from-[#D9833E] to-[#F3BD8B] px-6 py-7 text-white">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/70">
                Goalify
              </p>

              <h2 className="text-2xl font-black mt-1">
                {isLogin
                  ? 'Welcome Back 👋'
                  : 'Start Your Journey 🚀'}
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-3xl">
              🎯
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default AuthPage
