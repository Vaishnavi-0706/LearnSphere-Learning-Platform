import { useMemo, useState } from 'react'
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom'
import { Award, BookOpen, CheckCircle2, Clock3, Compass, Layers3 } from 'lucide-react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import StatsCard from './components/StatsCard'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import CourseGrid from './components/CourseGrid'
import Footer from './components/Footer'
import { courses } from './data/courses'
import CourseDetails from './components/CourseDetails'

const categories = ['All', 'Development', 'Cloud', 'Design', 'DevOps']

function Dashboard() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [mobileOpen, setMobileOpen] = useState(false)

  const filteredCourses = useMemo(() => courses.filter((course) => {
    const matchesQuery = course.title.toLowerCase().includes(query.toLowerCase())
    const matchesCategory = category === 'All' || course.category === category
    return matchesQuery && matchesCategory
  }), [query, category])

  const continueCourses = courses.filter((course) => course.status === 'In Progress')
  const scrollToCourses = () => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })
  const handleCourseAction = (course) => navigate(`/courses/${course.id}`)

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <Navbar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <main>
        <HeroSection onExplore={scrollToCourses} />

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 2xl:max-w-[1440px] 2xl:px-12">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div><p className="section-kicker">Your learning overview</p><h2 className="section-title">Keep your momentum going</h2></div>
            <span className="hidden text-sm font-medium text-slate-500 sm:block">Updated today</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard icon={BookOpen} value="12" label="Total courses" tone="blue" />
            <StatsCard icon={CheckCircle2} value="4" label="Completed courses" tone="green" />
            <StatsCard icon={Clock3} value="5" label="Courses in progress" tone="amber" />
            <StatsCard icon={Award} value="3" label="Certificates earned" tone="violet" />
          </div>
        </section>

        <section id="learning" className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8 2xl:max-w-[1440px] 2xl:px-12">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="section-kicker">Pick up where you left off</p><h2 className="section-title">Continue learning</h2></div><button onClick={scrollToCourses} className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800">View all courses <Compass size={16} /></button></div>
          <CourseGrid courses={continueCourses.slice(0, 3)} compact onAction={handleCourseAction} />
        </section>

        <section id="courses" className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 2xl:max-w-[1440px] 2xl:px-12">
            <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"><div><p className="section-kicker">Discover your next skill</p><h2 className="section-title">Explore courses</h2><p className="mt-2 max-w-xl text-slate-500">Curated courses to help you build confidence and move your career forward.</p></div><SearchBar value={query} onChange={setQuery} /></div>
            <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />
            <div className="mb-5 mt-7 flex items-center justify-between text-sm text-slate-500"><span>{filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'} found</span>{(query || category !== 'All') && <button onClick={() => { setQuery(''); setCategory('All') }} className="font-semibold text-indigo-600 hover:text-indigo-800">Clear filters</button>}</div>
            {filteredCourses.length ? <CourseGrid courses={filteredCourses} onAction={handleCourseAction} /> : <div className="rounded-3xl border border-dashed border-slate-300 py-16 text-center"><Layers3 className="mx-auto mb-3 text-slate-400" size={35} /><h3 className="text-lg font-bold">No courses found</h3><p className="mt-1 text-slate-500">Try another search term or clear your filters.</p></div>}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return <BrowserRouter><Routes><Route path="/" element={<Dashboard />} /><Route path="/courses/:courseId" element={<CourseDetails courses={courses} />} /></Routes></BrowserRouter>
}

export default App
