import GuideStep from "@/components/GuideStep";
import GuideNavigation from "@/components/GuideNavigation";
import ProgressBar from "@/components/ProgressBar";
import NavigationOverview from "@/components/NavigationOverview";

export const metadata = {
  title: "DroneAid Assembly Guide",
  description: "Step-by-step guide to assemble your DroneAid drone",
};

export default function Page() {
  return (
    <>
      <ProgressBar />
      <GuideStep />
      <GuideNavigation />
      <NavigationOverview />
    </>
  );
}
