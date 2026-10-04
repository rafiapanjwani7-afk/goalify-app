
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
    <div className="min-h-screen w-full bg-[#FFF8F2] flex items-center justify-center p-4 sm:p-6 lg:p-8">

      {/* ================= MAIN AUTH CONTAINER ================= */}

      <div className="relative w-full max-w-6xl min-h-[580px] bg-white rounded-[34px] overflow-hidden border border-[#F1DED0] shadow-[0_30px_90px_rgba(107,67,42,0.12)]">

        {/* ================= FORM SECTION ================= */}

        <div
          className={`
            absolute top-0 h-full w-full md:w-1/2
            flex items-center justify-center
            px-6 sm:px-10 lg:px-12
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

            {/* ================= LOGO ================= */}

            <div className="flex items-center gap-3 mb-5">

              <div className="relative w-11 h-11 rounded-[16px] bg-gradient-to-br from-[#D9833E] to-[#F3BD8B] flex items-center justify-center text-white shadow-lg shadow-orange-500/20">

                <div className="absolute inset-0 rounded-[16px] bg-white/10" />

                <i className="fa-solid fa-bullseye text-lg relative z-10" />

              </div>

              <div>

                <h1 className="text-xl font-black tracking-tight text-[#2B211C]">
                  Goalify<span className="text-[#D9833E]">.</span>
                </h1>

                <p className="text-[9px] uppercase tracking-[0.2em] text-[#A79A91] font-bold">
                  Personal Goal Tracker
                </p>

              </div>

            </div>


            {/* ================= HEADING ================= */}

            <div className="mb-5">

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFF3E9] border border-[#F6DFCF] mb-2.5">

                <span className="w-1.5 h-1.5 rounded-full bg-[#D9833E]" />

                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D9833E]">
                  {isLogin
                    ? 'Welcome Back'
                    : 'Get Started'}
                </p>

              </div>


              <h2 className="text-3xl sm:text-[36px] font-black tracking-[-0.03em] leading-tight text-[#2B211C]">
                {isLogin
                  ? 'Login to Goalify'
                  : 'Create your account'}
              </h2>


              <p className="mt-1.5 text-sm text-[#85776E] leading-5 max-w-sm">
                {isLogin
                  ? 'Continue working toward your goals and keep your progress on track.'
                  : 'Create your account and start turning your goals into meaningful progress.'}
              </p>

            </div>


            {/* ================= FORM ================= */}

            <form
              onSubmit={handleSubmit}
              className={!isLogin ? 'pt-0.5' : ''}
            >

              {/* ================= FULL NAME ================= */}

              {!isLogin && (
                <div className="mb-4">

                  <label className="block text-[13px] font-extrabold text-[#493C35] mb-1.5">
                    Full Name
                  </label>

                  <div className="relative group">

                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B7AAA1] group-focus-within:text-[#D9833E] transition-colors z-10">

                      <i className="fa-regular fa-user text-sm" />

                    </span>


                    <input
                      type="text"
                      name="name"
                      value={authData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      autoComplete="name"
                      required
                      className="w-full pl-11 pr-4 py-3 rounded-[16px] border border-[#E9E0DA] bg-[#FCFAF8] outline-none text-sm text-[#332822] placeholder:text-[#B8AEA7] focus:bg-white focus:border-[#D9833E] focus:ring-[4px] focus:ring-[#D9833E]/10 transition-all duration-300"
                    />

                  </div>

                </div>
              )}


              {/* ================= EMAIL ================= */}

              <div className="mb-4">

                <label className="block text-[13px] font-extrabold text-[#493C35] mb-1.5">
                  Email Address
                </label>


                <div className="relative group">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B7AAA1] group-focus-within:text-[#D9833E] transition-colors z-10">

                    <i className="fa-regular fa-envelope text-sm" />

                  </span>


                  <input
                    type="email"
                    name="email"
                    value={authData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full pl-11 pr-4 py-3 rounded-[16px] border border-[#E9E0DA] bg-[#FCFAF8] outline-none text-sm text-[#332822] placeholder:text-[#B8AEA7] focus:bg-white focus:border-[#D9833E] focus:ring-[4px] focus:ring-[#D9833E]/10 transition-all duration-300"
                  />

                </div>

              </div>


              {/* ================= PASSWORD ================= */}

              <div className="mb-4">

                <label className="block text-[13px] font-extrabold text-[#493C35] mb-1.5">
                  Password
                </label>


                <div className="relative group">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B7AAA1] group-focus-within:text-[#D9833E] transition-colors z-10">

                    <i className="fa-solid fa-lock text-sm" />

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
                    className="w-full pl-11 pr-4 py-3 rounded-[16px] border border-[#E9E0DA] bg-[#FCFAF8] outline-none text-sm text-[#332822] placeholder:text-[#B8AEA7] focus:bg-white focus:border-[#D9833E] focus:ring-[4px] focus:ring-[#D9833E]/10 transition-all duration-300"
                  />

                </div>

              </div>


              {/* ================= SUBMIT BUTTON ================= */}

              <button
                type="submit"
                disabled={loading}
                className="
                  group relative overflow-hidden
                  w-full py-3.5 rounded-[16px]
                  bg-[#D9833E]
                  hover:bg-[#C97532]
                  text-white
                  font-extrabold text-sm
                  shadow-[0_12px_28px_rgba(217,131,62,0.24)]
                  hover:shadow-[0_16px_34px_rgba(217,131,62,0.30)]
                  transition-all duration-300
                  active:scale-[0.98]
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                  cursor-pointer
                "
              >

                {/* Button Shine */}

                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent" />


                <span className="relative z-10 flex items-center justify-center gap-2">

                  {loading ? (
                    <>
                      <i className="fa-solid fa-spinner animate-spin" />

                      {isLogin
                        ? 'Logging In...'
                        : 'Creating Account...'}
                    </>
                  ) : (
                    <>
                      {isLogin
                        ? 'Login to Goalify'
                        : 'Create Account'}

                      <i className="fa-solid fa-arrow-right text-xs transition-transform duration-300 group-hover:translate-x-1" />

                    </>
                  )}

                </span>

              </button>

            </form>


            {/* ================= BOTTOM SWITCH ================= */}

            {/* 
            Agar neeche Login/Create one text chahiye ho
            to is section ko uncomment kar sakti ho.
            */}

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

          {/* Main Background */}

          <div className="absolute inset-0 bg-gradient-to-br from-[#C96F32] via-[#D9833E] to-[#F3BD8B]" />


          {/* Soft Glow */}

          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-2xl" />

          <div className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-[#FFF8F2]/10 blur-3xl" />


          {/* Decorative Circles */}

          <div className="absolute -top-28 -left-28 w-72 h-72 rounded-full border border-white/10" />

          <div className="absolute -top-20 -left-20 w-56 h-56 rounded-full border border-white/10" />

          <div className="absolute -bottom-32 -right-24 w-80 h-80 rounded-full border border-white/10" />

          <div className="absolute top-1/2 -right-16 w-32 h-32 rounded-full border border-white/10" />


          {/* Decorative Dots */}

          <div className="absolute top-20 right-20 grid grid-cols-4 gap-2 opacity-30">

            {Array.from({ length: 16 }).map((_, index) => (
              <span
                key={index}
                className="w-1.5 h-1.5 rounded-full bg-white"
              />
            ))}

          </div>


          {/* ================= BRAND CONTENT ================= */}

          <div className="relative z-10 px-12 text-center text-white max-w-lg">

            {/* Icon Card */}

            <div className="relative mx-auto mb-6 w-24 h-24 rounded-[28px] bg-white/15 backdrop-blur-xl border border-white/25 flex items-center justify-center shadow-[0_20px_50px_rgba(83,44,20,0.20)]">

              <div className="absolute inset-3 rounded-[21px] border border-white/10" />

              <i className="fa-solid fa-bullseye text-4xl relative z-10" />

            </div>


            {/* Small Label */}

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 mb-4">

              <span className="w-1.5 h-1.5 rounded-full bg-white" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/80">
                Personal Growth
              </span>

            </div>


            {/* Heading */}

            <h2 className="text-4xl lg:text-[42px] font-black tracking-[-0.04em] leading-[1.05]">

              {isLogin
                ? 'New here?'
                : 'Already have an account?'}

            </h2>


            {/* Description */}

            <p className="mt-4 text-white/80 text-sm leading-6 max-w-sm mx-auto">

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
              className="
                mt-6 px-8 py-3
                rounded-full
                border border-white/70
                bg-white/5
                backdrop-blur-sm
                text-white
                font-extrabold text-sm
                hover:bg-white
                hover:text-[#D9833E]
                hover:border-white
                transition-all duration-300
                active:scale-95
                cursor-pointer
              "
            >

              <span className="flex items-center gap-2">

                {isLogin
                  ? 'Create Account'
                  : 'Login'}

                <i className="fa-solid fa-arrow-right text-xs" />

              </span>

            </button>


            {/* Mini Features */}

            <div className="mt-7 flex items-center justify-center gap-7 text-xs text-white/75">

              <span className="flex items-center gap-2">

                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white/10">

                  <i className="fa-solid fa-check text-[9px]" />

                </span>

                Track Goals

              </span>


              <span className="flex items-center gap-2">

                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white/10">

                  <i className="fa-solid fa-check text-[9px]" />

                </span>

                Stay Focused

              </span>

            </div>

          </div>

        </div>


        {/* ================= MOBILE BRAND HEADER ================= */}

        <div className="md:hidden bg-gradient-to-br from-[#C96F32] via-[#D9833E] to-[#F3BD8B] px-6 py-6 text-white">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/70">
                Goalify
              </p>

              <h2 className="text-2xl font-black tracking-tight mt-1">

                {isLogin
                  ? 'Welcome Back'
                  : 'Start Your Journey'}

              </h2>

              <p className="text-xs text-white/70 mt-1">

                {isLogin
                  ? 'Keep moving toward your goals.'
                  : 'Turn goals into progress.'}

              </p>

            </div>


            <div className="relative w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg">

              <i className="fa-solid fa-bullseye text-2xl" />

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default AuthPage
