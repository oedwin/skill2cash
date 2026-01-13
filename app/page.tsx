// app/page.tsx

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
        <div className="text-xl font-bold">Skill2Cash</div>
        <div className="hidden md:flex gap-6">
          <a href="#skills" className="hover:underline">Skills</a>
          <a href="#jobs" className="hover:underline">Jobs</a>
          <a href="#how" className="hover:underline">How it Works</a>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border rounded-lg">Login</button>
          <button className="px-4 py-2 bg-black text-white rounded-lg">Join</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-8 py-20 max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Learn Practical Skills. Get Local Paid Jobs.
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          No betting. No false promises. Just real skills that earn real income in Uganda.
        </p>
        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-black text-white rounded-xl">
            Explore Skills
          </button>
          <button className="px-6 py-3 border rounded-xl">
            Post a Job
          </button>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-8 py-16 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold mb-10 text-center">
            High‑Demand Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <div
                key={skill.title}
                className="border rounded-2xl p-6 hover:shadow-md transition"
              >
                <div className="text-3xl mb-4">{skill.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
                <p className="text-gray-600 mb-4">{skill.description}</p>
                <button className="text-sm font-medium underline">
                  View Skill
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="px-8 py-20">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Step number="1" title="Learn a Skill" description="Short, practical lessons designed for low data usage." />
            <Step number="2" title="Get Verified" description="Prove your skill through simple tests and real work." />
            <Step number="3" title="Earn Money" description="Apply for local jobs and get paid securely." />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-6 bg-white border-t text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Skill2Cash · Empowering Youth Through Skills
      </footer>
    </main>
  );
}

const skills = [
  {
    icon: "🔧",
    title: "Phone Repair",
    description: "Fix screens, charging ports, and software issues."
  },
  {
    icon: "⚡",
    title: "Electrical Wiring",
    description: "House wiring, sockets, and safety installations."
  },
  {
    icon: "☀",
    title: "Solar Installation",
    description: "Install and maintain home and business solar systems."
  },
  {
    icon: "📷",
    title: "CCTV Installation",
    description: "Security camera setup and troubleshooting."
  },
  {
    icon: "🏍",
    title: "Motorcycle Repair",
    description: "Boda boda servicing and mechanical repair."
  }
];

function Step({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="p-6 border rounded-2xl">
      <div className="text-4xl font-bold mb-4">{number}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
