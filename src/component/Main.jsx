import Button from '@mui/material/Button';
import { Cards3 } from './shared/Card';

export default function Main() {
    return (
        <>
            <div style={{ marginBottom: '20px', marginLeft: "12px" }} className="w-[98.5%] bg-[#141414] rounded-2xl px-10 py-8">
                <h1 className="text-white text-[25px] sm:text-[40px] font-semibold uppercase">
                    Success Stories
                </h1>
            </div>
            <div style={{ borderColor: "#1F1F1F", marginLeft: '12px' }} className="w-[98.5%] gap-2 sm:flex border rounded-2xl p-6">
                <Cards3 name="Klothink" category="E-commerce" category1="Design & Development" />
                <div className="w-full max-w-[800px] mx-auto">
                    <div className="flex gap-2.5 justify-start pb-2">
                        <Button variant="contained" sx={{ backgroundColor: "#1F1F1F", color: "white" }}>Challenge</Button>
                        <Button variant="contained" color="warning">Solution</Button>
                        <Button variant="contained" sx={{ backgroundColor: "#1F1F1F", color: "white" }}>Results</Button>
                    </div>
                    <div className="bg-[#1A1A1A] p-4 md:p-10 rounded-2xl border border-zinc-900 flex flex-col gap-4">
                        <h2 className="text-4xl md:text-4xl font-light uppercase text-white font-mono">
                            Solution
                        </h2>
                        <p className="text-gray-400 leading-relaxed tracking-wide font-light">
                            Our team conducted a thorough analysis of their target audience and business objectives. We designed a modern and intuitive website with seamless navigation and a mobile-responsive layout. Additionally, we integrated an efficient checkout process and optimized the site for search engines.
                        </p>
                    </div>
                </div>
            </div><br />
            <div style={{ borderColor: "#1F1F1F", marginBottom: '10px', marginLeft: '12px' }} className="w-[98.5%] gap-2 sm:flex border rounded-2xl p-6">
                <Cards3 name="Fitness Tracker App" category="Health & Fitness" category1="Mobile App Development" />
                <div className="w-full max-w-[800px] mx-auto">
                    <div className="flex gap-2.5 justify-start pb-2">
                        <Button variant="contained" sx={{ backgroundColor: "#1F1F1F", color: "white" }}>Challenge</Button>
                        <Button variant="contained" color="warning">Solution</Button>
                        <Button variant="contained" sx={{ backgroundColor: "#1F1F1F", color: "white" }}>Results</Button>
                    </div>
                    <div className="bg-[#1A1A1A] p-4 md:p-10 rounded-2xl border border-zinc-900 flex flex-col gap-4">
                        <h2 className="text-4xl md:text-4xl font-light uppercase text-white font-mono">
                            Solution
                        </h2>
                        <p className="text-gray-400 leading-relaxed tracking-wide font-light">
                            Our team conducted a thorough analysis of their target audience and business objectives. We designed a modern and intuitive website with seamless navigation and a mobile-responsive layout. Additionally, we integrated an efficient checkout process and optimized the site for search engines.
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}