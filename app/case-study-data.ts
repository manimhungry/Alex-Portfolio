import type { CaseStudyData } from "./case-study";

export const caseStudies: CaseStudyData[] = [
  {
    "id": "nordson",
    "eyebrow": "Wang Lab · UC San Diego · 2026",
    "title": "Automated Dispensing System",
    "lead": "Designed keyed fixtures, calibrated 5 µL dispensing and programmed an automated, machine-vision-corrected workflow.",
    "tags": [
      "Mechanical design",
      "Robotics",
      "Machine vision",
      "Calibration"
    ],
    "hero": {
      "title": "Automated dispensing setup",
      "src": "/setup.jpg",
      "caption": "Nordson robot, controller and custom tray."
    },
    "metrics": [
      [
        "25×",
        "Manual dispensing rate"
      ],
      [
        "5 µL",
        "Target dispense volume"
      ],
      [
        "100 / 6 min",
        "Validated positions / run time"
      ],
      [
        "240",
        "Largest fixture design"
      ]
    ],
    "summaryTitle": "From manual dispensing to automation",
    "bullets": [
      "Owned fixture design, robot setup, calibration and testing. Programmed indexed motion and corrected camera-to-syringe offsets using Nordson Find Mark.",
      "Automated 100 positions in six minutes versus 20 positions in 30 minutes manually.",
      "Scaled a 10-slot fixture to larger trays; measured the physical baseplate and corrected reference CAD. Keyed mounts prevent backward loading.",
      "Iterated surface preparation, Z-height and pressure after visible row failures. Later fixture designs reached 170 and 240 positions."
    ],
    "featured": {
      "title": "Automated 100-position run",
      "src": "/nordson-100-dispense.mp4",
      "caption": "Hands-free dispensing across the tray.",
      "kind": "video",
      "poster": "/setup.jpg"
    },
    "gallery": [
      {
        "title": "Pressure calibration and interpolation",
        "kind": "calibration",
        "id": "calibration",
        "caption": "24 kPa → 2.9 µL; 48 kPa → 4.6 µL; 54 kPa → 5.3 µL. Interpolated 5 µL at ~51.4 kPa with a 0.05 s dispense time. Water mass converted to approximate volume."
      },
      {
        "title": "Reference CAD: 40 mm spacing",
        "src": "/cad-reference-40mm.png",
        "caption": "The reference hole pattern did not match the physical plate.",
        "id": "cad-reality"
      },
      {
        "title": "Physical plate: 38 mm spacing",
        "src": "/real-plate-38mm.png",
        "caption": "Measured the actual hardware to establish the fixture datums."
      },
      {
        "title": "Corrected CAD sketch",
        "src": "/corrected-plate-38mm-sketch.png",
        "caption": "Rebuilt the hole pattern using the measured 38 mm spacing."
      },
      {
        "title": "Fixture layout",
        "src": "/corrected-plate-cad.png",
        "caption": "Matched the tray to the physical hole pattern.",
        "id": "fixture"
      },
      {
        "title": "Prong-style locking",
        "src": "/prong-lock-cad.png",
        "caption": "Reduced placement and orientation ambiguity."
      },
      {
        "title": "Attempt 1: visible failures",
        "src": "/dispense-attempt-1-failures.png",
        "caption": "Initial row failures motivated surface prep and setup changes.",
        "id": "testing"
      },
      {
        "title": "Attempt 2: no visible failures",
        "src": "/dispense-attempt-2-success.png",
        "caption": "After cleaning and adjusting Z-height and pressure (52 kPa). The recorded Z-height was 82.5; units were not specified."
      },
      {
        "title": "Droplet formation",
        "src": "/IMG_6773.mp4",
        "caption": "Slow-motion dispensing footage.",
        "kind": "video",
        "poster": "/dispense-closeup.jpg"
      },
      {
        "title": "Envelope-limited tray redesign",
        "src": "/tray-178-cad.png",
        "caption": "An earlier 261-slot concept exceeded usable travel; the revised 178-slot tray fit the setup. This is an earlier iteration, not the final capacity.",
        "id": "scale"
      },
      {
        "title": "Print shrinkage compensation",
        "src": "/tray-178-printed-shrinkage-gap.png",
        "caption": "CAD: 354.25 mm; print: 351.13 mm; shortfall: 3.12 mm. XY scale factor = 354.25 / 351.13 = 1.0089 (100.89%).",
        "id": "shrinkage"
      }
    ],
    "status": "100 positions were demonstrated in six minutes. Later 170- and 240-position fixture designs are design capacities, not confirmed full-tray validation results."
  },
  {
    "id": "direct-drive-turret",
    "eyebrow": "Triton Robotics · 2024–2026",
    "title": "Direct-Drive Turret Redesign",
    "lead": "Replaced a belt-driven turret with a direct-drive architecture while improving access for servicing.",
    "tags": [
      "SOLIDWORKS",
      "Waterjet",
      "3D printing",
      "Serviceability"
    ],
    "hero": {
      "title": "Direct-drive assembly",
      "src": "/direct-drive-assembly.png",
      "caption": "Motor, bearing stack and slip-ring integration."
    },
    "metrics": [
      [
        "2:1 → 1:1",
        "Drive ratio"
      ],
      [
        "15 → 9 min",
        "Service time"
      ],
      [
        "~40%",
        "Service time reduction"
      ],
      [
        "7",
        "Designed components"
      ]
    ],
    "summaryTitle": "From belt drive to direct drive",
    "bullets": [
      "Primary CAD owner for the mounting geometry, bearing stack and slip-ring clearance.",
      "Packaged the motor, bearings and slip-ring path without sacrificing service access.",
      "Designed and prototyped seven components and integrated the subsystem with the chassis; service time fell from 15 to 9 minutes."
    ],
    "featured": {
      "title": "Integrated robot",
      "src": "/integrated-robot.png",
      "caption": "Turret installed on the robot platform."
    },
    "gallery": [
      {
        "title": "Original turret architecture",
        "src": "/turret-overview.png",
        "caption": "Original turret overview CAD."
      },
      {
        "title": "Direct-drive assembly",
        "src": "/direct-drive-assembly.png",
        "caption": "Revised assembly showing the direct-drive layout."
      }
    ],
    "status": "Converted to 1:1 drive; service time decreased from 15 to 9 minutes."
  },
  {
    "id": "onboarding-aircraft",
    "eyebrow": "Triton UAS · 2024",
    "title": "V-Tail Onboarding Aircraft",
    "lead": "Led mechanical layout, rapid fabrication and flight integration for a V-tail UAV.",
    "tags": [
      "Aircraft design",
      "CAD",
      "Rapid fabrication",
      "Flight test"
    ],
    "hero": {
      "title": "Aircraft CAD layout",
      "src": "/CAD.png",
      "caption": "V-tail aircraft design and packaging."
    },
    "metrics": [
      [
        "~1 week",
        "Build duration"
      ],
      [
        "~40 sec",
        "Shakedown flight"
      ],
      [
        "Lead",
        "Mechanical role"
      ]
    ],
    "summaryTitle": "From CAD to flight test",
    "bullets": [
      "Led CAD layout, packaging, fabrication and V-tail integration.",
      "Worked within a rapid build schedule while preparing for a controlled flight test.",
      "Completed a shakedown flight and documented stability and integration issues."
    ],
    "featured": {
      "title": "Shakedown flight",
      "src": "/Test.mp4",
      "caption": "Recorded flight test.",
      "kind": "video",
      "poster": "/Side.png"
    },
    "gallery": [
      {
        "title": "Aircraft CAD",
        "src": "/CAD.png",
        "caption": "Mechanical layout and V-tail geometry."
      },
      {
        "title": "Fabricated airframe",
        "src": "/Side.png",
        "caption": "Side view of the built aircraft."
      }
    ],
    "status": "Rapid build and shakedown flight complete. Stability and integration issues were documented."
  },
  {
    "id": "ball-retrieval-robot",
    "eyebrow": "UC San Diego · Class competition",
    "title": "Timed Ball Retrieval Robot",
    "lead": "Designed drivetrain and lift mechanisms for a timed ball retrieval competition.",
    "tags": [
      "Fusion 360",
      "Mechanisms",
      "Laser cutting",
      "Testing"
    ],
    "hero": {
      "title": "Robot CAD assembly",
      "src": "/CADR.png",
      "caption": "Drivetrain and retrieval mechanism."
    },
    "metrics": [
      [
        "20 / 15 s",
        "Balls at peak / time"
      ],
      [
        "~8/10",
        "Successful runs"
      ],
      [
        "6 / 12",
        "Competition placement"
      ],
      [
        "60 s",
        "Competition window"
      ]
    ],
    "summaryTitle": "From mechanism design to competition",
    "bullets": [
      "Designed the drivetrain and lift, fabricated parts and tuned competition runs.",
      "Worked on repeatability of intake and lift under the timed competition constraint.",
      "Peak retrieval reached 20 balls in 15 seconds; the team placed sixth of twelve."
    ],
    "featured": {
      "title": "Robot test run",
      "src": "/Action.mp4",
      "caption": "Recorded retrieval sequence.",
      "kind": "video",
      "poster": "/Field.png"
    },
    "gallery": [
      {
        "title": "Mechanical assembly",
        "src": "/CADR.png",
        "caption": "CAD of the retrieval robot."
      },
      {
        "title": "Competition field",
        "src": "/Field.png",
        "caption": "Physical competition environment."
      }
    ],
    "status": "Built and tested for competition; peak performance and approximate run reliability are reported separately."
  },
  {
    "id": "leica",
    "eyebrow": "Leica Biosystems (Danaher) · Jun–Sep 2025",
    "title": "Scanner Hardware Engineering",
    "lead": "Hardware engineering internship spanning CS2 CAD/BOM recovery, manufacturing drawings, verification and production hardware support.",
    "tags": [
      "SOLIDWORKS PDM",
      "GD&T",
      "V&V",
      "Manufacturing"
    ],
    "hero": {
      "title": "CS2 scanner CAD",
      "src": "/leica-cs2-cad.png",
      "caption": "Recovered scanner assembly model."
    },
    "metrics": [
      [
        "25% → 95%",
        "CS2 BOM agreement"
      ],
      [
        "~100",
        "CAD issues corrected"
      ],
      [
        "15+",
        "Builds / teardowns"
      ],
      [
        "5",
        "V&V procedures"
      ]
    ],
    "summaryTitle": "From legacy CAD to production hardware",
    "bullets": [
      "Reconciled CS2 scanner hardware with its CAD and BOM in SOLIDWORKS PDM, resolving broken mates and rebuilding assembly structure.",
      "Added current hardware and removed obsolete components; BOM agreement improved from 15/60 to 57/60.",
      "Checked fit, clearance and revisions and flagged discrepancies for engineering review.",
      "Created and updated drawings under engineering review; autocollimator drawings were later used for manufacturing."
    ],
    "featured": {
      "title": "Physical scanner comparison",
      "src": "/leica-front-comparison.png",
      "caption": "Compared CAD against as-built hardware."
    },
    "gallery": [
      {
        "title": "CAD recovery",
        "src": "/leica-cad-errors.png",
        "caption": "Resolved legacy mate and reference errors; about 100 CAD issues corrected.",
        "id": "cs2-cad-recovery"
      },
      {
        "title": "BOM recovery",
        "src": "/leica-cs2-cad.png",
        "caption": "Reconciled the CS2 BOM with current hardware, from 15/60 to 57/60.",
        "id": "cs2-bom-recovery"
      },
      {
        "title": "Hardware checks",
        "src": "/leica-front-comparison.png",
        "caption": "Compared actual hardware, fit, clearance and revisions.",
        "id": "cs2-hardware-checks"
      },
      {
        "title": "Manufacturing drawings",
        "caption": "Created and updated drawings; applied GD&T under engineering review. Autocollimator drawings later used for manufacturing.",
        "kind": "note",
        "id": "drawing-support"
      },
      {
        "title": "Hardware engineering team",
        "src": "/Team Image.jpg",
        "caption": "Worked across design, manufacturing and V&V with the Leica Biosystems team.",
        "id": "team-environment"
      }
    ],
    "extra": [
      [
        "Manufacturing support",
        "15+ builds / teardowns",
        "Built and checked GT 450 hardware from controlled procedures."
      ],
      [
        "Verification and testing",
        "5 V&V procedures",
        "Verified behavior and XY travel; completed three 360-cycle wipe durability tests."
      ],
      [
        "Design and drawing support",
        "Drawings + fixtures",
        "Updated drawings, BOM balloons, fixtures and printed supports."
      ],
      [
        "Quality and traceability",
        "~100 stanchions inspected",
        "Inspected GT 450 stanchions for flatness, checked inventory and supported traceability records."
      ]
    ],
    "status": "Contributed to scanner CAD/BOM recovery, manufacturing and verification under engineering review. Results describe internship contributions, not independent product ownership."
  }
];
