import Assessment from "@/component/assessment/Assessment";
import Footer from "@/component/footer/footer";
import { Header } from "@/component/header/header";
import React from "react";

export const metadata = {
  title: "Test & Assessment Platform | Celestix Technology",
  description:
    "End-to-end online assessment platform — question authoring and item banking, secure exam delivery, remote proctoring, IRT and CTT psychometrics, LMS integration and accessible candidate experience.",
};

function TestAndAssessmentPage() {
  return (
    <div>
      <Header />
      <Assessment />
      <Footer />
    </div>
  );
}

export default TestAndAssessmentPage;
