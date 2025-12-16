import React from "react";
import { Link } from "react-router";

export default function NewsCard({ news }) {
  const {
    id,
    title,
    rating,
    total_view,
    author,
    thumbnail_url,
    details,
  } = news;

  const formattedDate = new Date(author.published_date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="card w-full max-w-xl bg-white rounded-2xl p-5 space-y-4">
      {/* Author Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-sm text-gray-800">{author.name}</p>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <button className="text-gray-500 hover:text-gray-800 text-xl">⋮</button>
      </div>

      {/* Title */}
      <h2 className="text-lg font-bold text-gray-900 leading-snug">
        {title}
      </h2>

      {/* Thumbnail */}
      <img
        src={thumbnail_url}
        alt="Thumbnail"
        className="w-full h-56 object-cover rounded-xl"
      />

      {/* Details excerpt */}
      <p className="text-sm text-gray-600 line-clamp-3">
        {details}
      </p>

      <Link to={`/news/${id}`} className="text-orange-600 font-semibold text-sm cursor-pointer hover:underline">
        Read More
      </Link>

      {/* Rating + Views */}
      <div className="flex items-center justify-between pt-2 border-t">
        <div className="flex items-center gap-1 text-orange-500">
          <span className="text-base">⭐</span>
          <span className="font-semibold text-sm text-gray-800">{rating.number}</span>
        </div>

        <div className="flex items-center gap-1 text-gray-600 text-sm">
          <span>👁️</span> {total_view}
        </div>
      </div>
    </div>
  );
}
