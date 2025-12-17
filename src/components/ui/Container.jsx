import PropTypes from "prop-types";

const Container = ({ children }) => {
  return <div className="max-w-310 mx-auto px-5 py-3">{children}</div>;
};

Container.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Container;
