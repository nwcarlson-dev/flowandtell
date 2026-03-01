import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Smoke & Oak — BBQ & Smokehouse",
  description: "Low and slow. Smoked daily over post oak and pecan.",
};

const MENU = {
  "smoked meats": [
    { name: "Brisket", desc: "14-hour post oak smoked, sliced or chopped", price: "$22 / lb" },
    { name: "Pork Ribs", desc: "St. Louis cut, dry rubbed, full rack", price: "$26" },
    { name: "Pulled Pork", desc: "Shoulder, smoked 12 hours, Carolina vinegar sauce", price: "$16" },
    { name: "Smoked Turkey", desc: "Herb-brined, pecan smoked", price: "$14" },
    { name: "Sausage Links", desc: "House-made beef and pork, jalapeño cheddar", price: "$12" },
  ],
  sides: [
    { name: "Mac & Cheese", desc: "Sharp cheddar, smoked gouda, breadcrumb crust", price: "$6" },
    { name: "Coleslaw", desc: "Creamy, tangy, made fresh daily", price: "$4" },
    { name: "Baked Beans", desc: "Slow-cooked with brisket trimmings", price: "$5" },
    { name: "Cornbread", desc: "Cast iron, honey butter", price: "$4" },
    { name: "Pickles & Onions", desc: "House quick-pickled", price: "$3" },
  ],
  drinks: [
    { name: "Sweet Tea", desc: "Southern-style, fresh brewed", price: "$3" },
    { name: "Local Craft Beer", desc: "Rotating taps, ask your server", price: "$7" },
    { name: "Bourbon Lemonade", desc: "Maker's Mark, fresh lemon, simple syrup", price: "$10" },
  ],
};

const HOURS = [
  { day: "Monday - Tuesday", time: "Closed" },
  { day: "Wednesday - Thursday", time: "11:00 AM - 8:00 PM" },
  { day: "Friday - Saturday", time: "11:00 AM - 9:00 PM" },
  { day: "Sunday", time: "11:00 AM - 3:00 PM (or sold out)" },
];

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600&h=400&fit=crop", alt: "Smoked brisket" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop", alt: "BBQ ribs" },
  { src: "https://images.unsplash.com/photo-1558030006-450675393462?w=600&h=400&fit=crop", alt: "Smoker" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop", alt: "BBQ plate" },
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop", alt: "Grilled meats" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop", alt: "Smokehouse interior" },
];

const POSTS = [
  { date: "Feb 25", text: "Sold out of brisket by 1:30 PM yesterday. When it's gone, it's gone. Get here early this weekend." },
  { date: "Feb 21", text: "New side alert: Smoked Gouda Mac is on the menu permanently. You asked, we listened." },
  { date: "Feb 16", text: "We're smoking 600 lbs of meat for this weekend. Bring the whole crew." },
];

export default function FlamePage() {
  return (
    <div className="min-h-screen bg-[#1A1A1A] text-[#F5F0E8]" style={{ fontFamily: "'Trebuchet MS', 'Helvetica Neue', Arial, sans-serif" }}>
      {/* Nav */}
      <nav className="border-b border-[#333] bg-[#1A1A1A]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <img src="/logos/smoke-and-oak-logo.png" alt="Smoke & Oak" className="h-14" />
          <div className="hidden gap-8 text-sm font-medium text-[#AAA] sm:flex">
            <a href="#menu" className="transition-colors hover:text-[#D4920B]">Menu</a>
            <a href="#photos" className="transition-colors hover:text-[#D4920B]">Photos</a>
            <a href="#social" className="transition-colors hover:text-[#D4920B]">Social</a>
            <a href="#contact" className="transition-colors hover:text-[#D4920B]">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&h=900&fit=crop" alt="BBQ ribs" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
        <div className="relative flex h-full flex-col items-center justify-end pb-16 text-center text-white">
          <img src="/logos/smoke-and-oak-logo-white.png" alt="Smoke & Oak" className="mb-4 h-24 sm:h-32 drop-shadow-lg" />
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Low &amp; Slow</h1>
          <p className="mt-4 text-lg text-white/70">Smoked daily over post oak and pecan. When it&rsquo;s gone, it&rsquo;s gone.</p>
          <a href="#menu" className="mt-8 inline-block rounded-full bg-[#D4920B] px-8 py-3 font-semibold text-white transition-colors hover:bg-[#B87D09]">
            View Menu
          </a>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold uppercase tracking-wide">Menu</h2>

        <div className="space-y-12">
          {(["smoked meats", "sides", "drinks"] as const).map((cat) => (
            <div key={cat}>
              <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-[#D4920B]">{cat}</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {MENU[cat].map((item) => (
                  <div key={item.name} className="rounded-xl border border-[#333] bg-[#222] p-5">
                    <div className="flex items-baseline justify-between">
                      <span className="font-bold">{item.name}</span>
                      <span className="shrink-0 font-bold text-[#D4920B]">{item.price}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#888]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-[#333] bg-[#222] px-6 py-20">
        <div className="mx-auto grid max-w-4xl gap-12 sm:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold">Find Us</h2>
            <div className="space-y-4 text-[#BBB]">
              <div>
                <p className="font-semibold text-[#F5F0E8]">Address</p>
                <p>1105 E 6th St</p>
                <p>Fort Worth, TX 76102</p>
              </div>
              <div>
                <p className="font-semibold text-[#F5F0E8]">Phone</p>
                <p>(817) 555-0294</p>
              </div>
              <div>
                <p className="font-semibold text-[#F5F0E8]">Email</p>
                <p>pit@smokeandoak.com</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="mb-6 text-3xl font-bold">Hours</h3>
            <div className="space-y-3">
              {HOURS.map((h) => (
                <div key={h.day} className="flex justify-between border-b border-[#333] pb-2 text-sm">
                  <span className="font-medium">{h.day}</span>
                  <span className={h.time === "Closed" ? "text-[#D4920B]" : "text-[#BBB]"}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photos */}
      <section id="photos" className="bg-[#111] px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold uppercase tracking-wide">Photos</h2>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3">
          {PHOTOS.map((p) => (
            <div key={p.alt} className="aspect-[3/2] overflow-hidden rounded-lg">
              <img src={p.src} alt={p.alt} className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* Social */}
      <section id="social" className="mx-auto max-w-2xl px-6 py-20">
        <h2 className="mb-8 text-center text-3xl font-bold">From Our Feed</h2>
        <div className="space-y-4">
          {POSTS.map((post) => (
            <div key={post.date} className="rounded-xl border border-[#333] bg-[#222] p-5">
              <div className="mb-2 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4920B] text-sm font-bold text-white">S</div>
                <div>
                  <p className="text-sm font-semibold">Smoke &amp; Oak</p>
                  <p className="text-xs text-[#888]">{post.date}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#BBB]">{post.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-[#888]">
          Follow us on{" "}
          <span className="font-medium text-[#1877F2]">Facebook</span>{" "}
          for sell-out alerts.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-[#111] px-6 py-8 text-center text-sm text-[#666]">
        <p>&copy; {new Date().getFullYear()} Smoke &amp; Oak BBQ. All rights reserved.</p>
      </footer>
    </div>
  );
}
