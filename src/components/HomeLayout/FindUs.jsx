import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h2 className="font-bold">Find Us on</h2>
      <div>
        <div className="join join-vertical w-full mt-2">
          <button className="btn justify-start bg-base-100 join-item"><FaFacebook/>Facebook</button>
          <button className="btn justify-start bg-base-100 join-item"><FaTwitter/>Twitter</button>
          <button className="btn justify-start bg-base-100 join-item"><FaInstagram/>Instagram</button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
