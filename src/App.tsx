import wandigaLogo from "./assets/logos/logo_wandiga-dark.svg";

function App() {
  return (
    <>
      <div className="flex h-svh flex-col items-center justify-center">
        <img src={wandigaLogo} alt="Andrew Wandiga logo" className="mb-6 h-10" />
        <p className="mb-7 text-lg font-semibold text-slate-600">
          <span className="mr-1 rounded bg-[#FF4A01] px-2 pb-1 text-center text-lg font-semibold text-white">wandiga.com</span>
          is coming soon
        </p>

        <a href="https://wandiga.framer.website/">
          <button className="rounded-full bg-slate-200 px-6 py-2 font-semibold text-slate-950 hover:bg-slate-100">Visit my current site</button>
        </a>
      </div>
    </>
  );
}

export default App;
