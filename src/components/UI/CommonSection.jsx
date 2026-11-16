import React from "react";
import { Container } from "reactstrap";
import "../../styles/common-section.css"

const CommonSection = ({
  title,
  backgroundImage = "/agro/banner-animais-centenario-v2.png",
  backgroundPosition = "center 53%",
}) => {
  return (
    <section className={`common_section${backgroundImage ? " common_section--image" : ""}`} style={backgroundImage ? { backgroundImage: `linear-gradient(rgba(15, 35, 22, .62), rgba(15, 35, 22, .62)), url("${backgroundImage}")`, backgroundPosition } : undefined}>
      <Container className="text-center">
        <h1>{title}</h1>
      </Container>
    </section>
  )
}

export default CommonSection
