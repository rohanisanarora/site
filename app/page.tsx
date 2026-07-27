import CaseStudyList from "@/components/CaseStudyList";
import ConnectContent from "@/components/ConnectContent";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IntroGate from "@/components/IntroGate";
import MusicSection from "@/components/MusicSection";
import OverviewContent from "@/components/OverviewContent";
import { SiteProvider } from "@/components/SiteProvider";
import TrackSection from "@/components/TrackSection";
import { getCaseStudies, getTracks } from "@/lib/content";
import { SECTIONS } from "@/lib/sections";

export default async function Home() {
  const [growthStudies, productStudies, tracks] = await Promise.all([
    getCaseStudies(["growth", "ecom"]),
    getCaseStudies(["product"]),
    Promise.resolve(getTracks()),
  ]);

  const [overview, growth, product, music, connect] = SECTIONS;

  return (
    <SiteProvider>
      <IntroGate />
      <Header />
      <main>
        <Hero />
        <TrackSection id={overview.id} idx={overview.idx} tag={overview.tag} title={overview.h2}>
          <OverviewContent />
        </TrackSection>
        <TrackSection id={growth.id} idx={growth.idx} tag={growth.tag} title={growth.h2}>
          <CaseStudyList studies={growthStudies} />
        </TrackSection>
        <TrackSection id={product.id} idx={product.idx} tag={product.tag} title={product.h2}>
          <CaseStudyList studies={productStudies} />
        </TrackSection>
        <TrackSection id={music.id} idx={music.idx} tag={music.tag} title={music.h2}>
          <MusicSection tracks={tracks} />
        </TrackSection>
        <TrackSection id={connect.id} idx={connect.idx} tag={connect.tag} title={connect.h2}>
          <ConnectContent />
        </TrackSection>
      </main>
    </SiteProvider>
  );
}
