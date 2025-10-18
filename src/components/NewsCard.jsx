import React from "react";
import { FaRegEye, FaShareAlt } from "react-icons/fa";
import { AiFillStar } from "react-icons/ai";
import { CiBookmark } from "react-icons/ci";

const NewsCard = ({ news }) => {
    const {
        title,
        author,
        thumbnail_url,
        details,
        total_view,
        rating,
        tags,
    } = news;

    return (
        <div className="card bg-base-100 shadow-md border rounded-xl overflow-hidden">
            {/* Header */}
            <div className="flex justify-between items-center px-4 pt-4">
                <div className="flex items-center gap-3">
                    <img
                        src={author.img}
                        alt={author.name}
                        className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                        <h3 className="font-semibold text-sm">{author.name}</h3>
                        <p className="text-xs text-gray-500">
                            {new Date(author.published_date).toLocaleDateString()}
                        </p>
                    </div>
                </div>
                <button className="text-gray-500 hover:text-primary flex gap-1">
                    <CiBookmark />
                    <FaShareAlt />
                </button>
            </div>

            {/* Title */}
            <div className="px-4 pt-3">
                <h2 className="text-lg font-bold leading-snug">{title}</h2>
            </div>

            {/* Image */}
            <figure className="px-4 pt-3">
                <img
                    src={thumbnail_url}
                    alt={title}
                    className="rounded-lg w-full object-cover"
                />
            </figure>

            {/* Details */}
            <div className="px-4 py-3 text-sm text-gray-700">
                {details.length > 200 ? (
                    <>
                        {details.slice(0, 200)}...
                        <span className="text-primary cursor-pointer font-semibold ml-1 hover:underline">
                            Read More
                        </span>
                    </>
                ) : (
                    details
                )}
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center px-4 pb-4 border-t pt-3 text-sm">
                <div className="flex items-center gap-1 text-yellow-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <AiFillStar key={i} className={i < rating.number ? "" : "opacity-30"} />
                    ))}
                    <span className="text-gray-600 ml-1">{rating.number}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-500">
                    <FaRegEye />
                    <span>{total_view}</span>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
