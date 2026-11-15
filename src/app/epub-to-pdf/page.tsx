import EpubToPdf from "@/component/epubtopdf/EpubToPdf";
import Footer from "@/component/footer/footer";
import { Header } from "@/component/header/header";
import React from "react";

export const metadata = {
  title: "EPUB to PDF | Celestix Technology",
  description:
    "Digital publishing and accessibility services — EPUB to print-ready PDF conversion, EPUB 3.0, WCAG accessibility audits, alt text writing and rights & permissions management.",
};

function EpubToPdfPage() {
  return (
    <div>
      <Header />
      <EpubToPdf />
      <Footer />
    </div>
  );
}

export default EpubToPdfPage;
