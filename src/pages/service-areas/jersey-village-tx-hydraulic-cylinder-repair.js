// Jersey Village TX — industrial city surrounded by Houston, US-290 & Beltway 8 corridor.
import ServiceAreaPageTemplate from "../../components/ServiceAreaPageTemplate";
import heroImg from "./img/houston_hero_img.webp";

export default function JerseyVillageServicePage() {
  return (
    <ServiceAreaPageTemplate
      seoTitle="Hydraulic Cylinder Repair in Jersey Village, TX | Vetech Hydraulics"
      seoDescription="Hydraulic cylinder repair for industrial, fleet & construction equipment in Jersey Village TX near US-290 & Beltway 8. Veteran-owned. Call (936) 344-1436."
      seoKeywords="hydraulic cylinder repair Jersey Village TX, hydraulic repair Jersey Village Texas, hydraulic cylinder repacking Jersey Village, industrial hydraulic repair Jersey Village TX, fleet hydraulic repair US-290 Houston"
      canonicalSlug="jersey-village-tx-hydraulic-cylinder-repair"
      heroImg={heroImg}
      heroAlt="Industrial equipment in Jersey Village TX near US-290"
      cityName="Jersey Village"
      stateAbbr="TX"
      heroHeadline="Hydraulic Cylinder Repair in Jersey Village, Texas"
      heroParagraph="Vetech Hydraulics serves Jersey Village and the US-290 / Beltway 8 industrial corridor with hydraulic cylinder repair, repacking, and pressure-tested rebuilds. Industrial fleets, construction equipment, and commercial operations — veteran-owned, with pickup and delivery available."
      bodyParagraph1="Jersey Village is a dense industrial and logistics hub completely surrounded by Houston at the intersection of US-290 and Beltway 8. Warehouses, fleet yards, trucking operations, and manufacturing facilities operate heavy hydraulic equipment year-round in this corridor. When a cylinder fails, there's no room for extended downtime — route schedules, job sites, and production lines depend on equipment being back in service fast."
      bodyParagraph2="We're in Magnolia — roughly 35 minutes northwest via US-290. We offer pickup and delivery for Jersey Village fleet operators and industrial customers who can't pull a truck or machine off a schedule. Drop-offs are always welcome during business hours, Monday through Friday."
      equipmentSubtitle="Industrial fleets, logistics equipment, and construction machinery along the US-290 corridor."
      equipmentCards={[
        {
          title: "Fleet Trucks & Commercial Vehicles",
          text: "Refuse trucks, dump trailers, utility trucks, and commercial work vehicles operating in the Jersey Village industrial corridor. We rebuild telescopic hoist cylinders, packer cylinders, and tailgate cylinders with full pressure testing before return.",
        },
        {
          title: "Warehousing & Logistics Equipment",
          text: "Forklifts, dock levelers, container handlers, and material-handling equipment at Jersey Village distribution centers and logistics yards. Hydraulic cylinder repair keeps material flow moving and reduces costly equipment downtime.",
        },
        {
          title: "Construction & Land Development",
          text: "Active commercial and residential development along the US-290 and Beltway 8 corridor keeps excavators, loaders, and cranes running hard. We repair boom, arm, bucket, and blade cylinders for contractors working Harris County projects.",
        },
        {
          title: "Industrial & Manufacturing Equipment",
          text: "Manufacturing facilities and industrial operations in Jersey Village run hydraulic presses, clamps, lifts, and automation components. We service industrial cylinders with the same precision and pressure testing we apply to heavy construction iron.",
        },
      ]}
      servicesList={[
        "Cylinder Repacking & Seal Replacement",
        "Rod Polishing & Reconditioning",
        "Weld Repair — Mounts, Eyes & Barrel Ends",
        "Full Cylinder Teardown & Rebuild",
        "Telescopic Cylinder Repair",
        "Bench Pressure Testing",
        "Pickup & Delivery — Jersey Village & US-290 Corridor",
        "Photo Estimates — Text a Picture for a Same-Day Quote",
      ]}
      faqHeading="Questions from Jersey Village Equipment Operators"
      faqItems={[
        {
          q: "How far is your shop from Jersey Village?",
          a: "We're in Magnolia — about 35 minutes northwest via US-290. We offer pickup and delivery for Jersey Village fleet and industrial customers on a scheduled basis. Drop-offs are welcome at our shop during business hours, Monday through Friday.",
        },
        {
          q: "Can you handle high-volume fleet cylinder repairs?",
          a: "Yes. We work with commercial fleet operators and prioritize turnaround so vehicles stay on route. If you have multiple cylinders to repair, contact us ahead of time so we can schedule shop capacity and minimize your fleet downtime.",
        },
        {
          q: "Do you repair industrial hydraulic cylinders, not just construction equipment?",
          a: "Yes. We repair cylinders from manufacturing, logistics, material handling, and industrial automation equipment in addition to construction and fleet equipment. If it's a hydraulic cylinder, we can inspect, quote, and rebuild it.",
        },
        {
          q: "What's the fastest way to get a quote?",
          a: "Text a photo of the cylinder — front, side, and the damaged area — plus the bore size and what equipment it came off of to (936) 344-1436. We typically send a ballpark estimate the same business day.",
        },
      ]}
      cityLat={29.8869}
      cityLng={-95.5620}
    />
  );
}
