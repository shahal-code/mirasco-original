"use client";

import MainLayout from "../layouts/MainLayout";
import WorksShowcase from "../components/WorksShowcase";

const Portfolio = () => {
  return (
    <MainLayout>
      <div className="pt-20 py-20">
        <WorksShowcase />
      </div>
    </MainLayout>
  );
};

export default Portfolio;
