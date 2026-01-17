import React from 'react'

const HeroSection = () => {
    return (
        // <section className="min-h-screen flex items-center justify-center bg-[#0B1120]">
        //     <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        //         <div>
        //             <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
        //                 Discover Premium Products <br /> For Your Lifestyle
        //             </h1>
        //             <p className="mt-4 text-gray-400">
        //                 Shop the latest trends with fast delivery and secure payments.
        //             </p>
        //             <div className="mt-6 flex gap-4">
        //                 <button className="btn btn-primary">Shop Now</button>
        //                 <button className="btn btn-outline">View Collections</button>
        //             </div>
        //         </div>
        //         <div className="flex justify-center">
        //             <img
        //                 src="https://i.ibb.co/3r1QwWq/shopping.png"
        //                 alt="Shopping"
        //                 className="w-full max-w-md"
        //             />
        //         </div>
        //     </div>
        // </section>
        <section className="relative bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 text-white py-20 px-6 flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                    Discover Premium Products<br />For Your Lifestyle
                </h1>
                <p className="text-gray-300">Shop the latest trends with fast delivery and secure payments.</p>
                <div className="flex gap-4 mt-6">
                    <button className="btn btn-primary btn-lg">Shop Now</button>
                    <button className="btn btn-outline btn-lg">View Collection</button>
                </div>
            </div>
            <div className="md:w-1/2 relative">
                <img src="/images/hero-product.png" alt="Hero" className="rounded-xl shadow-2xl transform hover:scale-105 transition" />
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-purple-500 rounded-full opacity-30 animate-pulse"></div>
            </div>
        </section>

    )
}

export default HeroSection