export default function AboutUs() {
  return (
    <div className="bg-[rgb(19,36,64)] text-white pt-20 pb-16 px-6 md:px-20">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-[rgb(59,151,151)] mb-4">About Us</h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg">
          Building India's digital future since 2000.
        </p>
      </div>

      {/* Story Section */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <h2 className="text-3xl font-semibold text-[rgb(59,151,151)] mb-4">Our Story</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Founded in <strong>2000</strong>, .cOMT began its journey in
            <strong> Gandhinagar, Gujarat</strong>, started by two dedicated brothers
            with a vision to build smart digital products. From our first
            Instagram-based digital utility product, we have now grown into a
            full-scale technology company.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Today, we are a proud team of <strong>50 professionals</strong> working to
            contribute towards India’s digital transformation.
          </p>
        </div>
        <div>
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=60"
            alt="Team"
            className="rounded-2xl shadow-lg border border-[rgb(59,151,151)]/40"
          />
        </div>
      </div>

      {/* Mission, Vision, Promise */}
      <div className="grid md:grid-cols-3 gap-10 mb-20">
        <div className="hover:bg-sky-700 bg-[rgb(22,71,106)]/40 p-6 rounded-xl border border-[rgb(59,151,151)]/40">
          <h3 className="text-2xl font-bold text-[rgb(191,9,47)] mb-3">Mission</h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            To create powerful and user-centric IT solutions that accelerate
            India’s digital growth.
          </p>
        </div>

        <div className="hover:bg-sky-700 bg-[rgb(22,71,106)]/40 p-6 rounded-xl border border-[rgb(59,151,151)]/40">
          <h3 className="text-2xl font-bold text-[rgb(191,9,47)] mb-3">Vision</h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            To become a globally recognized Indian tech brand known for
            innovation, integrity, and excellence.
          </p>
        </div>

        <div className="hover:bg-sky-700 bg-[rgb(22,71,106)]/40 p-6 rounded-xl border border-[rgb(59,151,151)]/40">
          <h3 className="text-2xl font-bold text-[rgb(191,9,47)] mb-3">Promise</h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            We commit to transparency, timely delivery, and high-quality
            engineering.
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-20">
        <h2 className="text-3xl text-[rgb(59,151,151)] font-semibold mb-8 text-center">
          Our Journey
        </h2>
        <div className="space-y-6 max-w-2xl mx-auto">
          <div className="hover:bg-sky-700 border-l-4 border-[rgb(191,9,47)] pl-4">
            <h4 className="font-bold text-white">2000</h4>
            <p className="text-gray-300 text-sm">Started by two brothers in Gandhinagar.</p>
          </div>
          <div className="hover:bg-sky-700 border-l-4 border-[rgb(191,9,47)] pl-4">
            <h4 className="font-bold text-white">2005</h4>
            <p className="text-gray-300 text-sm">Launched first Instagram-based digital product.</p>
          </div>
          <div className="hover:bg-sky-700 border-l-4 border-[rgb(191,9,47)] pl-4">
            <h4 className="font-bold text-white">2012</h4>
            <p className="text-gray-300 text-sm">Expanded into software, apps, and enterprise tech.</p>
          </div>
          <div className="hover:bg-sky-700 border-l-4 border-[rgb(191,9,47)] pl-4">
            <h4 className="font-bold text-white">2025</h4>
            <p className="text-gray-300 text-sm">Grew into a 50-member strong IT company.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
