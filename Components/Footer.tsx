export default function Footer() {
  return (
    <footer className="w-full py-8 text-center text-zinc-500 text-xs font-mono mt-12 border-t border-white/5">
      <p>Designed & Built by Abhishek Rathore</p>
      <p className="mt-2 opacity-40">© {new Date().getFullYear()}</p>
    </footer>
  );
}