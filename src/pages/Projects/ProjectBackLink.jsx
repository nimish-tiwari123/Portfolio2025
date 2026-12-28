import { FiArrowLeft } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { appRoutesConstants } from "../../routes/appRoutesConstants";
import "./project-back.css";

export default function ProjectBackLink() {
  const navigate = useNavigate();

  function goBack(event) {
    if (event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
    if (window.history.state?.idx > 0) {
      event.preventDefault();
      navigate(-1);
    }
  }

  return <Link className="project-back-link typography-navigation" to={appRoutesConstants.myWork} onClick={goBack} replace>
    <FiArrowLeft aria-hidden="true" /> Back
  </Link>;
}
