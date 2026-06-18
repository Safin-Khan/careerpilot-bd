import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <section className="flex flex-col items-center justify-center text-center py-40 px-6">
          <h1 className="text-6xl md:text-7xl font-bold max-w-5xl">
            Land Your Dream Job With AI
          </h1>

          <p className="text-gray-400 text-xl mt-6 max-w-2xl">
            Analyze resumes, identify skill gaps, practice interviews,
            and build your career roadmap.
          </p>

          <div className="flex gap-4 mt-10">
            <button className="bg-white text-black px-8 py-3 rounded-xl font-semibold">
              Get Started
            </button>

            <button className="border border-gray-700 px-8 py-3 rounded-xl">
              Learn More
            </button>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-4xl font-bold text-center mb-12">
            Features
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-gray-800 p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-3">
                AI Resume Analysis
              </h3>

              <p className="text-gray-400">
                Get ATS scores and improvement suggestions instantly.
              </p>
            </div>

            <div className="border border-gray-800 p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-3">
                Skill Gap Analysis
              </h3>

              <p className="text-gray-400">
                Discover missing skills for your dream job.
              </p>
            </div>

            <div className="border border-gray-800 p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-3">
                AI Mock Interviews
              </h3>

              <p className="text-gray-400">
                Practice technical interviews with AI.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}