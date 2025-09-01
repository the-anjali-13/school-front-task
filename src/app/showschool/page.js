"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ShowSchoolsPage() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ;

    fetch(`${API_BASE}/getschool`)
      .then((res) => res.json())
      .then((data) => {
        setSchools(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching schools:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600">
        Loading schools...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h2 className="text-3xl font-bold text-center mb-3 text-gray-700">
        Schools Directory
      </h2>
      <button
        onClick={() => router.push("/")}
        className="w-30 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition mb-8"
      >
        Back to Home
      </button>

      {schools.length === 0 ? (
        <p className="text-center text-gray-500">No schools available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {schools.map((school) => (
            <div
              key={school.id}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition"
            >
              
              <img
                src={school.image}
                alt={school.name}
                className="w-full h-40 object-cover"
              />

              
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {school.name}
                </h3>
                <p className="text-gray-600 text-sm">{school.address}</p>
                <p className="text-gray-500 text-sm">{school.city}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
