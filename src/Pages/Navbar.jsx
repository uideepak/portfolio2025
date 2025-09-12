import React from "react";
import { GiHamburgerMenu } from "react-icons/gi";

export default function Navbar({ setIsOpen }) {
  return (
    <div className=" lg:hidden navbar w-full flex justify-between items-center p-3">
      <div>
        <GiHamburgerMenu  onClick={() => setIsOpen(true) } />
      </div>
      <div className="text-center ">Deepak Singh</div>
      <div className="text-end">End</div>
    </div>
  );
}
