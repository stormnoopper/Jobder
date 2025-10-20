export default function BgPattern() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-24 top-12 h-64 w-64 rounded-full bg-orange-50" />
      <div className="absolute right-0 top-0 h-40 w-full bg-gradient-to-b from-orange-50/60 to-white" />
      <div className="absolute bottom-16 right-6 h-14 w-14 rounded-full bg-orange-100" />
      <svg className="absolute left-0 top-1/3 w-full opacity-30" height="120" viewBox="0 0 400 120" fill="none">
        <path d="M0 60 C 100 20, 200 100, 400 60" stroke="#fed7aa" strokeWidth="2" />
      </svg>
    </div>
  )
}


