import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

const Ratings = ({ value, text, color }) => {
  const rating = Number(value) || 0; // Ensure value is a number
  const fullStars = Math.floor(rating);
  const halfStars = rating - fullStars >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStars;

  return (
    <div className="flex items-center">
      {/* Full stars */}
      {[...Array(fullStars)].map((_, i) => (
        <FaStar key={`full-${i}`} className={`text-${color} mr-1`} />
      ))}

      {/* Half star */}
      {halfStars === 1 && <FaStarHalfAlt className={`text-${color} mr-1`} />}

      {/* Empty stars */}
      {[...Array(emptyStars)].map((_, i) => (
        <FaRegStar key={`empty-${i}`} className={`text-${color} mr-1`} />
      ))}

      {/* Optional text */}
      {text && <span className="ml-2">{text}</span>}
    </div>
  );
};

// Default props
Ratings.defaultProps = {
  color: "yellow-500",
};

export default Ratings;
