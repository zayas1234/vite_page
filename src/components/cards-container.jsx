import { Cards } from "./cards";

export const CardsContainer = () => {
  const informacion = [
    {
      id: 1,
      titulo: "SOY UN CHICO DE 22 AñOS ",
      descripcion:
        "Naci en San fernando de Apure,y estudie en el colegio Sagrada Familia",
      img: "/gato/adorable-gatito-blanco-y-negro-con-pared-monocromatica-detras-de-ella.jpg",
    },
    {
      id: 2,
      titulo: "TRABAJO EN LA GOBERNACION DE SAN FERNANDO DE APURE",
      descripcion: "Tengo ya 2 años de experiencia en el trabajo",
      img: "/gato/cerrar-lindo-gato-en-el-interior.jpg",
    },
    {
      id: 3,
      titulo: "MIS HOBBIES",
      descripcion:
        "Me gustan los videojuegos la música y desde hace un tiempo el gym , este ultimo ya se volvio rutina ",
      img: "/gato/gatito-con-pared-monocromatica-detras-de-ella (1).jpg",
    },
    {
      id: 4,
      titulo: "QUE ESPERO EN EL FURTURO",
      descripcion:
        "Espero graduarme y ser un excelente ingeniero y implementar ese concimiento para ser un mejor ingeniero",
      img: "/gato/lindo-gato-de-bengala-mirando-hacia-arriba.jpg",
    },
  ];

  return (
    <section className="flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-[35px]">
      <Cards {...informacion[0]} />
      <div className="flex flex-col gap-6 gap-[35px]">
        <Cards {...informacion[1]} />
        <Cards {...informacion[2]} />
      </div>
      <Cards {...informacion[3]} />
    </section>
  );
};
