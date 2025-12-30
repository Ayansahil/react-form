import React from "react";

const Card = (props) => {
  return (
    <div className="bg-zinc-900 flex flex-col justify-end text-white rounded-2xl overflow-hidden shadow-lg w-80 hover:scale-[1.02] transition-transform duration-200">
      {/* Image */}
      <div className="h-40 w-full object-cover object-center overflow-hidden">
        <img
          src={props.elem.imageURL}
          alt={name}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3">
        <h3 className="text-xl font-semibold">{props.elem.userName}</h3>

        <span className="text-sm text-teal-400 font-medium">
          {props.elem.userRole}
        </span>

        <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
          {props.elem.userDesc}
        </p>

        {/* Action */}
        <button
          onClick={() => {
            props.deleteHandler(props.idx);
          }}
          className="mt-3 bg-red-500 text-white py-2 rounded-xl
                     hover:bg-white hover:text-black transition-all duration-200
                     active:scale-95"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default Card;
