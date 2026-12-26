import { Link } from "react-router-dom";

export default function FeaturedProjectCard({ title, year, image, path, ...props }) {
  return (
    <div {...props}>
      <Link
        to={path}
        target="_blank"
        rel="noopener noreferrer"
        className="featured-project-card"
      >
        <div className="featured-project-card-heading">
          <h3>{title}</h3>
          <span>/{year}</span>
        </div>
        <div className="featured-project-card-preview">
          <img src={image} alt="" loading="lazy" decoding="async" />
        </div>
      </Link>
    </div>
  );
}
