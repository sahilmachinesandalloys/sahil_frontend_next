import type { Metadata } from "next";
import { AppPreview } from "@/components/app/app-preview";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Sahil CNC app preview",
  description: "Try the planned iOS and Android navigation of the Sahil CNC app in your browser.",
  alternates: { canonical: routes.app },
};

export default function AppPage() {
  return <AppPreview />;
}
