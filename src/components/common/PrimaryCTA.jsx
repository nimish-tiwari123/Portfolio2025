import { Link } from "react-router-dom";
import "./style.css";

export default function PrimaryCTA({
  label,
  to,
  href,
  arrow = false,
  icon: Icon,
  className = "",
  type = "button",
  ...props
}) {
  const classes = ["primary-cta", className]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {Icon && <Icon className="primary-cta__icon" aria-hidden="true" />}
      <span className="primary-cta__label">
        <span className="primary-cta__text">
          {label}
          <span className="primary-cta__repeat" aria-hidden="true">{label}</span>
        </span>
      </span>
      {arrow && <span className="primary-cta__arrow" aria-hidden="true">↗</span>}
    </>
  );

  if (to) return <Link to={to} className={classes} {...props}>{content}</Link>;
  if (href) return <a href={href} className={classes} {...props}>{content}</a>;
  return <button type={type} className={classes} {...props}>{content}</button>;
}
