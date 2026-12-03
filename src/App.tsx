
function App() {
  return (
    <div className="min-h-screen bg-[#080d19] text-white flex flex-col items-center justify-center gap-6 p-6">

      <div>
        <h1 className="text-4xl font-bold text-cyan-400">
          My Portfolio is Working!
        </h1>
      </div>

      <div className="text-lg space-y-3">
        <p>Name: Dipesh</p>
        <p>Username: dkldipeshokok</p>
        <p>Title: Frontend Developer</p>

        <p>
          Description: Passionate about building modern, responsive and
          user-friendly web applications. I enjoy learning new technologies
          and turning ideas into practical solutions.
        </p>

        <p>Email: dkldipesh9999@gmail.com</p>

        <p>
          GitHub:{" "}
          <a
            href="https://github.com/dkldipeshokok"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:underline"
          >
            github.com/dkldipeshokok
          </a>
        </p>
      </div>

    </div>
  );
}

export default App;
