import { PavimentosCTA } from "./components/PavimentosCTA";
import { PavimentosGrid } from "./components/PavimentosGrid";
import { PavimentosHero } from "./components/PavimentosHero";
import { PavimentosInfo } from "./components/PavimentosInfo";
import "../../index.css";

export const PavimentosPage = () => {
  return (
    <>
      <PavimentosHero />
      <PavimentosGrid />
      <PavimentosInfo />
      <PavimentosCTA />
    </>
  );
};
