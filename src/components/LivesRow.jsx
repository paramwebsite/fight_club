import heartIcon from "../assets/heart.svg";
import brokenHeartIcon from "../assets/brokenHeart.svg";

export default function LivesRow({ totalLives = 3, lostLives = 0, className = "" }) {
  return (
    <div className={className}>
      {Array.from({ length: totalLives }).map((_, index) => {
        const isBroken = index < lostLives;

        return (
          <img
            key={index}
            src={isBroken ? brokenHeartIcon : heartIcon}
            alt={isBroken ? "lost life" : "life"}
          />
        );
      })}
    </div>
  );
}