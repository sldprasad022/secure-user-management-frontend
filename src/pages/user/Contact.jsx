import React from "react";

const Contact = () => {
  return (
    <div className="bg-orange-400 mt-10 p-10 rounded-xl shadow font-[Roboto]">

      <h1 className="text-3xl font-bold mb-6">
        Contact
      </h1>

      <div className="space-y-3 text-xl">
        <p>
          <strong>Name:</strong> Sunkara Lakshmi Durga Prasad
        </p>
        <p>
          <strong>Role:</strong> Full Stack Java Developer
        </p>
        <p>
          <strong>Experience:</strong> 2 years
        </p>
        <p>
           <strong>Availability:</strong>{" "}
           <span className="text-green-600 font-semibold">
                Immediate Joiner
            </span>
        </p>
        <p>
          <strong>Skills:</strong> Java, Spring Boot, Microservices,
          Spring Security, React, MySQL, AWS
        </p>
        <p>
          <strong>Email:</strong> sldprasad.sunkara@gmail.com
        </p>
        <p>
          <strong>Mobile No:</strong> 7993916648
        </p>
        <p>
           <strong>GitHub:</strong>{" "}
            <a href="https://github.com/sldprasad022" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                github.com/sldprasad022
            </a>
        </p>
        <p>
            <strong>LinkedIn:</strong>{" "}
            <a href="https://www.linkedin.com/in/durgaprasadsunkara/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                linkedin.com/in/durgaprasadsunkara
            </a>
        </p>
      </div>

    </div>
  );
};

export default Contact;