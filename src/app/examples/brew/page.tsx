import { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Daily Grind — Coffee & Kitchen",
  description: "Specialty coffee and scratch-made food, every morning.",
};

const MENU = {
  coffee: [
    { name: "Drip Coffee", desc: "Single origin, rotating weekly", price: "$4" },
    { name: "Latte", desc: "Espresso, steamed milk, choice of oat or whole", price: "$5.50" },
    { name: "Cortado", desc: "Equal parts espresso and warm milk", price: "$4.50" },
    { name: "Cold Brew", desc: "Steeped 18 hours, served on ice", price: "$5" },
    { name: "Matcha Latte", desc: "Ceremonial-grade matcha, oat milk", price: "$6" },
    { name: "Chai Latte", desc: "House-spiced chai, steamed milk", price: "$5.50" },
  ],
  food: [
    { name: "Avocado Toast", desc: "Sourdough, pickled onion, chili flake, sesame", price: "$11" },
    { name: "Breakfast Sandwich", desc: "Egg, cheddar, bacon, brioche", price: "$10" },
    { name: "Açaí Bowl", desc: "Granola, banana, berries, honey", price: "$13" },
    { name: "Croissant", desc: "Butter or almond, baked fresh daily", price: "$4.50" },
    { name: "Banana Bread", desc: "Walnut, brown butter, warm", price: "$5" },
  ],
};

const HOURS = [
  { day: "Monday - Friday", time: "6:30 AM - 4:00 PM" },
  { day: "Saturday", time: "7:00 AM - 5:00 PM" },
  { day: "Sunday", time: "7:00 AM - 3:00 PM" },
];

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop", alt: "Latte art" },
  { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=400&fit=crop", alt: "Coffee and pastry" },
  { src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop", alt: "Cafe interior" },
  { src: "https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=600&h=400&fit=crop", alt: "Espresso machine" },
  { src: "https://images.unsplash.com/photo-1525193612562-0ec53b0e5d7c?w=600&h=400&fit=crop", alt: "Pastry display" },
  { src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&h=400&fit=crop", alt: "Coffee beans" },
];

const POSTS = [
  { date: "Feb 26", text: "New single origin drop this week: a washed Ethiopian Yirgacheffe with notes of blueberry and dark chocolate. Available as drip or pour-over." },
  { date: "Feb 22", text: "Our banana bread recipe just got even better. Now with brown butter and a hint of cardamom. Come try it warm." },
  { date: "Feb 18", text: "Reminder: we close early on Sundays at 3 PM. Get your afternoon coffee fix before then!" },
];

export default function BrewPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#3E3229]" style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif" }}>
      {/* Nav */}
      <nav className="border-b border-[#E8DFCE] bg-[#FAF7F2]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <img src="/logos/daily-grind-logo.png" alt="The Daily Grind" className="h-14" />
          <div className="hidden gap-8 text-sm font-medium sm:flex">
            <a href="#menu" className="transition-colors hover:text-[#8B6914]">Menu</a>
            <a href="#photos" className="transition-colors hover:text-[#8B6914]">Photos</a>
            <a href="#social" className="transition-colors hover:text-[#8B6914]">Social</a>
            <a href="#contact" className="transition-colors hover:text-[#8B6914]">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&h=900&fit=crop" alt="Latte art" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
        <div className="relative flex h-full flex-col items-center justify-end pb-16 text-center text-white">
          <img src="/logos/daily-grind-logo-white.png" alt="The Daily Grind" className="mb-4 h-24 sm:h-32 drop-shadow-lg" />
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Coffee &amp; Kitchen</h1>
          <p className="mt-4 text-lg text-white/70">Specialty coffee and scratch-made food, every morning.</p>
          <a href="#menu" className="mt-8 inline-block rounded-full bg-[#8B6914] px-8 py-3 font-semibold text-white transition-colors hover:bg-[#7A5B10]">
            View Menu
          </a>
        </div>
      </section>

      {/* Photos */}
      <section id="photos" className="bg-[#3E3229] px-6 py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3">
          {PHOTOS.map((p) => (
            <div key={p.alt} className="aspect-[3/2] overflow-hidden rounded-lg">
              <img src={p.src} alt={p.alt} className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold">Menu</h2>

        <div className="space-y-12">
          {(["coffee", "food"] as const).map((cat) => (
            <div key={cat}>
              <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-[#8B6914]">{cat}</h3>
              <div className="grid gap-x-12 gap-y-4 sm:grid-cols-2">
                {MENU[cat].map((item) => (
                  <div key={item.name} className="flex items-baseline justify-between gap-4">
                    <div>
                      <span className="font-semibold">{item.name}</span>
                      <span className="ml-2 text-sm text-[#8B7B68]">{item.desc}</span>
                    </div>
                    <span className="shrink-0 font-semibold text-[#8B6914]">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social */}
      <section id="social" className="mx-auto max-w-2xl px-6 py-20">
        <h2 className="mb-8 text-center text-3xl font-bold">From Our Feed</h2>
        <div className="space-y-4">
          {POSTS.map((post) => (
            <div key={post.date} className="rounded-xl border border-[#E8DFCE] bg-white p-5">
              <div className="mb-2 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8B6914] text-sm font-bold text-white">G</div>
                <div>
                  <p className="text-sm font-semibold">The Daily Grind</p>
                  <p className="text-xs text-[#8B7B68]">{post.date}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#5A4A3A]">{post.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-[#8B7B68]">
          Follow us on{" "}
          <span className="font-medium text-[#1877F2]">Facebook</span>{" "}
          for new roasts and events.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-[#E8DFCE] bg-white px-6 py-20">
        <div className="mx-auto grid max-w-4xl gap-12 sm:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold">Find Us</h2>
            <div className="space-y-4 text-[#5A4A3A]">
              <div>
                <p className="font-semibold text-[#3E3229]">Address</p>
                <p>218 Morning Side Dr</p>
                <p>Austin, TX 78704</p>
              </div>
              <div>
                <p className="font-semibold text-[#3E3229]">Phone</p>
                <p>(512) 555-0387</p>
              </div>
              <div>
                <p className="font-semibold text-[#3E3229]">Email</p>
                <p>hello@thedailygrind.cafe</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="mb-6 text-3xl font-bold">Hours</h3>
            <div className="space-y-3">
              {HOURS.map((h) => (
                <div key={h.day} className="flex justify-between border-b border-[#F0E6D8] pb-2 text-sm">
                  <span className="font-medium">{h.day}</span>
                  <span className="text-[#5A4A3A]">{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3E3229] px-6 py-8 text-center text-sm text-white/50">
        <p>&copy; {new Date().getFullYear()} The Daily Grind. All rights reserved.</p>
      </footer>
    </div>
  );
}
