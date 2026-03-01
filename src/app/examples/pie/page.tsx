import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hearth & Char — Wood-Fired Pizza",
  description: "Handcrafted wood-fired pizza in the heart of downtown.",
};

const MENU = {
  pizzas: [
    { name: "The Margherita", desc: "San Marzano, fresh mozzarella, basil", price: "$14" },
    { name: "Wild Mushroom", desc: "Truffle cream, mixed mushrooms, fontina, thyme", price: "$17" },
    { name: "Spicy Soppressata", desc: "Calabrian chili, soppressata, honey drizzle", price: "$18" },
    { name: "The Bianca", desc: "Ricotta, garlic, lemon zest, arugula", price: "$16" },
    { name: "Sausage & Peppers", desc: "Italian sausage, roasted peppers, provolone", price: "$17" },
    { name: "Prosciutto & Fig", desc: "Prosciutto di Parma, fig jam, gorgonzola", price: "$19" },
  ],
  sides: [
    { name: "Garlic Knots", desc: "Herb butter, parmesan", price: "$7" },
    { name: "Caesar Salad", desc: "Romaine, croutons, anchovy dressing", price: "$10" },
    { name: "Meatballs", desc: "Beef & pork, marinara, pecorino", price: "$12" },
  ],
  drinks: [
    { name: "Draft Beer", desc: "Ask about our rotating taps", price: "$7" },
    { name: "House Red / White", desc: "Italian selections, by the glass", price: "$10" },
    { name: "San Pellegrino", desc: "Sparkling water, 750ml", price: "$5" },
  ],
};

const HOURS = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday - Thursday", time: "11:30 AM - 9:00 PM" },
  { day: "Friday - Saturday", time: "11:30 AM - 10:00 PM" },
  { day: "Sunday", time: "12:00 PM - 8:00 PM" },
];

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop", alt: "Wood-fired pizza" },
  { src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop", alt: "Pizza oven" },
  { src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop", alt: "Pepperoni pizza" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop", alt: "Restaurant interior" },
  { src: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=600&h=400&fit=crop", alt: "Fresh ingredients" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop", alt: "Dining atmosphere" },
];

const POSTS = [
  { date: "Feb 24", text: "Friday night special: The Truffle Mushroom is BACK for a limited time. Get here early, they go fast." },
  { date: "Feb 20", text: "New tap alert! We just tapped a local IPA from Riverside Brewing. Pairs perfectly with the Spicy Soppressata." },
  { date: "Feb 15", text: "Valentine's dinner was a hit! Thank you to everyone who joined us. See you next year." },
];

export default function PiePage() {
  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#2C1810]" style={{ fontFamily: "'Georgia', serif" }}>
      {/* Nav */}
      <nav className="border-b border-[#E8D5C4] bg-[#FFF8F0]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <img src="/logos/hearth-and-char-logo.png" alt="Hearth & Char" className="h-14" />
          <div className="hidden gap-8 text-sm font-medium sm:flex">
            <a href="#menu" className="transition-colors hover:text-[#C0392B]">Menu</a>
            <a href="#photos" className="transition-colors hover:text-[#C0392B]">Photos</a>
            <a href="#social" className="transition-colors hover:text-[#C0392B]">Social</a>
            <a href="#contact" className="transition-colors hover:text-[#C0392B]">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1600&h=900&fit=crop" alt="Wood-fired pizza" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
        <div className="relative flex h-full flex-col items-center justify-end pb-16 text-center text-white">
          <img src="/logos/hearth-and-char-logo-white.png" alt="Hearth & Char" className="mb-4 h-24 sm:h-32 drop-shadow-lg" />
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Wood-Fired Pizza</h1>
          <p className="mt-4 text-lg text-white/70">Handcrafted dough. Local ingredients. 900-degree oven.</p>
          <a href="#menu" className="mt-8 inline-block rounded-full bg-[#C0392B] px-8 py-3 font-semibold text-white transition-colors hover:bg-[#A93226]">
            View Menu
          </a>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold">Menu</h2>

        <div className="space-y-12">
          {(["pizzas", "sides", "drinks"] as const).map((cat) => (
            <div key={cat}>
              <h3 className="mb-6 border-b border-[#E8D5C4] pb-2 text-xl font-semibold capitalize text-[#C0392B]">{cat}</h3>
              <div className="space-y-4">
                {MENU[cat].map((item) => (
                  <div key={item.name} className="flex items-baseline justify-between gap-4">
                    <div>
                      <span className="font-semibold">{item.name}</span>
                      <span className="ml-2 text-sm text-[#8B7355]">{item.desc}</span>
                    </div>
                    <span className="shrink-0 font-semibold text-[#C0392B]">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photos */}
      <section id="photos" className="bg-[#2C1810] px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold text-white">Photos</h2>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3">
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
            <div key={post.date} className="rounded-xl border border-[#E8D5C4] bg-white p-5">
              <div className="mb-2 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C0392B] text-sm font-bold text-white">H</div>
                <div>
                  <p className="text-sm font-semibold">Hearth &amp; Char</p>
                  <p className="text-xs text-[#8B7355]">{post.date}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#5A4A3A]">{post.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-[#8B7355]">
          Follow us on{" "}
          <span className="font-medium text-[#1877F2]">Facebook</span>{" "}
          for daily specials and events.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-[#E8D5C4] bg-white px-6 py-20">
        <div className="mx-auto grid max-w-4xl gap-12 sm:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold">Visit Us</h2>
            <div className="space-y-4 text-[#5A4A3A]">
              <div>
                <p className="font-semibold text-[#2C1810]">Address</p>
                <p>742 Hearth Ave</p>
                <p>Brooklyn, NY 11215</p>
              </div>
              <div>
                <p className="font-semibold text-[#2C1810]">Phone</p>
                <p>(718) 555-0142</p>
              </div>
              <div>
                <p className="font-semibold text-[#2C1810]">Email</p>
                <p>hello@hearthandchar.com</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="mb-6 text-3xl font-bold">Hours</h3>
            <div className="space-y-3">
              {HOURS.map((h) => (
                <div key={h.day} className="flex justify-between border-b border-[#F0E6D8] pb-2 text-sm">
                  <span className="font-medium">{h.day}</span>
                  <span className={h.time === "Closed" ? "text-[#C0392B]" : "text-[#5A4A3A]"}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C1810] px-6 py-8 text-center text-sm text-white/50">
        <p>&copy; {new Date().getFullYear()} Hearth &amp; Char. All rights reserved.</p>
      </footer>
    </div>
  );
}
