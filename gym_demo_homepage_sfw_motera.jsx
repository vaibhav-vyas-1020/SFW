export default function GymHomepage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop"
          alt="Gym"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Transform Your Body <br />
            At <span className="text-lime-400">SFW The Gym</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-300">
            Premium equipment, professional trainers, and a motivating
            environment to help you achieve your fitness goals.
          </p>

          <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-lime-400 text-black px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition">
              Join Now
            </button>

            <button className="border border-white px-8 py-4 rounded-2xl text-lg hover:bg-white hover:text-black transition">
              Free Trial
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">
            Why Choose <span className="text-lime-400">SFW Gym?</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-zinc-900 p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-semibold mb-4">Modern Equipment</h3>
              <p className="text-gray-400">
                Train with top-class machines and high-quality fitness equipment.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-semibold mb-4">Expert Trainers</h3>
              <p className="text-gray-400">
                Certified trainers to guide your fitness journey step-by-step.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-semibold mb-4">Premium Atmosphere</h3>
              <p className="text-gray-400">
                Clean, energetic, and motivating workout environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-zinc-900 rounded-[40px] p-10 text-center shadow-2xl border border-zinc-800">
          <h2 className="text-4xl font-bold mb-4">
            Start Your Fitness Journey Today
          </h2>

          <p className="text-gray-400 text-lg mb-8">
            Flexible membership plans with access to all gym facilities.
          </p>

          <button className="bg-lime-400 text-black px-10 py-4 rounded-2xl text-lg font-bold hover:scale-105 transition">
            Get Membership
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 py-10 text-center border-t border-zinc-800">
        <h3 className="text-2xl font-bold text-lime-400">SFW The Gym</h3>
        <p className="text-gray-500 mt-2">
          Motera, Ahmedabad • Premium Fitness Experience
        </p>
      </footer>
    </div>
  );
}
