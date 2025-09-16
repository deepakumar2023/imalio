"use client";

import Image from "next/image";
import CountUp from "react-countup";
export default function AboutSection() {



    return (
        <>

            <section className="py-10 px-6 md:px-12 bg-white border-t border-b border-purple-800">
                <div className="max-w-5xl mx-auto text-center">
                    {/* Text Content */}
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900  text-center xs:text-left font-sans">
                        About Imalio: Your Trusted Partner
                    </h2>
                    <p className="mt-4 text-gray-700 leading-relaxed text-left font-sans">
                        Imalio is a trusted IT and digital services company with 10+ years of
                        experience in{" "}
                        <span className="font-semibold">
                            software development, mobile app development, digital marketing, IT
                            solutions, and staffing services.
                        </span>{" "}
                        We help businesses grow by delivering innovative, scalable, and
                        result-driven solutions tailored to their goals. With a skilled team
                        and a focus on quality, Imalio is your partner for digital success.
                    </p>

                    {/* Stats */}
                    <div className="mt-8 flex justify-center gap-12">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-[#725eed]">
                                <CountUp start={0} end={150} duration={3} />+
                            </p>
                            <p className="text-gray-600 text-sm">Client-Centric</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-[#725eed]">
                                <CountUp start={0} end={20} duration={3} />+
                            </p>
                            <p className="text-gray-600 text-sm">Years Experience</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-[#725eed]">
                                <CountUp start={0} end={20} duration={3} />+
                            </p>
                            <p className="text-gray-600 text-sm">Total Project</p>
                        </div>
                    </div>

                    {/* Image Below */}
                    <div className="mt-10 rounded-xl overflow-hidden shadow-md">
                        <Image
                            src="/testimonialimages/Webapplication.avif"
                            alt="About Imalio"
                            width={800}
                            height={100}
                            className="object-cover w-full h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px]"
                        />
                    </div>
                </div>
            </section>


       
        </>
    );
}
