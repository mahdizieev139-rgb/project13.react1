import Button from '@mui/material/Button';
import { TextAlignEnd } from 'lucide-react';
import img1 from '../assets/Button (2).png';
import img2 from '../assets/Container (1).png';
import img3 from '../assets/sub_container_2.png';
import { Cards2, Card2 } from './shared/Card';

export default function Header() {
    return (
        <>
            <div className="bg-black p-3 mb-4">
                <nav className="bg-[#141414] rounded-2xl px-8 py-4 flex items-center justify-between">
                    <h1 className="text-[#E7DED9] text-4xl font-semibold">
                        NexGen
                    </h1>
                    <div className="flex items-center gap-4 hidden sm:gap-4 sm:flex">
                        <button className="bg-[#0B0B0B] text-[#8A8A8A] px-5 py-3 rounded-xl text-sm">
                            Home
                        </button>
                        <button className="bg-[#0B0B0B] text-[#8A8A8A] px-5 py-3 rounded-xl text-sm">
                            Services
                        </button>
                        <button className="bg-[#0B0B0B] text-[#8A8A8A] px-5 py-3 rounded-xl text-sm">
                            Projects
                        </button>
                        <button className="bg-[#0B0B0B] text-[#8A8A8A] px-5 py-3 rounded-xl text-sm">
                            About
                        </button>
                        <button className="bg-[#0B0B0B] text-[#8A8A8A] px-5 py-3 rounded-xl text-sm">
                            Careers
                        </button>
                        <button className="bg-[#0B0B0B] text-[#8A8A8A] px-5 py-3 rounded-xl text-sm">
                            Blogs
                        </button>
                        <Button variant="contained" color="warning" size='large'>Contact</Button>
                    </div>
                    <TextAlignEnd color="white" className="sm:hidden" />
                </nav>
            </div>

            <div className="flex flex-wrap sm:flex gap-4 pb-4">
                <div style={{ marginLeft: '12px' }} className='bg-[#1A1A1A] p-5 w-[94%] sm:w-[58.5%] sm:h-[592px] rounded-2xl'>
                    <h1 className='text-white text-4xl flex gap-4 font-medium sm:text-6xl' style={{ marginTop: '13%' }}>Our Comprehensive<img className="hidden sm:block" src={img1} alt="" /></h1>
                    <h1 className="text-4xl sm:text-6xl text-white font-medium">Digital Solutions</h1><br />
                    <p className="text-[#676665]">
                        At NexGen, we believe in the transformative power of digital solutions. Our team of experts is dedicated to helping businesses like yours thrive in the fast-paced digital landscape.
                    </p>
                    <img style={{ marginTop: "18%" }} src={img2} alt="" />
                </div>
                <img className="w-[96%] pl-3 sm:pl-0 sm:w-[593px]" src={img3} alt="" />
            </div>

            <div style={{ borderColor: "#1F1F1F", marginBottom: '100px', marginLeft: '12px' }} className="w-[98.5%] border rounded-2xl p-6">
                <div style={{ marginBottom: '20px' }} className="w-[100%] bg-[#141414] rounded-2xl px-10 py-8">
                    <h1 className="text-white text-[25px] sm:text-[40px] font-semibold uppercase">
                        Our Services
                    </h1>
                </div>
                <div className='flex gap-4'>
                    <div className="flex-col gap-4">
                        <Cards2 head="Web Design" text="Our Web Design service is all about creating visually stunning and user-friendly websites that leave a lasting." price="Starts From $1,500" /><br />
                        <Cards2 head="Mobile App Development" text="With our Mobile App Development service, we harness the power of mobile technology to create cutting-edge applications that engage your customers on-the-go." price="Starts From $2,500" /><br />
                        <Cards2 head="Web Development" text="Our Web Development service focuses on building robust, scalable, and high-performance websites tailored to your specific business needs." price="Starts From $1,800" /><br />
                        <Cards2 head="Digital Marketing" text="Our Digital Marketing service helps businesses connect with their target audience and achieve their marketing goals through data-driven strategies." price="Starts From $1,200" />
                    </div>
                    <div className="flex-col gap-4 hidden sm:block">
                        <Card2 head="Web Design" /><br />
                        <Card2 head="Mobile App Development" /><br />
                        <Card2 head="Web Development" /><br />
                        <Card2 head="Digital Marketing" />
                    </div>
                </div>
            </div>
        </>
    )
}