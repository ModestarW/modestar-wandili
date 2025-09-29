import type { Route } from "./+types";

const ContactPage = ({ actionData }: Route.ComponentProps) => {

    return ( 
        <div className="max-w-3xl mx-auto mt-12 px-6 py-8 bg-gray-900">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
                📬 Contact Me
            </h2>
            
            <form action="https://formspree.io/f/xeolnvdl" method="post" className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
                        <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 p-[1px] rounded-md mt-1 focus-within:shadow-[0_0_12px_rgba(59,130,246,0.6)] transition">
                            <input type="text" id="name" name="name" className="w-full px-4 py-2 rounded-md bg-gray-800 text-gray-100 outline-none" />
                        </div>
                </div>
                 <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
                        <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 p-[1px] rounded-md mt-1 focus-within:shadow-[0_0_12px_rgba(59,130,246,0.6)] transition">
                            <input type="email" id="email" name="email" className="w-full px-4 py-2 rounded-md bg-gray-800 text-gray-100 outline-none" />
                        </div>
                </div>
                 <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-300">Subject</label>
                        <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 p-[1px] rounded-md mt-1 focus-within:shadow-[0_0_12px_rgba(59,130,246,0.6)] transition">
                            <input type="text" id="subject" name="subject" className="w-full px-4 py-2 rounded-md bg-gray-800 text-gray-100 outline-none" />
                        </div>
                </div>
                 <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message</label>
                        <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 p-[1px] rounded-md mt-1 focus-within:shadow-[0_0_12px_rgba(59,130,246,0.6)] transition">
                            <div className="rounded-md bg-gray-800">
                                <textarea id="message" name="message" className="w-full px-4 py-2 rounded-md bg-gray-800 text-gray-100 outline-none"/>
                            </div>
                        </div>
                </div>

                <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-900 text-white py-2 rounded-lg hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 transition cursor-pointer">Send Message</button>
            </form>
        </div>
     );
}
 
export default ContactPage;