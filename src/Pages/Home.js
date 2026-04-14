function Home() {
    return (
        <div className="bg-[#ffca01] h-[800px] flex">

            <img className="h-[800px] w-[950px]" src="https://images01.nicepagecdn.com/c461c07a441a5d220e8feb1a/b79cd1154dce5a568445645e/eeee-min.jpg" alt="Logo" />





            <div className="flex flex-col justify-center">
                <div className="flex items-center h-48 flex-col justify-center">
                    <p className="font-bold text-4xl w-96">Reliable, Trusted, and Professional Services</p>

                    

                </div>

                <div className="flex gap-4 justify-between">
                    <div className="flex flex-col gap-4">
                        <p>✔︎Office</p>
                        <p>✔︎Living Room</p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <p>✔︎Kitchen</p>
                        <p>✔︎Basement</p>
                    </div>



                </div>

                <div className="h-32 flex items-center">
                    <button className="text-white bg-black p-6">CONTACT US</button>
                </div>





            </div>
        </div>
    );
}

export default Home;