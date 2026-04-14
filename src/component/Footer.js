
function Footer() {
    return (

        <div className="bg-[#1a1a1a]  flex items-center justify-center h-[550px] gap-4">
            <div className="bg-[#1a1a1a] text-white h-96 text-center ">
                <h1>Email Us</h1>
                <p className="w-64">Email us using our simple form and we'll respond within 10 working days.</p>
                <input
                    type="text"
                    placeholder="Écris ton message..."
                    class="border border-gray-300 rounded px-3 py-2 bg-white text-gray-500"
                />
                <br></br>
                <br></br>

                <button className="bg-[#ffca01] text-black p-4 px-19">SUBMIT</button>
            </div>


            <div className="bg-[#1a1a1a] text-white h-96 text-center">

                <img className="h-32" src="https://images01.nicepagecdn.com/c461c07a441a5d220e8feb1a/b919821c7e5a5da29f18b44c/733585.png" alt="Logo" />

                <h1>Whatsapp Support</h1>
                <p className="w-64">Add us on WhatsApp & send queries for instant reply</p>

                <br></br>
                <br></br>

                <button className="bg-[#ffca01] text-black p-4 px-19" >+12-345-678-89089</button>
            </div>



            <div className="bg-[#1a1a1a] text-white h-96 text-center">
                <img className="h-32" src="data:image/png;base64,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" alt="Logo" />

                <h1>Live Chat</h1>
                <p className="w-64">The fastest way to get in touch with an Expert</p>

                <br></br>
                <br></br>

                <button className="bg-[#ffca01] text-black p-4 px-19">LIVE CHAT</button>
            </div>







        </div>
    );
}

export default Footer;
