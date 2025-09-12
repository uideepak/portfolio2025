import React from "react";
import { Link } from "react-router-dom";
import user from "../assets/User/user2.webp";
import { FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";

function SideBar() {
  return (
    
    <div className="  w-full text-center p-5 flex flex-col justify-between">
      {/* Top content */}

      <div >
        <div className="py-5">
          <img src={user} alt="" className="rounded-full w-100" />
        </div>
        <span className="font-bold text-2xl">Deepak Singh</span>

        <ul className=" flex flex-col gap-3 py-4  overflow-y-auto min-h-full">
          <li>
            <Link to="/" className="hover:font-bold text-bold">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:font-bold">
              About
            </Link>
          </li>
          <li>
            <Link to="/project" className="hover:font-bold">
              Project
            </Link>
          </li>
          <li>
            <Link to="/cv" className="hover:font-bold">
              CV
            </Link>
          </li>

          <li>
            <Link to="/contact" className="hover:font-bold">
              Contact
            </Link>
          </li>
        </ul>
      </div>
      {/* bottom content */}
      <div className="  justify-around flex gap-5">
        <span>
          <a href="https://www.linkedin.com/in/deepak-singh-81758818a " target="_blank">

          <FaLinkedin className="size-7" />
          </a>
        </span>
        <span>
          <FaGithub className="size-7" />
        </span>
      </div>
    </div>
  );
}

export default SideBar;
