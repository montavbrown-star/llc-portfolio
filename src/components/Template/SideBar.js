import React from 'react';
import { Link } from 'react-router-dom';

const { PUBLIC_URL } = process.env; // set automatically from package.json:homepage

const SideBar = () => (
  <section id="sidebar">
    <section id="intro">
      <Link to="/" className="logo">
        <img src={`${PUBLIC_URL}/images/me.png`} alt="" />
      </Link>
      <header>
        <h2>CodePilot Labs</h2>
        <p>
          <a href="mailto:teyawebb@codepilotlabs.com">teyawebb@codepilotlabs.com</a>
        </p>
      </header>
    </section>
    <section className="blurb">
      <h2>About</h2>
      <p>
        Our company is a small team of experienced software engineers
        specializing in building AI-powered software solutions
        for clients in the logistics and warehousing industries.
        We work closely with businesses to develop custom tools that
        optimize operations, improve efficiency, and automate key workflows.
        Our services include AI integration,
        backend system development, and data-driven applications tailored
        to industry-specific needs.
      </p>
      <ul className="actions">
        <li>
          {!window.location.pathname.includes('/resume') ? (
            <Link to="/resume" className="button">
              Learn More
            </Link>
          ) : (
            <Link to="/about" className="button">
              About Me
            </Link>
          )}
        </li>
      </ul>
    </section>
  </section>
);

export default SideBar;
