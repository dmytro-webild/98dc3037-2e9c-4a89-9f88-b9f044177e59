import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import ServicesFieldCards from "@/components/sections/features/ServicesFieldCards";
import PricingReadoutPlans from "@/components/sections/pricing/PricingReadoutPlans";
import ProcessGrowSteps from "@/components/sections/features/ProcessGrowSteps";
import MetricsParticleField from "@/components/sections/metrics/MetricsParticleField";
import TestimonialCaseSlider from "@/components/sections/testimonial/TestimonialCaseSlider";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="Jonesboro, AR"
        brand="Bigfoot Mowing"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="A cleaner yard starts here."
          description="Lawn mowing, weed eating, and junk removal across Jonesboro and surrounding areas."
          primaryButton={{
            text: "Call Now",
            href: "tel:+18709269342"
          }}
          readoutValue={72401}
          readoutUnit="AR"
          readoutCaption="Jonesboro and surrounding areas"
          scrollHint="Scroll to discover"
          introDelay={1.4}
        />
      </div>

      <div id="services" data-webild-section="ServicesFieldCards" data-webild-section-id="ServicesFieldCards-1" data-section="services">
        <ServicesFieldCards
          tag="Our Services"
          title="Professional Lawn & Yard Care"
          items={[
            {
              label: "Mowing Service",
              title: "Scheduled Lawn Mowing",
              imageSrc: "https://img.b2bpic.net/free-photo/man-cutting-grass-with-lawn-mover-back-yard-male-black-apron_1157-41438.jpg",
              imageAlt: "Man cutting grass with lawn mover in the back yard. Male in a black apron.",
              description: "Reliable grass cutting and edging to keep your residential lawn neat and healthy all season."
            },
            {
              label: "Trimming Service",
              title: "Precision Weed Eating",
              imageSrc: "https://img.b2bpic.net/free-photo/gardening-concept-with-female-hands_23-2148127973.jpg",
              imageAlt: "Gardener trimming lawn edges with a weed trimmer",
              description: "Clean line trimming around fences, flower beds, and hard-to-reach areas for sharp borders."
            },
            {
              label: "Hauling Service",
              title: "Junk Removal & Hauling",
              imageSrc: "https://img.b2bpic.net/free-photo/man-wearing-orange-gloves-collecting-garbage-black-bag_1150-23971.jpg",
              imageAlt: "A man wearing orange gloves collecting garbage in a black bag.",
              description: "Efficient clearing and hauling of unwanted yard waste, branches, and clutter from your property."
            },
            {
              label: "Full Maintenance",
              title: "Complete Property Care",
              imageSrc: "https://img.b2bpic.net/free-photo/people-helping-neighbors-with-grass-lawn_23-2149139745.jpg",
              imageAlt: "People helping neighbors with grass lawn",
              description: "Thorough outdoor cleanups combining mowing, trimming, and debris clearing for a refreshed yard."
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingReadoutPlans" data-webild-section-id="PricingReadoutPlans-1" data-section="pricing">
        <PricingReadoutPlans
          tag="Service Options"
          title="Clear Estimates for Every Property"
          items={[
            {
              name: "Lawn Mowing",
              price: "Quote",
              period: "per job",
              description: "Regular turf cutting and edge trimming for residential yards.",
              features: [
                "Precision mowing",
                "Edging along walkways",
                "Blowing grass clippings"
              ],
              button: {
                text: "Request Quote",
                href: "#contact"
              }
            },
            {
              name: "Weed Eating",
              price: "Quote",
              period: "per job",
              description: "Detailed string trimming around fences, trees, and borders.",
              features: [
                "Fence line trimming",
                "Obstacle detailing",
                "Clean edge finish"
              ],
              button: {
                text: "Request Quote",
                href: "#contact"
              }
            },
            {
              name: "Junk Removal",
              price: "Quote",
              period: "per job",
              description: "Hauling unwanted yard debris, trash, and outdoor waste.",
              features: [
                "Debris cleanout",
                "Outdoor waste hauling",
                "Property clearing"
              ],
              button: {
                text: "Request Quote",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessGrowSteps" data-webild-section-id="ProcessGrowSteps-1" data-section="process">
        <ProcessGrowSteps
          title="Three steps to a tidy property"
          items={[
            {
              title: "Contact us by phone or email to describe your yard needs"
            },
            {
              title: "We handle the lawn mowing, weed eating, or yard hauling"
            },
            {
              title: "Relax and enjoy your clean, tidy outdoor space"
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsParticleField" data-webild-section-id="MetricsParticleField-1" data-section="metrics">
        <MetricsParticleField
          label="Service Coverage"
          title="Serving Jonesboro and surrounding areas"
          items={[
            {
              value: 100,
              suffix: "%",
              label: "Local Jonesboro focus"
            },
            {
              value: 3,
              label: "Core yard services"
            },
            {
              value: 1,
              label: "Dedicated local team"
            },
            {
              value: 100,
              suffix: "%",
              label: "Neighborhood coverage"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCaseSlider" data-webild-section-id="TestimonialCaseSlider-1" data-section="testimonial">
        <TestimonialCaseSlider
          tag="Recent Work"
          title="Yard care and property cleanup work performed across Jonesboro"
          items={[
            {
              quote: "Regular turf mowing and sharp edge trimming for clean residential property maintenance.",
              name: "Residential Yard Care",
              role: "Jonesboro, AR",
              label: "Lawn Mowing",
              imageSrc: "https://img.b2bpic.net/free-photo/serrated-metal-rake-garden-cleaning_169016-10696.jpg",
              imageAlt: "Serrated metal rake for garden cleaning",
              href: "#services"
            },
            {
              quote: "Detailed weed eating along fences, walkways, and garden beds for a clean border finish.",
              name: "Fence & Border Trimming",
              role: "Jonesboro, AR",
              label: "Weed Eating",
              imageSrc: "https://img.b2bpic.net/free-photo/professional-male-landscaper-trimming-thuja-tree-with-hedge-trimmer-summer-side-view-male_7502-10143.jpg",
              imageAlt: "Professional male landscaper trimming thuja tree with hedge trimmer in summer side view of male",
              href: "#services"
            },
            {
              quote: "Yard debris removal and hauling to clear overgrown unwanted clutter from private land.",
              name: "Property Junk Removal",
              role: "Jonesboro, AR",
              label: "Junk Removal",
              imageSrc: "https://img.b2bpic.net/free-photo/girl-collects-garbage-garbage-bags-park_1157-26998.jpg",
              imageAlt: "Girl collects garbage in garbage bags in park",
              href: "#services"
            },
            {
              quote: "Full property maintenance combining lawn cutting, edge weed trimming, and leaf cleanup.",
              name: "Full Yard Maintenance",
              role: "Surrounding Areas, AR",
              label: "Lawn Care",
              imageSrc: "https://img.b2bpic.net/free-photo/man-servant-caring-garden_23-2149530843.jpg",
              imageAlt: "Man servant caring for the garden",
              href: "#services"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Request Yard Service Demo"
          submitText="Submit Request"
          successText="Demo form only. Please call or email us directly."
          readout="Jonesboro, AR 72401"
        />
      </div>
    </>
  );
}
