import React from 'react'

const Navbar = ({
  goalCount = 0,
  user = null,
  onLogin,
  onSignup,
  onLogout,
}) => {
  const userName =
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'User'

  return (
    <nav className="w-full bg-white/40 backdrop-blur-xl border-b border-white/70 sticky top-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#d9833e] to-[#f3bd8b] flex items-center justify-center text-white font-black text-xl shadow-lg shadow-orange-500/20">
            G
          </div>

          <div>
            <span className="text-2xl font-black tracking-tight text-gray-900">
              Goalify<span className="text-[#d9833e]">.</span>
            </span>

            <span className="block text-[10px] font-semibold text-gray-500 tracking-wider uppercase -mt-1">
              Personal Goal Tracker
            </span>
          </div>
        </div>

        {/* Right Side */}
        {user ? (
          <div className="flex items-center gap-3">

            {/* Total Goals */}
            <div className="hidden sm:flex items-center gap-2 bg-white/75 px-4 py-2 rounded-full border border-white/90 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>

              <span className="text-xs font-semibold text-gray-500">
                Total Goals:
              </span>

              <span className="text-sm font-extrabold text-[#c97532]">
                {goalCount}
              </span>
            </div>

            {/* User Name */}
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 rounded-full border border-white/90 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#d9833e] to-[#f3bd8b] flex items-center justify-center text-white text-xs font-black">
                {userName.charAt(0).toUpperCase()}
              </div>

              <span className="text-sm font-bold text-gray-700 max-w-[140px] truncate">
                {userName}
              </span>
            </div>

            {/* Logout */}
           <button
  onClick={onLogout}
  title="Logout"
  aria-label="Logout"
  className="w-10 h-10 rounded-full bg-red-50 hover:bg-red-500 text-red-500 hover:text-white border border-red-100 hover:border-red-500 flex items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer"
>
  <i className="fa-solid fa-right-from-bracket text-sm"></i>
</button>

          </div>
        ) : (
          /* Logged Out */
          <div className="flex items-center gap-2">

            <button
              onClick={onLogin}
              className="px-4 py-2 text-sm font-bold text-gray-700 hover:text-[#c97532] transition-colors cursor-pointer"
            >
              Login
            </button>

            <button
              onClick={onSignup}
              className="px-5 py-2.5 rounded-full bg-[#d9833e] hover:bg-[#c97532] text-white text-sm font-bold shadow-md shadow-orange-500/20 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Get Started
            </button>

          </div>
        )}

      </div>
    </nav>
  )
}

export default Navbar