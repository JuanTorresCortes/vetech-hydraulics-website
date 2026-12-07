// Willowbrook TX — SH-249 commercial hub, dense contractor and fleet activity northwest Houston.
import ServiceAreaPageTemplate from "../../components/ServiceAreaPageTemplate";
import heroImg from "./img/spring_hero_img.webp";

export default function WillowbrookServicePage() {
  return (
    <ServiceAreaPageTemplate
      seoTitle="Hydraulic Cylinder Repair in Willowbrook, TX | Vetech Hydraulics"
      seoDescription="Hydraulic cylinder repair for construction, fleet & commercial equipment in Willowbrook TX along SH-249 northwest of Houston. Veteran-owned. Call (936) 344-1436."
      seoKeywords="hydraulic cylinder repair Willowbrook TX, hydraulic repair Willowbrook Texas, hydraulic cylinder repacking Willowbrook, construction hydraulic repair northwest Houston, fleet hydraulic repair SH-249 Willowbrook"
      canonicalSlug="willowbrook-tx-hydraulic-cylinder-repair"
      heroImg={heroImg}
      heroAlt="Construction and fleet equipment in Willowbrook TX northwest Houston"
      cityName="Willowbrook"
      stateAbbr="TX"
      heroHeadline="Hydraulic Cylinder Repair in Willowbrook, Texas"
      heroParagraph="Vetech Hydraulics serves Willowbrook and northwest Houston's SH-249 corridor with hydraulic cylinder repair, repacking, and pressure-tested rebuilds. Construction, fleet, and commercial equipment — veteran-owned, with pickup and delivery available from our Magnolia shop."
      bodyParagraph1="Willowbrook is one of northwest Houston's busiest commercial and residential corridors. Flanked by SH-249 and FM 1960, the area supports dense contractor activity — commercial construction, infrastructure work, landscaping, and fleet operations serving both the Willowbrook community and surrounding neighborhoods. Equipment running in this corridor works hard in Texas heat, and hydraulic cylinder failures happen on tight production schedules."
      bodyParagraph2="We're located in Magnolia, about 30 minutes north via SH-249. We offer pickup and delivery for Willowbrook-area operators so equipment doesn't have to sit while waiting for transport. Drop-offs are welcome at our shop Monday through Friday. Text a photo and cylinder details for a fast same-day estimate."
      equipmentSubtitle="Construction, landscaping, fleet, and commercial equipment across the Willowbrook corridor."
      equipmentCards={[
        {
          title: "Construction & Commercial Development",
          text: "Commercial and mixed-use construction across Willowbrook keeps excavators, loaders, cranes, and compact equipment working daily. We repair boom, arm, bucket, and attachment cylinders for contractors on active north Houston job sites.",
        },
        {
          title: "Landscaping & Site Contractors",
          text: "Landscaping and site-work contractors serving Willowbrook's dense commercial and residential base run loaders, excavators, and hydraulic attachments year-round. We repair cylinders on equipment that works through the full Texas growing season.",
        },
        {
          title: "Commercial Fleets & Utility Trucks",
          text: "Utility trucks, aerial lifts, boom trucks, and service vehicles operating across the Willowbrook corridor need reliable cylinder repair with fast turnaround. We work with fleet managers to minimize scheduled downtime.",
        },
        {
          title: "Dump Trucks & Haulers",
          text: "Material and debris hauling across northwest Houston job sites puts heavy daily cycles on telescopic hoist cylinders. We rebuild multi-stage cylinders with correct seal kits for each stage and full pressure testing before the truck goes back to work.",
        },
      ]}
      servicesList={[
        "Cylinder Repacking & Seal Replacement",
        "Rod Polishing & Reconditioning",
        "Weld Repair — Mounts, Eyes & Barrel Ends",
        "Full Cylinder Teardown & Rebuild",
        "Telescopic Cylinder Repair",
        "Bench Pressure Testing",
        "Pickup & Delivery — Willowbrook & Northwest Houston",
        "Photo Estimates — Text a Picture for a Same-Day Quote",
      ]}
      faqHeading="Questions from Willowbrook Equipment Operators"
      faqItems={[
        {
          q: "How far is your shop from Willowbrook?",
          a: "We're in Magnolia — about 30 minutes north of Willowbrook via SH-249. Drop-offs are welcome during business hours. We offer pickup and delivery for operators in the Willowbrook corridor who can't transport equipment themselves.",
        },
        {
          q: "Can you handle repairs quickly for contractors on active job sites?",
          a: "Yes. We prioritize turnaround for contractors who have equipment sitting idle. Text a photo for a same-day estimate, then drop off or schedule pickup — most standard repacks and rebuilds turn around within 24 to 72 hours depending on parts.",
        },
        {
          q: "Do you repair cylinders from landscaping and site-work equipment?",
          a: "Yes. Loader arms, excavator attachments, grader blades, and hydraulic landscaping equipment are all within our repair capability. We reseal, polish, and rebuild cylinders regardless of equipment brand or model.",
        },
        {
          q: "What's the best way to get a quote for a Willowbrook-area repair?",
          a: "Text a photo of the cylinder to (936) 344-1436 along with the bore size and what equipment it came off of. We'll reply with a ballpark estimate the same business day so you know what to expect before transporting the cylinder.",
        },
      ]}
      cityLat={29.9949}
      cityLng={-95.5531}
    />
  );
}
