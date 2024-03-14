import React from "react";

const About = () => {
  const stats = [
    { name: "Happy Customers", value: "2400" },
    { name: "Properties Listed", value: "5600" },
    { name: "Properties sold", value: "3200+" },
  ];

  return (
    <div>
      <div className="relative isolate overflow-hidden  bg-gray-900 py-24 sm:py-32">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&crop=focalpoint&fp-y=.8&w=2830&h=1500&q=80&blend=111827&sat=-100&exp=15&blend-mode=multiply"
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover object-right md:object-center"
        />
        <div
          className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl"
          aria-hidden="true"
        >
          <div
            className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
        <div
          className="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:top-[-28rem] sm:ml-16 sm:translate-x-0 sm:transform-gpu"
          aria-hidden="true"
        >
          <div
            className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8    ">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              About Us
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              <span className="text-3xl"> DreamScape Realty </span> , Its a
              startup Founded 4 members group speciliazed in property portal,
              deals with every aspect of the consumers’ needs in the real estate
              industry. It is an online forum where buyers, sellers and
              brokers/agents can exchange information about real estate
              properties quickly, effectively and inexpensively. At Dream Scape
              Realty, you can advertise a property, search for a property,
              browse through properties, build your own property microsite, and
              keep yourself updated with the latest news and trends making
              headlines in the realty sector. <br />
              <br className="mt-5" />
              <h2 className="text-3xl">✨Why DreamScape ?</h2>
              At present, DreamScape prides itself for having around nine lakh
              property listings spanning across 600+ cities in India. Of all,
              the website held over 5.7 lakh paid listings at the end of FY
              2018-19. In addition to providing an online platform to real
              estate developers, brokers and property owners for listing their
              property for sale, purchase or rent, Dreamscape offers
              advertisement stints such as microsites, banners, home page links
              and project pages to the clients for better visibility and
              branding in the market. With the ever-evolving online search
              behaviour, DreamScape shares updated information pertinent to real
              estate activities, assisting prospective buyers to make informed
              buying decision. We make online property search easier, quicker
              and smarter!
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none  ">
            <dl className="mt-16 grid grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.name} className="flex flex-col-reverse">
                  <dt className="text-base leading-7 text-gray-300">
                    {stat.name}
                  </dt>
                  <dd className="text-2xl font-bold leading-9 tracking-tight text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
