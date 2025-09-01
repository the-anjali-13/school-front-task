"use client";

import { useRouter } from "next/navigation";
import { MdAddCircleOutline } from "react-icons/md";
import { FaSchool } from "react-icons/fa";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl text-center">
        
        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          School Management Mini Project
        </h1>

        
        <p className="text-gray-600 mb-8 leading-relaxed">
          Welcome to the{" "}
          <span className="font-semibold">School Management Project</span>! <br />
          This project was created as part of a web development assignment using{" "}
          <span className="font-semibold">Next.js (frontend)</span> and{" "}
          <span className="font-semibold">SQL Server (backend)</span>.  
          It demonstrates how to add new schools and display them in a user-friendly way.
        </p>

        
        <div className="bg-white shadow-md rounded-lg p-6 mb-8 text-left">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            Assignment Summary
          </h2>
          <p className="text-gray-600 leading-relaxed">
            The task was to design a mini-project with:
            <br />• A form to <strong>add school details</strong> into the database.  
            <br />• A page to <strong>fetch and display schools</strong> in a responsive card layout.  
            <br />• Schools table with fields:{" "}
            <em>
              id, name, address, city, state, contact, image, email_id
            </em>.
          </p>
        </div>

        
        <div className="bg-white shadow-md rounded-lg p-6 mb-8 text-left">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
             How This Project Matches the Requirements
          </h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>
              <strong>Database:</strong> Created <code>Schools</code> table with all required fields.
            </li>
            <li>
              <strong>Backend:</strong> Built using Express + mssql.  
              APIs: <code>/addschool</code> (insert) & <code>/getschool</code> (fetch).
            </li>
            <li>
              <strong>Frontend:</strong> Built using Next.js App Router + react-hook-form.  
              Pages: <code>/addschool</code> (form with validation) & <code>/showschool</code> (grid display).
            </li>
            <li>
              <strong>Responsive:</strong> Works on mobile and desktop (form + cards).
            </li>
          </ul>
        </div>

      
        <div className="bg-white shadow-md rounded-lg p-6 mb-8 text-left">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Tech Stack</h2>
          <p className="text-gray-600 leading-relaxed">
            <strong>Frontend:</strong> Next.js, React, TailwindCSS, react-hook-form <br />
            <strong>Backend:</strong> Express.js, Node.js, mssql <br />
            <strong>Database:</strong> SQL Server (SSMS) <br />
            <strong>Hosting:</strong> Vercel (for frontend)
          </p>
        </div>

       
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => router.push("/addschool")}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            <MdAddCircleOutline size={20} /> Add School
          </button>

          <button
            onClick={() => router.push("/showschool")}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
          >
            <FaSchool size={20} /> View Schools
          </button>
        </div>
      </div>
    </div>
  );
}
