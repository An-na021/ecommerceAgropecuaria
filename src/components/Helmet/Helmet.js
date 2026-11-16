import React from "react";

const Helmet = (props) => {
  document.title = "Agropecuária Centenário - " + props.title;
  return <div className="w-100">{props.children}</div>;
};

export default Helmet;
