import Breadcrumb from "@/components/Common/Breadcrumb";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products | Atmospheric Convection and Dynamics Group",
  description:
    "Datasets, code and products from the lab",
};

const projectCards: {
  title: string;
  funding: string;
  link?: string;
  linkLabel?: string;
}[] = [
  {
    title: "Monsoon Atlas",
    funding: "Funded by Green Energy and Sustainability Hub, IITB",
    link: "https://www.monsoonatlas.com/",
  },
  {
    title: "MAITRI",
    funding: "Funded by MOES, India under the project MAITRI",
    link: "https://github.com/sagarmaske26/MAITRI",
  },
  {
    title: "3D tracking of extreme precipitation events",
    funding: "Funded by ANRF, DST",
    link: "https://github.com/Divyansh-yecho/ERE_Tracking/tree/main",
    linkLabel: "View code on GitHub",
  },
];


export default function ProductsPage() {
  return (
    <main>
      <Breadcrumb pageName="Products"/>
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
                <div className="text-sm font-semibold text-primary dark:text-yellow-200">
                  {proj.funding}
                </div>
                {proj.link && (
                  <Link
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm font-medium text-primary underline hover:text-primary/80"
                  >
                    {proj.linkLabel ?? `Visit ${proj.title}`} &rarr;
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
