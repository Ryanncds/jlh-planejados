import type { Metadata } from "next";
import { NotFoundView } from "@/components/NotFoundView";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description:
    "O endereço acessado não foi encontrado. Explore os projetos sob medida da JLH Planejados em Campo Limpo Paulista, Jundiaí e região.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return <NotFoundView />;
}
