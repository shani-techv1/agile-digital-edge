import CallToAction from "@/components/CallToAction";
import GlobeDemo from "@/components/GlobeDemo";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import SelectedWork from "@/components/SelectedWork";
import ServicesPreview from "@/components/ServicesPreview";
import WhyChooseUs from "@/components/WhyChooseUs";
import HomeRescue from "@/components/rescue/HomeRescue";
import AgencyPartnership from "@/components/home/AgencyPartnership";
import EngagementModels from "@/components/home/EngagementModels";
import Testimonials from "@/components/home/Testimonials";
import FaqWithPanel from "@/components/graphics/FaqWithPanel";
import JsonLd from "@/components/seo/JsonLd";
import { homeFaqs } from "@/data/faqs";
import { marketLinks } from "@/data/site-pages";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, buildMetadata } from "@/lib/seo";
import { faqSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({ title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: "/" });

export default function Home() {
  return (
    <>
      <JsonLd
        data={[webPageSchema({ name: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: "/" }), faqSchema(homeFaqs)]}
      />
      <Hero />
      <ServicesPreview />
      <HomeRescue />
      <AgencyPartnership markets={marketLinks} />
      <SelectedWork />
      <Testimonials />
      <EngagementModels />
      <WhyChooseUs />
      <Process />
      <section className="container mx-auto px-6 py-20 md:py-24">
        <h2 className="mb-10 text-3xl font-bold text-white md:text-5xl">Common Questions</h2>
        <FaqWithPanel faqs={homeFaqs} defaultOpen={0} location="home_faq" />
      </section>
      <GlobeDemo />
      <CallToAction />
    </>
  );
}
