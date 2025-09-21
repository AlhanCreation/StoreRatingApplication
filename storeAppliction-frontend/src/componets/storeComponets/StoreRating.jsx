import React, { useState } from "react";
import Rating from "react-rating";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import BaseService from "../../services/BaseService";

const labels = ["Terrible", "Bad", "Okay", "Good", "Excellent"];

const StoreRating = () => {
  const { id } = useParams(); // expects route like /store/:id
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    try {
      const res = await BaseService.post("/api/ratings", {
        store_id: id,
        rating,
      });
      if (res.status !== 200 && res.status !== 201)
        throw new Error("Failed to submit rating");
      setSubmitted(true);
      toast.success("Thank you for your feedback!");
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Something went wrong");
    }
  };

  return (
    <div className="flex flex-col items-center space-y-4 mt-6 p-6 bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-2xl">
      <h2 className="text-2xl font-bold text-gray-900">Rate this store:</h2>
      <Rating
        initialRating={rating}
        onChange={setRating}
        onHover={setHover}
        emptySymbol={
          <svg className="inline-block w-12 h-12 transition-transform duration-200 hover:scale-125"
            viewBox="-2 -2 28 28"
            fill="none"
            stroke="#fde68a"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ overflow: "visible" }}>
            <polygon
              points="12 2 15.09 10.26 24 10.27 17.5 15.14 19.82 23.02 12 18.27 4.18 23.02 6.5 15.14 0 10.27 8.91 10.26 12 2"
              fill="none"
            />
          </svg>
        }
        fullSymbol={
          <svg className="inline-block w-12 h-12 transition-transform duration-200 hover:scale-125 drop-shadow-lg"
            viewBox="-2 -2 28 28"
            style={{ overflow: "visible" }}>
            <defs>
              <linearGradient id="star-gold-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffe066" />
                <stop offset="35%" stopColor="#ffd700" />
                <stop offset="100%" stopColor="#ff9900" />
              </linearGradient>
            </defs>
            <polygon
              points="12 2 15.09 10.26 24 10.27 17.5 15.14 19.82 23.02 12 18.27 4.18 23.02 6.5 15.14 0 10.27 8.91 10.26 12 2"
              fill="url(#star-gold-gradient)"
              stroke="#fbbf24"
              strokeWidth="2.2"
            />
          </svg>
        }
        fractions={2}
        stop={5}
      />

      <div className="mt-3 min-h-6">
        {(hover || rating) ? (
          <span className="px-3 py-1 rounded-lg bg-indigo-700 text-yellow-300 font-semibold shadow-md">
            {labels[Math.ceil((hover || rating) - 1)]}
          </span>
        ) : (
          <span className="text-gray-400 text-sm italic">Hover over stars!</span>
        )}
      </div>

      <button
        type="button"
        className={`mt-2 px-6 py-2 rounded-lg font-bold text-white transition-all duration-150
          ${rating ? "bg-indigo-600 hover:bg-indigo-700" : "bg-gray-300 cursor-not-allowed"}`}
        disabled={!rating || submitted}
        onClick={handleSubmit}
      >
        {submitted ? "Submitted!" : "Submit"}
      </button>

      <p className="mt-2 text-gray-800 text-lg">
        Your rating: <span className="font-bold text-yellow-500">{rating}</span> / 5
      </p>
    </div>
  );
};

export default StoreRating;