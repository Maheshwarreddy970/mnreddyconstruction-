import { Check } from "lucide-react"
import { AnimatedCounter } from "./ui/TextTicker"

export const TextTicker = () => {
    return (
        <section id="about" className=" bg-[#e6f2f5] px-6 lg:px-4">
            <div className=' w-full  flex flex-col py-24 gap-8  max-w-6xl mx-auto'>
                <p className='  lg:text-center text-4xl lg:text-6xl text-black z-10 relative lg:pr-12'>
                    Our Legacy of Excellence
                </p>
                <p className=' lg:text-center text-lg  text-black z-10 relative '>
For over two decades, MN Reddy Construction has been a trusted leader in infrastructure and construction management, specializing in road development and connectivity projects. Addressing critical industry challenges such as delays in material delivery and quality inconsistencies, MN Reddy has pioneered innovative solutions to ensure seamless project execution.
                </p>
                <p className=' lg:text-center text-lg  text-black z-10 relative '>
With a mission to deliver superior industrial and infrastructure projects on time, MNRIL provides integrated solutions in construction materials and advanced machinery. Our steadfast commitment to quality, cutting-edge technology, and strong client relationships has solidified our reputation as a premier partner in the construction industry, driving excellence in road infrastructure and connectivity.
                </p>
                <div className=" grid grid-cols-2  lg:grid-cols-3 mx-auto gap-4 lg:gap-44 text-black">
                    <AnimatedCounter sign={"+"} subheading={"Projects Completed"} to={150} from={0} /> {/* use direction param for "up" or "down" */}
                    <AnimatedCounter sign={"%"} subheading={"Satisfaction Rate"} to={100} from={0} /> {/* use direction param for "up" or "down" */}
                    <AnimatedCounter sign={"+"} subheading={"Satisfied Clients"} to={110} from={0} /> {/* use direction param for "up" or "down" */}
                </div>
                <div className=" grid grid-cols-1  lg:grid-cols-3 gap-7 lg:gap-16">
                    <div className=" flex p-5 border shadow-lg border-black rounded-full gap-4 ">
                        <Check className=" bg-black rounded-full text-white p-1" />
                        <p className=" z-20 text-sm lg:text-lg ">
                            Raising the bar in infrastructure quality and efficiency.
                        </p>
                    </div>
                    <div className=" flex p-5 border shadow-lg border-black rounded-full gap-4 ">
                        <Check className=" bg-black rounded-full text-white p-1" />
                        <p className=" z-20 text-sm lg:text-lg ">
                            Driving the future of construction—stronger, smarter, and sustainable.                       </p>
                    </div>
                    <div className=" flex p-5 border shadow-lg border-black rounded-full gap-4 ">
                        <Check className=" bg-black rounded-full text-white p-1" />
                        <p className=" z-20 text-sm lg:text-lg ">
                            Backed by experience, trusted for excellence in construction.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}