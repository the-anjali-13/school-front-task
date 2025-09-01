"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddSchoolPage() {

  const router = useRouter();
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL 
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/addschool`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        alert(" School added successfully!");
        reset(); 
      } else {
        alert(" Failed to add school.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
    setLoading(false);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">Add School</h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          <div>
            <input
              {...register("name", { required: "School name is required" })}
              placeholder="School Name"
              className="w-full p-2 border rounded-lg text-black placeholder-gray-500"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>

          
          <div>
            <input
              {...register("address", { required: "Address is required" })}
              placeholder="Address"
              className="w-full p-2 border rounded-lg text-black placeholder-gray-500"
            />
            {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
          </div>

          
          <div>
            <input
              {...register("city", { required: "City is required" })}
              placeholder="City"
              className="w-full p-2 border rounded-lg text-black placeholder-gray-500"
            />
            {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
          </div>

          
          <div>
            <input
              {...register("state", { required: "State is required" })}
              placeholder="State"
              className="w-full p-2 border rounded-lg text-black placeholder-gray-500"
            />
            {errors.state && <p className="text-red-500 text-sm">{errors.state.message}</p>}
          </div>

          
          <div>
            <input
              {...register("contact", {
                required: "Contact is required",
                pattern: { value: /^[0-9]+$/, message: "Contact must be a number" }
              })}
              placeholder="Contact Number"
              className="w-full p-2 border rounded-lg text-black placeholder-gray-500"
            />
            {errors.contact && <p className="text-red-500 text-sm">{errors.contact.message}</p>}
          </div>

         
          <div>
            <input
              type="email"
              {...register("email_id", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
              })}
              placeholder="Email"
              className="w-full p-2 border rounded-lg text-black placeholder-gray-500"
            />
            {errors.email_id && <p className="text-red-500 text-sm">{errors.email_id.message}</p>}
          </div>

          
          <div>
            <input
              {...register("image", { required: "Image URL is required" })}
              placeholder="Image URL"
              className="w-full p-2 border rounded-lg text-black placeholder-gray-500"
            />
            {errors.image && <p className="text-red-500 text-sm">{errors.image.message}</p>}
          </div>

          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition"
          >
            {loading ? "Adding..." : "Add School"}
          </button>

          <button
            onClick={() => router.push("/")}
            className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
          >
             Back to Home
          </button>
        </form>
      </div>
    </div>
  );
}
