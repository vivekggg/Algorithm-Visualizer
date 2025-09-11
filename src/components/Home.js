import React, { Component } from "react";
import "../styles/Home.css";
import { ReactComponent as Github } from "../assets/github.svg";
import { ReactComponent as LinkedIn } from "../assets/linkedin.svg";
import { ReactComponent as LogoIcon } from "../assets/analytics.svg";
import bar from "../assets/bar-chart.svg";
import graph from "../assets/graph.svg";
import convex from "../assets/convex.svg";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { Link } from "react-router-dom";
class Home extends Component {
  constructor() {
    super();
    this.state = {
      problems: [
        {
          name: "Sorting",
          imgUrl: bar,
          link: "/sorting",
        },
        {
          name: "Pathfinding",
          imgUrl: graph,
          link: "/pathfind",
        },
        {
          name: "ConvexHull",
          imgUrl: convex,
          link: "/convexhull",
        },
      ],
    };
  }
  componentDidMount() {
    // Particles.js removed - using modern alternatives
  }
  render() {
    return (
      <div className="back">
        <div className="box title">
          <div className="container-fluid solid">
            <ul className="links">
              <li
                onClick={() =>
                  window.open(
                    "https://github.com/vivekggg/Algorithm-Visualizer",
                    "_blank"
                  )
                }
              >
                <i>
                  <Github />
                </i>
              </li>
              <li
                onClick={() =>
                  window.open(
                    "https://www.linkedin.com/in/vivek-gupta-a19940305/",
                    "_blank"
                  )
                }
              >
                <i>
                  <LinkedIn />
                </i>
              </li>
            </ul>
          </div>
        </div>

        <h1 className="main-title center">
          <div className="logo">
            <LogoIcon />
          </div>
          ALGORITHM{" "}
          <strong style={{ color: "var(--home-color)" }}>
            <br></br>VISUALIZER
          </strong>
        </h1>
        <div>
          <p className="description-title center">
            Algorithm Visualizer is an interactive online platform that
            visualizes algorithms from code. Currently these include Sorting,
            Pathfind and ConvexHull Algorithms. More Algorithms will be coming
            soon!!
          </p>
        </div>
        <ul
          className="list-inline mt-5"
          style={{ display: "block", position: "relative" }}
        >
          {this.state.problems.map((element, index) => (
            <li
              key={index}
              className="list-inline-item ml-5 mr-5 mb-2"
              style={{ cursor: "pointer" }}
            >
              <div className="card interactive-card" style={{ width: "14rem" }}>
                <div className="image-container">
                  <TransformWrapper
                    initialScale={1}
                    minScale={0.5}
                    maxScale={3}
                    centerOnInit={true}
                    wheel={{ step: 0.1 }}
                    pinch={{ step: 5 }}
                    doubleClick={{ disabled: false, step: 0.7 }}
                  >
                    <TransformComponent>
                      <img
                        className="card-img-top img algo-image"
                        src={element.imgUrl}
                        alt={element.name}
                        style={{
                          width: "100%",
                          height: "200px",
                          objectFit: "contain",
                          transition: "transform 0.3s ease",
                        }}
                      />
                    </TransformComponent>
                  </TransformWrapper>
                  <div className="image-overlay">
                    <Link to={element.link}>
                      <button className="explore-btn">
                        Explore {element.name}
                      </button>
                    </Link>
                  </div>
                </div>
                <div
                  style={{ backgroundColor: "transparent" }}
                  className="card-body"
                >
                  <h3 className="card-text algo-name">{element.name}</h3>
                  <p className="interaction-hint">
                    Click & drag to pan • Scroll to zoom • Double-click to reset
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
export default Home;
