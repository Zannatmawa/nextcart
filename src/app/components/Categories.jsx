export default function Categories() {
    const categories = [
        { name: "Electronics", image: "https://i.ibb.co/5Kc0K9M/electronics.png" },
        { name: "Fashion", image: "https://i.ibb.co/0Y3H0gJ/fashion.png" },
        { name: "Accessories", image: "https://i.ibb.co/VL6vR9N/accessories.png" },
        { name: "Shoes", image: "https://i.ibb.co/6vX8c3Y/shoes.png" },
        { name: "Watches", image: "https://i.ibb.co/z7LqKf3/watch.png" },
        { name: "Home Decor", image: "https://i.ibb.co/7k1JxFZ/home.png" },
    ]

    return (
        <section className="py-20 bg-[#0B1120]">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-3xl font-bold text-white mb-10 text-center">
                    Shop by Category
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {categories.map((cat, index) => (
                        <div
                            key={index}
                            className="bg-[#111827] rounded-xl p-4 text-center cursor-pointer hover:scale-105 transition"
                        >
                            <img
                                src={cat.image}
                                alt={cat.name}
                                className="w-20 h-20 mx-auto mb-3 object-contain"
                            />
                            <h3 className="text-white font-medium">{cat.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
