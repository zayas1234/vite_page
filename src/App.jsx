import { CardsContainer } from "./components/cards-container";
import { Hero } from "./components/hero";

function App() {
  return (
    <main className="font-poppins flex justify-center text-black">
      <section className="justify-center w-[296px] my-[80px] xl:w-[1100px] ">
        <Hero />
        <CardsContainer />
      </section>
    </main>
  );
}

export default App;
