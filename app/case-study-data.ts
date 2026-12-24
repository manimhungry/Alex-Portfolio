import type { CaseStudyData } from "./case-study";

export const caseStudies: CaseStudyData[] = [
  {
    "id": "nordson",
    "eyebrow": "Wang Lab · UC San Diego · 2026",
    "title": "Automated Dispensing System",
    "lead": "Designed fixtures and programmed a vision-guided robot for 5 µL liquid dispensing.",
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
        "Nominal position rate vs. manual benchmark"
      ],
      [
        "5 µL",
        "Target dispense volume"
      ],
      [
        "100 / 6 min",
        "Programmed positions / routine time"
      ],
      [
        "240",
        "Largest fixture design"
      ]
    ],
    "summaryTitle": "Dispensing and fixture development",
    "bullets": [
      "Designed fixtures, programmed indexed robot motion and corrected camera-to-syringe offsets with Nordson Find Mark.",
      "Programmed 100 positions in about six minutes versus a manual benchmark of 20 positions in 30 minutes. The 25× comparison is a nominal position-rate calculation, not a validated production throughput or yield result.",
      "Scaled the 10-slot fixture to 170- and 240-position designs with keyed mounts."
    ],
    "featured": {
      "title": "Automated 100-position run",
      "src": "/nordson-100-dispense.mp4",
      "caption": "Demonstration of the 100-position routine with 50 sensors loaded.",
      "kind": "video",
      "poster": "/setup.jpg"
    },
    "gallery": [
      {
        "title": "Pressure calibration and interpolation",
        "kind": "calibration",
        "id": "calibration",
        "caption": "24 kPa → 2.9 µL; 48 kPa → 4.6 µL; 54 kPa → 5.3 µL. Approximate water volume from mass, using 1 mg ≈ 1 µL. Estimated setpoint ~51 kPa; tested at 52 kPa with 0.05 s dispense time."
      },
      {
        "title": "Reference CAD: 40 mm spacing",
        "src": "/cad-reference-40mm.png",
        "caption": "",
        "id": "cad-reality"
      },
      {
        "title": "Physical plate: 38 mm spacing",
        "src": "/real-plate-38mm.png",
        "caption": ""
      },
      {
        "title": "Corrected CAD sketch",
        "src": "/corrected-plate-38mm-sketch.png",
        "caption": "Updated the mounting pattern to 38 mm."
      },
      {
        "title": "Fixture layout",
        "src": "/corrected-plate-cad.png",
        "caption": "",
        "id": "fixture"
      },
      {
        "title": "Prong-style locking",
        "src": "/prong-lock-cad.png",
        "caption": "Keyed mounts prevent backward loading."
      },
      {
        "title": "Initial partial-tray test",
        "src": "/dispense-attempt-1-failures.png",
        "caption": "Initial observations informed surface preparation and setup changes.",
        "id": "testing"
      },
      {
        "title": "Repeat partial-tray test",
        "src": "/dispense-attempt-2-success.png",
        "caption": "After surface preparation and Z-height adjustment, no visible row failures were observed in this partial-tray test."
      },
      {
        "title": "Droplet formation",
        "src": "/IMG_6773.mp4",
        "caption": "",
        "kind": "video",
        "poster": "/dispense-closeup.jpg"
      },
      {
        "title": "Early tray redesign",
        "src": "/tray-178-cad.png",
        "caption": "Reduced tray size to fit the robot’s available travel.",
        "id": "scale"
      },
      {
        "title": "Print shrinkage compensation",
        "src": "/tray-178-printed-shrinkage-gap.png",
        "caption": "CAD: 354.25 mm; print: 351.13 mm. Proposed scale factor = 354.25 / 351.13 = 100.89%.",
        "id": "shrinkage"
      }
    ],
    "status": "Next: verify dispensing volume, positional repeatability and print compensation."
  },
  {
    "id": "direct-drive-turret",
    "eyebrow": "Triton Robotics · 2024–2026",
    "title": "Direct-Drive Turret Redesign",
    "lead": "Converted a belt-driven turret to direct drive and improved service access.",
    "tags": [
      "SOLIDWORKS",
      "Waterjet",
      "3D printing",
      "Serviceability"
    ],
    "hero": {
      "title": "Direct-drive assembly",
      "src": "/direct-drive-assembly.png",
      "caption": ""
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
        "7",
        "Designed components"
      ]
    ],
    "summaryTitle": "Transmission and mechanical packaging",
    "bullets": [
      "Designed seven components for motor mounting, bearing support and slip-ring clearance.",
      "Integrated the turret with the chassis and reduced service time from 15 to 9 minutes.",
      "The 1:1 drive trades torque multiplication for speed; motor torque and acceleration still need verification."
    ],
    "featured": {
      "title": "Full robot CAD",
      "src": "/integrated-robot.png",
      "caption": ""
    },
    "gallery": [
      {
        "title": "Original turret architecture",
        "src": "/turret-overview.png",
        "caption": ""
      }
    ],
    "status": ""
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
      "caption": ""
    },
    "metrics": [
      [
        "~1 week",
        "Build duration"
      ],
      [
        "~40 sec",
        "Shakedown flight"
      ]
    ],
    "summaryTitle": "Airframe fabrication and flight test",
    "bullets": [
      "Led CAD layout, fabrication and V-tail integration.",
      "Completed an initial flight test and documented stability and integration issues."
    ],
    "featured": {
      "title": "Shakedown flight",
      "src": "/Test.mp4",
      "caption": "",
      "kind": "video",
      "poster": "/Side.png"
    },
    "gallery": [
      {
        "title": "Fabricated airframe",
        "src": "/Side.png",
        "caption": ""
      }
    ],
    "status": ""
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
      "caption": ""
    },
    "metrics": [
      [
        "20 / 15 s",
        "Balls retrieved at peak"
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
    "summaryTitle": "Drivetrain and lift mechanism",
    "bullets": [
      "Designed and fabricated drivetrain and lift components.",
      "Tuned the intake and lifting mechanism during competition testing."
    ],
    "featured": {
      "title": "Robot test run",
      "src": "/Action.mp4",
      "caption": "",
      "kind": "video",
      "poster": "/Field.png"
    },
    "gallery": [
      {
        "title": "Competition field CAD",
        "src": "/Field.png",
        "caption": ""
      }
    ],
    "status": "Repeatability was not formally evaluated."
  }
];
