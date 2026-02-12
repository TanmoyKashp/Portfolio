export default function Footer() {
  return (
    <footer className="py-8 text-center text-sm text-[var(--secondary-text)] border-t border-slate-200">
      © {new Date().getFullYear()} Tanmoy Kashyap — AI Infrastructure Builder
    </footer>
  )
}
