import Breadcrumb from "@/components/Common/Breadcrumb";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products | Atmospheric Convection and Dynamics Group",
  description:
    "Datasets, Codes and products by the lab",
};

const projectCards = [
  {
    title: "Monsoon Atlas",
    investigators: "(PI: Akshaya Nikumbh)",
    funding: "Funded by Green Energy and Sustainability Hub, IITB",
    link: "https://https://www.monsoonatlas.com/",
  },
];


export default function ProjectsPage() {
  return (
    <main>
      <Breadcrumb pageName="Products" />
      <section className="min-h-[50vh] bg-emerald-50 pb-12 pt-10 dark:bg-dark lg:pb-[70px] lg:pt-[50px]">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {projectCards.map((proj, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-200 bg-white px-6 py-6 shadow-md transition-shadow hover:shadow-lg dark:border-gray-800 dark:bg-dark"
              >
                <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                  {proj.title}
                </h2>
                <div className="mb-2 text-[15px] font-medium text-gray-600 dark:text-gray-200">
                  {proj.investigators}
                </div>
                <div className="text-sm font-semibold text-primary dark:text-yellow-200">
                  {proj.funding}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
