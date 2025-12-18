const Footer = () => {
    return (
        <div className="w-full">




            {/* ====================== MAIN FOOTER (1) ====================== */}
            <footer className=" py-16 px-6 font-poppins">
                <div className="max-w-6xl mx-auto flex flex-wrap justify-between gap-10">

                    {/* LEFT - NEWSLETTER */}
                    <div className="flex-1 min-w-[260px]">
                        <h3 className="text-2xl mb-3 font-semibold">Subscribe to the newsletter</h3>
                        <p className="text-lg mb-4">Let's stay in touch!</p>

                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Your Email Address"
                                required
                                className="w-full border-b-2 border-black bg-transparent py-2 outline-none"
                            />

                            <label className="flex items-center gap-2 text-sm">
                                <input type="checkbox" required className="w-4 h-4" />
                                I agree to the Privacy Policy
                            </label>

                            <button className="bg-black text-white py-2 px-6 rounded-md mt-2 hover:bg-gray-800 transition">
                                Subscribe
                            </button>
                        </form>

                        <div className="flex gap-3 mt-4">
                            {["FB", "TW", "IG"].map((social, i) => (
                                <a
                                    key={i}
                                    className=" w-9 h-9 flex items-center justify-center bg-black text-white rounded-full font-semibold hover:scale-110 transition"
                                >
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* MIDDLE - ADDRESS */}
                    <div className="flex-1 min-w-[260px]">
                        <h3 className="text-2xl mb-3 font-semibold">Address & Hours</h3>
                        <p>Silk St, Barbican, London EC2Y 8DS, UK</p>
                        <p>Monday - Friday: 09:00 - 22:00</p>
                        <p>Saturday - Sunday: 11:00 - 00:00</p>
                        <p>Contact Us</p>
                    </div>

                    {/* RIGHT - ORDERS */}
                    <div className="flex-1 min-w-[260px]">
                        <h3 className="text-2xl mb-3 font-semibold">Taking Orders</h3>
                        <p>Exclusively by phone</p>
                        <p>Tel: +39-055-123456</p>
                        <p>Monday to Sunday from 10 a.m. to 6 p.m.</p>

                        <button className="bg-black text-white mt-4 py-2 px-6 rounded-md hover:bg-gray-800 transition">
                            Order Now
                        </button>
                    </div>

                </div>
            </footer>


            {/* ====================== INFO STRIP FOOTER (2) ====================== */}
            <footer className="bg-black text-white py-12 px-6">
                <div className="max-w-screen-2xl mx-auto flex flex-wrap justify-between gap-8">

                    {[
                        {
                            title: "In Our Stores",
                            text: "Pickup your products in our Paris, Cannes or Monaco stores",
                        },
                        {
                            title: "Home Delivery",
                            text: "Products carefully shipped in 24h in France & 48h in Europe",
                        },
                        {
                            title: "By a Caring Courier",
                            text: "In Paris and suburbs, Mon–Sat, 1pm to 7pm",
                        },
                        {
                            title: "100% Secure Payment",
                            text: "CB, VISA, Mastercard, Amex supported",
                        },
                    ].map((item, i) => (
                        <div key={i} className="flex-1 min-w-[220px]">
                            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                            <p className="text-sm opacity-90">{item.text}</p>
                        </div>
                    ))}

                </div>
            </footer>


            {/* ====================== LAST FOOTER (3) ====================== */}
            <footer className="bg-black text-white py-10 px-6">
                <div className="max-w-6xl mx-auto">

                    <hr className="border-gray-700 mb-6" />

                    <div className="flex flex-wrap gap-6 text-sm justify-between">
                        <p>© PatioTime | Restaurant & Cafe</p>
                        <p>Silk St, Barbican, London EC2Y 8DS, UK</p>
                        <p>+39-055-123456</p>
                        <p>booking@patiotime.com</p>
                    </div>

                </div>
            </footer>

        </div>
    );
};

export default Footer;
