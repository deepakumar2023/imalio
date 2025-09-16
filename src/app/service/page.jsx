"use client";

import Image from "next/image";

function page() {


  const services = [
    {
      title: "Mobile App Development",
      desc: "We develop user-friendly, high-performance mobile applications for Android, iOS, and cross-platform environments. Our mobile solutions combine sleek UI/UX with robust functionality to create engaging digital experiences for your customers.",
      image: "/services/photo1.avif", // Replace with your image paths
    },
    {
      title: "Digital Marketing",
      desc: "Imalio offers complete digital marketing services to grow your brand online. Our services include:",
      image: "/services/photo2.avif",
      list: [
        "SEO (Search Engine Optimization) for higher Google rankings",
        "SMO (Social Media Optimization) to boost social engagement",
        "PPC Advertising for instant traffic and leads",
        "Content Marketing to tell your brand story",
        "Email & Performance Marketing to retain and convert customers"
      ]
    },
    {
      title: "Software Development",
      desc: "We design and build custom software solutions tailored to your business needs. From enterprise applications to cloud-based platforms, our team delivers scalable, secure, and high-performance software that drives productivity and growth.",
      image: "/services/photo3.avif",
    },
    {
      title: "IT Solutions & Support",
      desc: "We provide end-to-end IT solutions including infrastructure setup, cloud migration, system integration, cybersecurity, and IT consulting. Our goal is to make your technology operations more efficient, secure, and future-ready.",
      image: "/services/photo3.avif",
    },
    {
      title: "Staffing & Talent Solutions",
      desc: "Need the right tech talent fast? We offer IT staffing and recruitment services to help you scale your team with qualified professionals. Whether it's contract, full-time, or project-based hiring — we deliver the right fit for your business.",
      image: "/services/photo4.avif",
    },
  ];
  return (

    <>
      <section className="bg-purple-600 text-white py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-extrabold">
            Innovative Solutions Delivered
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-100 leading-relaxed font-sans text-left">
            Expert software development, digital marketing, and IT solutions
            tailored to your business needs and growth.
          </p>
        </div>

      </section>


      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Our Services</h2>
        <div className="space-y-16">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`flex flex-col md:flex-row ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''} items-center gap-10`}
            >
              <div className="md:w-1/2 w-full">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={600}
                  height={400}
                  className="rounded-lg object-cover w-full"
                />
              </div>
              <div className="md:w-1/2 w-full">
                <h3 className="text-2xl font-semibold mb-4 font-sans">{service.title}</h3>
                <p className="text-gray-700 mb-4 font-sans">{service.desc}</p>
                {service.list && (
                  <ul className="list-disc pl-5 text-gray-700 space-y-1">
                    {service.list.map((item, i) => (
                      <li key={i}><strong>{item.split(' ')[0]}</strong>{item.slice(item.indexOf(' '))}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

    </>
  )
}

export default page