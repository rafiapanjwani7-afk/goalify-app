
import React, { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import Navbar from '../components/Navbar'
import AuthPage from '../components/AuthPage'
import { supabase } from '../supabase.js'

const Goalify = () => {
  const swalTheme = {
  background: '#FFF8F2',
  color: '#2B211C',
  confirmButtonColor: '#D9833E',
  cancelButtonColor: '#E7DDD6',
  buttonsStyling: true,
  customClass: {
    popup: 'goalify-swal-popup',
    title: 'goalify-swal-title',
    htmlContainer: 'goalify-swal-text',
    confirmButton: 'goalify-swal-confirm',
    cancelButton: 'goalify-swal-cancel',
  },
}
  // =========================
  // Goal States
  // =========================
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [category, setCategory] = useState('Personal')
  const [goals, setGoals] = useState([])
  const [editId, setEditId] = useState(null)

  // =========================
  // Auth States
  // =========================
  const [user, setUser] = useState(null)
  const [authMode, setAuthMode] = useState('login')

  const [authData, setAuthData] = useState({
    name: '',
    email: '',
    password: '',
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // =========================
  // Current User
  // =========================
  const getCurrentUser = async () => {
    const { data, error } = await supabase.auth.getUser()

    if (error) {
      console.error(error)
      setUser(null)
    } else {
      setUser(data.user)
    }

    setLoading(false)
  }

  // =========================
  // Auth Listener
  // =========================
  useEffect(() => {
    getCurrentUser()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  // =========================
  // Fetch Goals
  // =========================
  const fetchGoals = async (userId) => {
    if (!userId) return

    const { data, error } = await supabase
      .from('goals')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error(error)

      Swal.fire({
        icon: 'error',
        title: 'Unable to Load Goals',
        text: error.message,
        confirmButtonColor: '#d9833e',
        customClass: swalTheme.customClass,
      })

      return
    }

    setGoals(data || [])
  }

  useEffect(() => {
    if (user?.id) {
      fetchGoals(user.id)
    } else {
      setGoals([])
    }
  }, [user])

  // =========================
  // Reset Form
  // =========================
  const resetForm = () => {
    setTitle('')
    setDesc('')
    setCategory('Personal')
    setEditId(null)
  }

  // =========================
  // Reset Auth Form
  // =========================
  const resetAuthData = () => {
    setAuthData({
      name: '',
      email: '',
      password: '',
    })
  }

  // const handleSignup = async (e) => {
  //   e.preventDefault()

  //   if (
  //     !authData.name.trim() ||
  //     !authData.email.trim() ||
  //     !authData.password
  //   ) {
  //     Swal.fire({
  //       icon: 'warning',
  //       title: 'Missing Information',
  //       text: 'Please fill all fields.',
  //       confirmButtonColor: '#d9833e',
  //     })

  //     return
  //   }

  //   try {
  //     setSaving(true)

  //     const { data, error } = await supabase.auth.signUp({
  //       email: authData.email.trim(),
  //       password: authData.password,
  //       options: {
  //         data: {
  //           full_name: authData.name.trim(),
  //         },
  //       },
  //     })

  //     if (error) throw error

  //     if (data.session) {
  //       setUser(data.user)
  //     }

  //     Swal.fire({
  //       icon: 'success',
  //       title: 'Account Created!',
  //       text: data.session
  //         ? 'Welcome to Goalify.'
  //         : 'Please check your email to verify your account.',
  //       confirmButtonColor: '#d9833e',
  //     })

  //     resetAuthData()

  //     if (!data.session) {
  //       setAuthMode('login')
  //     }
  //   } catch (error) {
  //     Swal.fire({
  //       icon: 'error',
  //       title: 'Signup Failed',
  //       text: error.message,
  //       confirmButtonColor: '#d9833e',
  //     })
  //   } finally {
  //     setSaving(false)
  //   }
  // }
  // const handleLogin = async (e) => {
  //   e.preventDefault()

  //   if (!authData.email.trim() || !authData.password) {
  //     Swal.fire({
  //       icon: 'warning',
  //       title: 'Missing Information',
  //       text: 'Please enter email and password.',
  //       confirmButtonColor: '#d9833e',
  //     })

  //     return
  //   }

  //   try {
  //     setSaving(true)

  //     const { data, error } = await supabase.auth.signInWithPassword({
  //       email: authData.email.trim(),
  //       password: authData.password,
  //     })

  //     if (error) throw error

  //     setUser(data.user)

  //     Swal.fire({
  //       icon: 'success',
  //       title: 'Welcome Back!',
  //       text: 'You are successfully logged in.',
  //       timer: 1500,
  //       showConfirmButton: false,
  //     })

  //     resetAuthData()
  //   } catch (error) {
  //     Swal.fire({
  //       icon: 'error',
  //       title: 'Login Failed',
  //       text: error.message,
  //       confirmButtonColor: '#d9833e',
  //     })
  //   } finally {
  //     setSaving(false)
  //   }
  // }

  // =========================
  // Logout
  // =========================
  
  // =========================
// Signup
// =========================
const handleSignup = async () => {
  if (
    !authData.name.trim() ||
    !authData.email.trim() ||
    !authData.password
  ) {
    Swal.fire({
      icon: 'warning',
      title: 'Missing Information',
      text: 'Please fill all fields.',
      confirmButtonColor: '#d9833e',
      customClass: swalTheme.customClass,
    })

    return
  }

  try {
    setSaving(true)

    const { data, error } = await supabase.auth.signUp({
      email: authData.email.trim(),
      password: authData.password,
      options: {
        data: {
          full_name: authData.name.trim(),
        },
      },
    })

    if (error) throw error

    if (data.session) {
      setUser(data.user)
    }

    Swal.fire({
      icon: 'success',
      title: 'Account Created!',
      text: data.session
        ? 'Welcome to Goalify.'
        : 'Please check your email to verify your account.',
      confirmButtonColor: '#d9833e',
      customClass: swalTheme.customClass,
    })

    resetAuthData()

    if (!data.session) {
      setAuthMode('login')
    }
  } catch (error) {
    console.error('Signup Error:', error)

    Swal.fire({
      icon: 'error',
      title: 'Signup Failed',
      text: error.message,
      confirmButtonColor: '#d9833e',
      customClass: swalTheme.customClass,
    })
  } finally {
    setSaving(false)
  }
}

// =========================
// Login
// =========================
const handleLogin = async () => {
  if (!authData.email.trim() || !authData.password) {
    Swal.fire({
      icon: 'warning',
      title: 'Missing Information',
      text: 'Please enter email and password.',
      confirmButtonColor: '#d9833e',
      customClass: swalTheme.customClass,
    })

    return
  }

  try {
    setSaving(true)

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email: authData.email.trim(),
        password: authData.password,
      })

    if (error) throw error

    setUser(data.user)

    Swal.fire({
      icon: 'success',
      title: 'Welcome Back!',
      text: 'You are successfully logged in.',
      timer: 1500,
      showConfirmButton: false,
      customClass: swalTheme.customClass,
    })

    resetAuthData()
  } catch (error) {
    console.error('Login Error:', error)

    Swal.fire({
      icon: 'error',
      title: 'Login Failed',
      text: error.message,
      confirmButtonColor: '#d9833e',
      customClass: swalTheme.customClass,
    })
  } finally {
    setSaving(false)
  }
}
  const handleLogout = async () => {
    const result = await Swal.fire({
      icon: 'question',
      title: 'Logout?',
      text: 'Are you sure you want to logout?',
      showCancelButton: true,
      confirmButtonText: 'Logout',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#d9833e',
      customClass: swalTheme.customClass,
    })

    if (!result.isConfirmed) return

    const { error } = await supabase.auth.signOut()

    if (error) {
      Swal.fire({
        icon: 'error',
        title: 'Logout Failed',
        text: error.message,
        confirmButtonColor: '#d9833e',
        customClass: swalTheme.customClass,
      })

      return
    }

    setUser(null)
    setGoals([])
    resetForm()
  }

  // =========================
  // Create Goal
  // =========================
  const handleCreate = async (e) => {
    e.preventDefault()

    if (!title.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Goal Title Required',
        text: 'Please enter a goal title.',
        confirmButtonColor: '#d9833e',
        customClass: swalTheme.customClass,
      })

      return
    }

    if (!user) return

    try {
      setSaving(true)

      const { data, error } = await supabase
        .from('goals')
        .insert([
          {
            user_id: user.id,
            title: title.trim(),
            description: desc.trim(),
            category,
            completed: false,
          },
        ])
        .select()
        .single()

      if (error) throw error

      setGoals((prev) => [data, ...prev])

      resetForm()

      Swal.fire({
        icon: 'success',
        title: 'Goal Added!',
        text: 'Your new goal has been created.',
        timer: 1500,
        showConfirmButton: false,
        customClass: swalTheme.customClass,
      })
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Unable to Add Goal',
        text: error.message,
        confirmButtonColor: '#d9833e',
        customClass: swalTheme.customClass,
      })
    } finally {
      setSaving(false)
    }
  }

  // =========================
  // Edit Goal
  // =========================
  const handleEdit = (goal) => {
    setEditId(goal.id)
    setTitle(goal.title)
    setDesc(goal.description || '')
    setCategory(goal.category || 'Personal')

    setTimeout(() => {
      document.getElementById('goal-form')?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }, 50)
  }

  // =========================
  // Update Goal
  // =========================
  const handleUpdate = async (e) => {
    e.preventDefault()

    if (!title.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Goal Title Required',
        text: 'Please enter a goal title.',
        confirmButtonColor: '#d9833e',
        customClass: swalTheme.customClass,
      })

      return
    }

    try {
      setSaving(true)

      const { data, error } = await supabase
        .from('goals')
        .update({
          title: title.trim(),
          description: desc.trim(),
          category,
        })
        .eq('id', editId)
        .eq('user_id', user.id)
        .select()
        .single()

      if (error) throw error

      setGoals((prev) =>
        prev.map((goal) => (goal.id === editId ? data : goal))
      )

      resetForm()

      Swal.fire({
        icon: 'success',
        title: 'Goal Updated!',
        timer: 1500,
        showConfirmButton: false,
        customClass: swalTheme.customClass,
      })
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Update Failed',
        text: error.message,
        confirmButtonColor: '#d9833e',
        customClass: swalTheme.customClass,
      })
    } finally {
      setSaving(false)
    }
  }

  // =========================
  // Delete Goal
  // =========================
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      icon: 'warning',
      title: 'Delete Goal?',
      text: 'This goal will be permanently removed.',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#d9833e',
      customClass: swalTheme.customClass,
    })

    if (!result.isConfirmed) return

    try {
      const { error } = await supabase
        .from('goals')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id)

      if (error) throw error

      setGoals((prev) => prev.filter((goal) => goal.id !== id))

      Swal.fire({
        icon: 'success',
        title: 'Deleted!',
        text: 'Goal has been removed.',
        timer: 1200,
        showConfirmButton: false,
        customClass: swalTheme.customClass,
      })
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Delete Failed',
        text: error.message,
        confirmButtonColor: '#d9833e',
        customClass: swalTheme.customClass,
      })
    }
  }

  // =========================
  // Toggle Complete
  // =========================
  const handleToggle = async (goal) => {
    try {
      const { data, error } = await supabase
        .from('goals')
        .update({
          completed: !goal.completed,
        })
        .eq('id', goal.id)
        .eq('user_id', user.id)
        .select()
        .single()

      if (error) throw error

      setGoals((prev) =>
        prev.map((item) => (item.id === goal.id ? data : item))
      )
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Something Went Wrong',
        text: error.message,
        confirmButtonColor: '#d9833e',
        customClass: swalTheme.customClass,
      })
    }
  }

  // =========================
  // Add Goal Button
  // =========================
  const handleAddGoalClick = () => {
    resetForm()

    setTimeout(() => {
      document.getElementById('goal-form')?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }, 50)
  }

  // =========================
  // Stats
  // =========================
  const completedGoals = goals.filter(
    (goal) => goal.completed
  ).length

  const pendingGoals = goals.length - completedGoals

  const progress =
    goals.length > 0
      ? Math.round((completedGoals / goals.length) * 100)
      : 0

  const userName =
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'User'

  // =========================
  // Loading
  // =========================
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#f3bd8b] border-t-[#d9833e] rounded-full animate-spin mx-auto" />

          <p className="mt-4 text-gray-600 font-semibold">
            Loading Goalify...
          </p>
        </div>
      </div>
    )
  }

  // =========================
  // Auth
  // =========================
  if (!user) {
    return (
      <AuthPage
        mode={authMode}
        setMode={setAuthMode}
        authData={authData}
        setAuthData={setAuthData}
        loading={saving}
        onLogin={handleLogin}
        onSignup={handleSignup}
      />
    )
  }

  // =========================
  // Dashboard
  // =========================
  return (
    <div className="min-h-screen text-gray-900">

      <Navbar
        user={user}
        goalCount={goals.length}
        onLogout={handleLogout}
      />

      <main className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">

          {/* =================================
              WELCOME HEADER
          ================================= */}
          <section className="mb-8">
            <div className="bg-white/60 backdrop-blur-xl border border-white rounded-3xl shadow-xl shadow-orange-900/5 p-5 sm:p-7">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                {/* LEFT — WELCOME */}
                <div>
                  <p className="text-sm font-bold text-[#d9833e] uppercase tracking-wider mb-2">
                    Personal Goal Tracker
                  </p>

                  <h1 className="text-3xl sm:text-4xl font-black text-gray-900">
                    Welcome back, {userName}! 👋
                  </h1>

                  <p className="text-gray-500 mt-2 text-sm sm:text-base">
                    Turn your goals into progress, one step at a time.
                  </p>
                </div>

                {/* RIGHT — BUTTON + STATS */}
                <div className="w-full lg:w-[500px]">

                  {/* ADD GOAL */}
                  <div className="flex justify-start lg:justify-end mb-4">
                    <button
                      onClick={handleAddGoalClick}
                      className="px-5 py-3 rounded-2xl bg-[#d9833e] hover:bg-[#c97532] text-white text-sm font-bold shadow-lg shadow-orange-500/20 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                    >
                      + Add Goal
                    </button>
                  </div>

                  {/* STATS */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">

                    {/* Total */}
                    <div className="bg-white/80 border border-white rounded-2xl p-3 sm:p-4 text-center shadow-sm">
                      <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400">
                        Total
                      </p>

                      <p className="text-xl sm:text-2xl font-black text-gray-900 mt-1">
                        {goals.length}
                      </p>
                    </div>

                    {/* Pending */}
                    <div className="bg-orange-50/80 border border-orange-100 rounded-2xl p-3 sm:p-4 text-center shadow-sm">
                      <p className="text-[10px] uppercase tracking-wider font-bold text-orange-500">
                        Pending
                      </p>

                      <p className="text-xl sm:text-2xl font-black text-[#d9833e] mt-1">
                        {pendingGoals}
                      </p>
                    </div>

                    {/* Done */}
                    <div className="bg-emerald-50/80 border border-emerald-100 rounded-2xl p-3 sm:p-4 text-center shadow-sm">
                      <p className="text-[10px] uppercase tracking-wider font-bold text-emerald-500">
                        Done
                      </p>

                      <p className="text-xl sm:text-2xl font-black text-emerald-500 mt-1">
                        {completedGoals}
                      </p>
                    </div>

                  </div>

                  {/* PROGRESS */}
                  <div className="mt-4">

                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-gray-500">
                        Overall Progress
                      </span>

                      <span className="text-xs font-black text-[#d9833e]">
                        {progress}%
                      </span>
                    </div>

                    <div className="w-full h-2 bg-gray-200/70 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#d9833e] to-[#f3bd8b] rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                  </div>

                </div>
              </div>

            </div>
          </section>

          {/* =================================
              40% FORM + 60% GOALS
          ================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

            {/* =========================
                LEFT — 40%
            ========================= */}
            <div
              id="goal-form"
              className="lg:col-span-2"
            >

              <div className="bg-white/60 backdrop-blur-xl border border-white rounded-3xl shadow-xl shadow-orange-900/5 p-6 sticky top-24">

                {/* Form Heading */}
                <div className="flex items-center gap-3 mb-6">

                  <div className="w-11 h-11 rounded-2xl bg-[#fff0e4] text-[#d9833e] flex items-center justify-center text-xl font-black">
                    {editId ? '✎' : '+'}
                  </div>

                  <div>
                    <h2 className="text-xl font-black text-gray-900">
                      {editId ? 'Edit Goal' : 'Create New Goal '}
                       <i className="fa-solid fa-wand-magic-sparkles text-amber-500 text-lg"></i>
                    </h2>

                    <p className="text-xs text-gray-500 mt-0.5">
                      {editId
                        ? 'Update your goal details'
                        : 'What do you want to achieve?'}
                    </p>
                  </div>

                </div>

                <form
                  onSubmit={editId ? handleUpdate : handleCreate}
                  className="space-y-4"
                >

                  {/* Goal Title */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Goal Title
                    </label>

                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Learn React"
                      className="w-full px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 outline-none focus:border-[#d9833e] focus:ring-4 focus:ring-orange-100 transition-all text-sm"
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Category
                    </label>

                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 outline-none focus:border-[#d9833e] focus:ring-4 focus:ring-orange-100 transition-all text-sm cursor-pointer"
                    >
                      <option value="Personal">Personal</option>
                      <option value="Career">Career</option>
                      <option value="Learning">Learning</option>
                      <option value="Health">Health</option>
                      <option value="Fitness">Fitness</option>
                      <option value="Finance">Finance</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Description
                    </label>

                    <textarea
                      rows="5"
                      value={desc}
                      onChange={(e) => setDesc(e.target.value)}
                      placeholder="Describe your goal..."
                      className="w-full px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 outline-none resize-none focus:border-[#d9833e] focus:ring-4 focus:ring-orange-100 transition-all text-sm"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-2">

                    <button
                      type="submit"
                      disabled={saving}
                      className="flex-1 py-3.5 rounded-2xl bg-[#d9833e] hover:bg-[#c97532] disabled:opacity-60 text-white font-bold shadow-lg shadow-orange-500/20 transition-all duration-200 active:scale-[0.98] cursor-pointer"
                    >
                      {saving
                        ? 'Saving...'
                        : editId
                        ? 'Update Goal'
                        : '+ Add Goal'}
                    </button>

                    {editId && (
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-5 py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition-all cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}

                  </div>

                </form>

              </div>
            </div>

            {/* =========================
                RIGHT — 60%
            ========================= */}
            <div className="lg:col-span-3">

              {/* Goals Header */}
              <div className="flex items-end justify-between mb-5">

                <div>
                  <h2 className="text-2xl font-black text-gray-900">
                    Your Goals
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Keep track of everything you want to accomplish.
                  </p>
                </div>

                <span className="px-3 py-1.5 rounded-full bg-white/80 border border-white text-xs font-bold text-gray-600">
                  {goals.length} {goals.length === 1 ? 'Goal' : 'Goals'}
                </span>

              </div>

              {/* Empty State */}
              {goals.length === 0 ? (

                <div className="min-h-[400px] bg-white/75 backdrop-blur-xl border border-white rounded-3xl flex flex-col items-center justify-center text-center p-8 shadow-lg shadow-orange-900/5">

                  <div className="w-16 h-16 rounded-3xl bg-[#fff0e4] flex items-center justify-center text-3xl mb-4">
                    🎯
                  </div>

                  <h3 className="text-xl font-black text-gray-900">
                    No Goals Yet
                  </h3>

                  <p className="text-gray-500 text-sm max-w-sm mt-2">
                    Create your first goal using the form and start
                    making progress.
                  </p>

                  <button
                    onClick={handleAddGoalClick}
                    className="mt-5 px-5 py-3 rounded-2xl bg-[#d9833e] hover:bg-[#c97532] text-white text-sm font-bold transition-all cursor-pointer"
                  >
                    Create Your First Goal
                  </button>

                </div>

              ) : (

                /* =========================
                   GOAL CARDS
                ========================= */
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  {goals.map((goal) => {

                    const categoryIcon =
                      goal.category === 'Career'
                        ? '💼'
                        : goal.category === 'Learning'
                        ? '📚'
                        : goal.category === 'Health'
                        ? '❤️'
                        : goal.category === 'Fitness'
                        ? '💪'
                        : goal.category === 'Finance'
                        ? '💰'
                        : goal.category === 'Personal'
                        ? '🌱'
                        : '🎯'

                    return (
                      <div
                        key={goal.id}
                        className={`group relative overflow-hidden rounded-[26px] border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                          goal.completed
                            ? 'bg-emerald-50/70 border-emerald-200 shadow-emerald-900/5'
                            : 'bg-white/90 border-white shadow-orange-900/5'
                        }`}
                      >

                        {/* TOP ACCENT */}
                        <div
                          className={`absolute top-0 left-0 right-0 h-1 ${
                            goal.completed
                              ? 'bg-emerald-400'
                              : 'bg-gradient-to-r from-[#d9833e] to-[#f3bd8b]'
                          }`}
                        />

                        {/* =========================
                            CARD TOP
                        ========================= */}
                        <div className="flex items-start justify-between gap-4 mt-1">

                          {/* CATEGORY + TITLE */}
                          <div className="min-w-0">

                            {/* Category */}
                            <div
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wide ${
                                goal.completed
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-[#fff0e4] text-[#c97532]'
                              }`}
                            >
                              <span className="text-xs">
                                {categoryIcon}
                              </span>

                              {goal.category}
                            </div>

                            {/* Title */}
                            <h3
                              className={`mt-3 text-[17px] font-black leading-6 break-words ${
                                goal.completed
                                  ? 'text-gray-400 line-through'
                                  : 'text-gray-900'
                              }`}
                            >
                              {goal.title}
                            </h3>

                          </div>

                          {/* COMPLETE BUTTON */}
                          <button
                            onClick={() => handleToggle(goal)}
                            title={
                              goal.completed
                                ? 'Mark as pending'
                                : 'Mark as completed'
                            }
                            className={`w-10 h-10 shrink-0 rounded-2xl flex items-center justify-center border transition-all duration-200 active:scale-90 cursor-pointer ${
                              goal.completed
                                ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/20'
                                : 'bg-gray-50 border-gray-200 text-gray-300 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-500'
                            }`}
                          >
                            <span className="text-base font-black">
                              ✓
                            </span>
                          </button>

                        </div>

                        {/* =========================
                            DESCRIPTION
                        ========================= */}
                        <div className="mt-4">

                          <p
                            className={`text-sm leading-6 line-clamp-3 min-h-[72px] ${
                              goal.completed
                                ? 'text-emerald-700/60'
                                : 'text-gray-500'
                            }`}
                          >
                            {goal.description ||
                              'No description added for this goal.'}
                          </p>

                        </div>

                        {/* =========================
                            FOOTER
                        ========================= */}
                        <div className="mt-5 pt-4 border-t border-gray-100/80">

                          <div className="flex items-center justify-between gap-3">

                            {/* STATUS */}
                            <div className="flex items-center gap-2">

                              <span
                                className={`w-2 h-2 rounded-full ${
                                  goal.completed
                                    ? 'bg-emerald-500'
                                    : 'bg-[#d9833e]'
                                }`}
                              />

                              <span
                                className={`text-[11px] font-extrabold ${
                                  goal.completed
                                    ? 'text-emerald-600'
                                    : 'text-gray-500'
                                }`}
                              >
                                {goal.completed
                                  ? 'Completed'
                                  : 'In Progress'}
                              </span>

                            </div>

                            {/* ACTIONS */}
                            <div className="flex items-center gap-2">

                              {/* EDIT */}
                              <button
                                onClick={() => handleEdit(goal)}
                                title="Edit Goal"
                                className="w-9 h-9 rounded-xl bg-orange-50 hover:bg-[#d9833e] text-[#d9833e] hover:text-white border border-orange-100 hover:border-[#d9833e] flex items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer"
                              >
                               <i className="fa-solid fa-pen-to-square text-xs"> </i>
                              </button>

                              {/* DELETE */}
                              <button
                                onClick={() => handleDelete(goal.id)}
                                title="Delete Goal"
                                className="w-9 h-9 rounded-xl bg-red-50 hover:bg-red-500 text-red-500 hover:text-white border border-red-100 hover:border-red-500 flex items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer"
                              >
                                <i className="fa-solid fa-trash-can text-xs "> </i>
                              </button>

                            </div>

                          </div>

                        </div>

                      </div>
                    )
                  })}

                </div>
              )}

            </div>
          </div>

          {/* Footer */}
          <div className="text-center py-8">
            <p className="text-xs font-semibold text-gray-400">
              Goalify • Turn your goals into progress.
            </p>
          </div>

        </div>
      </main>
    </div>
  )
}

export default Goalify

