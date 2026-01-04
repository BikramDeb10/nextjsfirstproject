import React from "react";

const page = async ({ params }) => {
  const { city } = await params;
  return <div className="w-[50%] bg-emerald-900 h-screen">{city}</div>;
};

export default page;
