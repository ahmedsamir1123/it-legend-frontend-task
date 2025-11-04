'use client'
import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { videos, type Video } from './data/videos'

// react-player is client-side only
const VideoPlayer = dynamic(() => import('@/components/VideoPlayer'), { ssr: false })

type ProgressMap = Record<string, { pct: number; watched: boolean }>

const STORAGE_KEY = 'course-progress-v1'

function loadProgress(): ProgressMap {
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveProgress(map: ProgressMap) {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
}

export default function Page() {
  const [current, setCurrent] = useState<Video>(videos[0])
  const [progress, setProgress] = useState<ProgressMap>({})
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    setProgress(loadProgress())
  }, [])

  const watchedCount = Object.values(progress).filter(v => v.watched).length
  const totalPct = Math.round((watchedCount / videos.length) * 100)

  function update(videoId: string, pct: number) {
    setProgress(prev => {
      const next = { ...prev, [videoId]: { pct, watched: (prev[videoId]?.watched ?? false) || pct >= 0.8 } }
      saveProgress(next)
      return next
    })
  }

  return (
    <main className="min-h-screen">


      <nav className="flex" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
          <li className="inline-flex items-center">
            <a href="#" className="inline-flex items-center text-sm font-medium text-gray-700 ">

              Home
            </a>
          </li>
          <li>
            <div className="flex items-center">
              <svg className="rtl:rotate-180 w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4" />
              </svg>
              <a href="#" className="ms-1 text-sm font-medium text-gray-700  md:ms-2 ">Courses</a>
            </div>
          </li>
          <li aria-current="page">
            <div className="flex items-center">
              <svg className="rtl:rotate-180 w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4" />
              </svg>
              <span className="ms-1 text-sm font-medium text-black md:ms-2 ">Course Details</span>
            </div>
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur px-4 md:px-8 py-4 flex items-center justify-between">
        <h1 className="text-xl md:text-3xl font-bold"> {current.title}</h1>
      </header>

      <section className="px-4 md:px-8 py-6 md:py-10 grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-8 max-w-7xl mx-auto">
        {/* Main */}
        <article className="rounded-2xl bg-white shadow-sm border p-5">
          <VideoPlayer
            url={current.url}
            playing={playing}
            onProgressPct={(pct) => update(current.id, pct)}
          />

          <div className="flex mt-4 ">
            <a href="#" className="text-gray-500 rounded-full border">
              <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 8 19">
                <path fill-rule="evenodd" d="M6.135 3H8V0H6.135a4.147 4.147 0 0 0-4.142 4.142V6H0v3h2v9.938h3V9h2.021l.592-3H5V3.591A.6.6 0 0 1 5.592 3h.543Z" clip-rule="evenodd" />
              </svg>
              <span className="sr-only">Facebook page</span>
            </a>

            <a href="#" className="text-gray-500 rounded-full border ms-5">
              <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 17">
                <path fill-rule="evenodd" d="M20 1.892a8.178 8.178 0 0 1-2.355.635 4.074 4.074 0 0 0 1.8-2.235 8.344 8.344 0 0 1-2.605.98A4.13 4.13 0 0 0 13.85 0a4.068 4.068 0 0 0-4.1 4.038 4 4 0 0 0 .105.919A11.705 11.705 0 0 1 1.4.734a4.006 4.006 0 0 0 1.268 5.392 4.165 4.165 0 0 1-1.859-.5v.05A4.057 4.057 0 0 0 4.1 9.635a4.19 4.19 0 0 1-1.856.07 4.108 4.108 0 0 0 3.831 2.807A8.36 8.36 0 0 1 0 14.184 11.732 11.732 0 0 0 6.291 16 11.502 11.502 0 0 0 17.964 4.5c0-.177 0-.35-.012-.523A8.143 8.143 0 0 0 20 1.892Z" clip-rule="evenodd" />
              </svg>
              <span className="sr-only">Twitter page</span>
            </a>
            <a href="#" className="text-gray-500 rounded-full border ms-5">
              <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M12.51 8.796v1.697a3.738 3.738 0 0 1 3.288-1.684c3.455 0 4.202 2.16 4.202 4.97V19.5h-3.2v-5.072c0-1.21-.244-2.766-2.128-2.766-1.827 0-2.139 1.317-2.139 2.676V19.5h-3.19V8.796h3.168ZM7.2 6.106a1.61 1.61 0 0 1-.988 1.483 1.595 1.595 0 0 1-1.743-.348A1.607 1.607 0 0 1 5.6 4.5a1.601 1.601 0 0 1 1.6 1.606Z" clip-rule="evenodd" />
                <path d="M7.2 8.809H4V19.5h3.2V8.809Z" />
              </svg>

              <span className="sr-only">LinkedIN page</span>
            </a>

            <a href="#" className="text-gray-500 rounded-full border ms-5">
              <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M21.7 8.037a4.26 4.26 0 0 0-.789-1.964 2.84 2.84 0 0 0-1.984-.839c-2.767-.2-6.926-.2-6.926-.2s-4.157 0-6.928.2a2.836 2.836 0 0 0-1.983.839 4.225 4.225 0 0 0-.79 1.965 30.146 30.146 0 0 0-.2 3.206v1.5a30.12 30.12 0 0 0 .2 3.206c.094.712.364 1.39.784 1.972.604.536 1.38.837 2.187.848 1.583.151 6.731.2 6.731.2s4.161 0 6.928-.2a2.844 2.844 0 0 0 1.985-.84 4.27 4.27 0 0 0 .787-1.965 30.12 30.12 0 0 0 .2-3.206v-1.516a30.672 30.672 0 0 0-.202-3.206Zm-11.692 6.554v-5.62l5.4 2.819-5.4 2.801Z" clip-rule="evenodd" />
              </svg>
              <span className="sr-only">Youtbe page</span>
            </a>



          </div>

          <div className='mt-5'>
            <h1 className='text-xl md:text-3xl font-bold'>Course Materials</h1>
            <div className='flex justify-between '>
              <div className=' w-[300px] mt-5'>
                <div className='flex justify-between '>
                  <p>Duration</p>
                  <p>3 weeks</p>

                </div>
                <div className='flex justify-between'>
                  <p>Lesson</p>
                  <p>8</p>

                </div><div className='flex justify-between'>
                  <p>Enrolled</p>
                  <p>65 Student</p>

                </div><div className='flex justify-between'>
                  <p>Language </p>
                  <p>English</p>

                </div>
              </div>
              <div className=' w-[300px] mt-5'>
                <div className='flex justify-between '>
                  <p>Duration</p>
                  <p>3 weeks</p>

                </div>
                <div className='flex justify-between'>
                  <p>Lesson</p>
                  <p>8</p>

                </div><div className='flex justify-between'>
                  <p>Enrolled</p>
                  <p>65 Student</p>

                </div><div className='flex justify-between'>
                  <p>Language </p>
                  <p>English</p>

                </div>
              </div>
            </div>
          </div>

          <div className='mt-5'>
            <h1 className='text-xl md:text-3xl font-bold'>Comment</h1>
            <ul>
              <div className="flex items-start gap-4 border-s-2 ps-4 py-4">
                {/* <img className="rounded-full shadow-lg" src="https://flowbite.com//docs/images/people/profile-picture-3.jpg" alt="Bonnie image"/> */}

                <div>
                  <div className="font-semibold">Student Name Goes Here</div>
                  <div className="text-gray-500 text-sm">Oct 10, 2021</div>
                  <p className="mt-2 text-gray-600">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor…
                  </p>
                </div>
              </div>
              <div className='bg-gray-500 h-[2px] w-full'></div>
              <div className="flex items-start gap-4 border-s-2 ps-4 py-4">
                {/* <img className="rounded-full shadow-lg" src="https://flowbite.com//docs/images/people/profile-picture-3.jpg" alt="Bonnie image"/> */}

                <div>
                  <div className="font-semibold">Student Name Goes Here</div>
                  <div className="text-gray-500 text-sm">Oct 10, 2021</div>
                  <p className="mt-2 text-gray-600">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor…
                  </p>
                </div>
              </div>
              <div className='bg-gray-500 h-[2px] w-full'></div>

              <div className="flex items-start gap-4 border-s-2 ps-4 py-4">
                {/* <img className="rounded-full shadow-lg" src="https://flowbite.com//docs/images/people/profile-picture-3.jpg" alt="Bonnie image"/> */}

                <div>
                  <div className="font-semibold">Student Name Goes Here</div>
                  <div className="text-gray-500 text-sm">Oct 10, 2021</div>
                  <p className="mt-2 text-gray-600">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor…
                  </p>
                </div>
              </div>
            </ul>

          </div>

          <form action="">
            <textarea id="message" rows={4} className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 " placeholder="write a meesage"></textarea>
            <button className='border bg-green-700 text-white p-2 mt-2 flex'>
              Submit Review <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
              </svg>

            </button>

          </form>
        </article>

        {/* Sidebar */}
        <aside className="rounded-2xl bg-white shadow-sm border p-5 h-fit">
          <span className="tracking-widest uppercase text-gray-400/70">Tobic for this course</span>
          <div className="mt-3 w-full bg-gray-100 h-2 rounded-full">
            <div className="h-2 rounded-full bg-gray-800" style={{ width: `${totalPct}%` }} />
            <p className=''>{totalPct}%</p>
          </div>
          <ul className="mt-5 space-y-3">
            {videos.map((v) => {
              const p = progress[v.id]?.pct ?? 0
              const watched = progress[v.id]?.watched ?? false
              return (
                <li key={v.id} className="flex items-center gap-3">
                  <div className="h-12 w-16 rounded-lg bg-gray-100 flex items-center justify-center text-xs text-gray-500">{Math.round(p * 100)}%</div>
                  <div className="flex-1">
                    <button onClick={() => { setCurrent(v); setPlaying(true) }} className="text-right block w-full">
                      <div className="text-sm font-medium">{v.title}</div>
                      <div className="text-[12px] text-gray-500">{watched ? 'تمت المشاهدة' : 'غير مكتمل'}</div>
                    </button>
                  </div>
                  {watched ? (
                    <span className="text-[11px] px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Watched</span>
                  ) : (
                    <span className="text-[11px] px-2 py-1 rounded-full bg-gray-50 text-gray-600 border">New</span>
                  )}
                </li>
              )
            })}
          </ul>


        </aside>
      </section>
    </main>
  )
}
