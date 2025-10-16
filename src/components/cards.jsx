export const Cards = ({ titulo, descripcion, img }) => {
  return (
    <div
      className=" shadow-[0_15px_30px_-11px_rgba(0,0,0,0.25)] rounded-sm p-6 h-[222px]
    relative  overflow-hidden xl:max-w-[350px]"
    >
      <div className="bg-amber-300 h-[5px] w-full absolute top-0 left-0 "></div>
      <h1 className="font-semibold text-[1.25ren]">{titulo}</h1>
      <p className="text-blue-600 text-[.8125ren]">{descripcion}</p>
      <img
        className="absolute botton-[24px] right-[24px]"
        src={img}
        alt="icon"
        style={{ height: "auto", width: 90 }}
      />
    </div>
  );
};
