// Krisbow Product Database
const productsData = [
    // HAND TROLLEYS
    {
        id: 1,
        name: "Hand Trolley 120kg Solid Tyre",
        model: "PRHT12",
        category: "hand-trolleys",
        image: "📦",
        capacity: "120 kg",
        material: "Steel",
        wheelDiameter: "8 inch",
        castorType: "Solid Rubber",
        dimensions: "1125 x 460 x 385 mm",
        weight: "7.9 kg",
        features: [
            "Tilt and push maneuver system",
            "Quality steel construction",
            "Cross-bar design support"
        ]
    },
    {
        id: 2,
        name: "Hand Trolley 150kg Solid Tyre",
        model: "PRHT15",
        category: "hand-trolleys",
        image: "📦",
        capacity: "150 kg",
        material: "Steel",
        wheelDiameter: "10 inch",
        castorType: "Solid Rubber",
        dimensions: "1114 x 517 x 448 mm",
        weight: "13.4 kg",
        features: [
            "Tilt and push maneuver system",
            "Quality steel construction",
            "Cross-bar design support"
        ]
    },
    {
        id: 3,
        name: "Hand Trolley 250kg Solid Tyre",
        model: "PRHT25",
        category: "hand-trolleys",
        image: "📦",
        capacity: "250 kg",
        material: "Steel",
        wheelDiameter: "10 inch",
        castorType: "Solid Rubber",
        dimensions: "1450 x 550 x 460 mm",
        weight: "15.9 kg",
        features: [
            "Tilt and push maneuver system",
            "Quality steel construction",
            "Cross-bar design support",
            "Heavy duty design"
        ]
    },
    {
        id: 4,
        name: "Wheel Barrow 130kg 60L",
        model: "PRWBP1360",
        category: "hand-trolleys",
        image: "🛒",
        capacity: "130 kg / 60 L",
        material: "Steel",
        wheelDiameter: "14 inch",
        castorType: "Pneumatic Rubber",
        dimensions: "1440 x 665 x 550 mm",
        weight: "13 kg",
        features: [
            "Heavy duty steel tray",
            "Ideal for working and gardening",
            "Reinforced handles and frame with powder coated"
        ]
    },
    
    // ALUMINUM HAND TROLLEYS
    {
        id: 5,
        name: "Foldable Hand Truck 90kg",
        model: "PRHTA90",
        category: "hand-trolleys",
        image: "🚚",
        capacity: "90 kg",
        material: "Aluminum & Steel",
        wheelDiameter: "150 mm",
        castorType: "PP + TPE",
        dimensions: "395 x 435 x 1080 mm",
        weight: "N/A",
        features: [
            "Fold the basket with aluminium and steel",
            "Fold the trolley hand with light weight and portability",
            "Adjustable handle"
        ]
    },
    {
        id: 6,
        name: "Hand Truck Folding Aluminium 150kg",
        model: "HT-150A",
        category: "hand-trolleys",
        image: "🚚",
        capacity: "150 kg",
        material: "Aluminium Alloy & Steel",
        wheelDiameter: "100 mm PP",
        castorType: "PP",
        dimensions: "710 x 410 x 965 mm (opened)",
        weight: "8.5 kg",
        features: [
            "The handle can be folded and adjustable",
            "The platform can be extended",
            "Steering wheel with brakes"
        ]
    },

    // PLATFORM HAND TRUCKS
    {
        id: 7,
        name: "Platform Hand Truck 150kg Plastic",
        model: "PRHTP150",
        category: "hand-trolleys",
        image: "📦",
        capacity: "150 kg",
        material: "Plastic + Steel",
        wheelDiameter: "100 mm",
        castorType: "Polyurethane",
        dimensions: "730 x 490 x 860 mm",
        weight: "8 kg",
        features: [
            "Robust plastic platform trolley",
            "Anti slip platform, silent wheel",
            "Flexible handle"
        ]
    },
    {
        id: 8,
        name: "Platform Hand Truck 300kg Plastic",
        model: "PRHTP300",
        category: "hand-trolleys",
        image: "📦",
        capacity: "300 kg",
        material: "Plastic + Steel",
        wheelDiameter: "125 mm",
        castorType: "Polyurethane",
        dimensions: "900 x 600 x 910 mm",
        weight: "12.4 kg",
        features: [
            "Robust plastic platform trolley",
            "Anti slip platform, silent wheel",
            "Flexible handle"
        ]
    },
    {
        id: 9,
        name: "Platform Hand Truck 500kg Steel",
        model: "PRHTS500",
        category: "hand-trolleys",
        image: "📦",
        capacity: "500 kg",
        material: "Steel",
        wheelDiameter: "150 mm",
        castorType: "Polyurethane",
        dimensions: "900 x 600 x 910 mm",
        weight: "18 kg",
        features: [
            "Heavy duty steel construction",
            "Anti slip platform",
            "Flexible handle"
        ]
    },

    // PALLET TRUCKS
    {
        id: 10,
        name: "Hand Pallet 2T 550 x 1150 Nylon",
        model: "PRHPN2055",
        category: "pallet-trucks",
        image: "🚚",
        capacity: "2000 kg",
        material: "Steel",
        totalLiftHeight: "190 mm",
        forkDimensions: "53 / 150 / 1150 mm",
        wheelDiameter: "70 x 80 mm",
        dimensions: "1550 x 550 x 1248 mm",
        weight: "55 kg",
        features: [
            "The oil pump body is made by assembling the separates prefabricated parts",
            "All the joints are fitted with seals to ensure sealing",
            "Heavy gauge steel construction, drop forged lift link arms"
        ]
    },
    {
        id: 11,
        name: "Hand Pallet 3T 550 x 1150 PU",
        model: "PRHPP3055",
        category: "pallet-trucks",
        image: "🚚",
        capacity: "3000 kg",
        material: "Steel",
        totalLiftHeight: "200 mm",
        forkDimensions: "53 / 160 / 1150 mm",
        wheelDiameter: "80 x 70 mm",
        dimensions: "1550 x 550 x 1248 mm",
        weight: "63 kg",
        features: [
            "High capacity 3T lifting",
            "Polyurethane wheels",
            "Professional grade construction"
        ]
    },
    {
        id: 12,
        name: "Hand Pallet 5T 685 x 1220 PU",
        model: "PRHPP5068",
        category: "pallet-trucks",
        image: "🚚",
        capacity: "5000 kg",
        material: "Steel",
        totalLiftHeight: "185 mm",
        forkDimensions: "60 / 180 / 1220 mm",
        wheelDiameter: "Ø 70 x 60 mm",
        dimensions: "1614 x 685 x 1253 mm",
        weight: "110 kg",
        features: [
            "Heavy duty 5T capacity",
            "3 position control handle",
            "Casting steel pump with safety overload by pass system"
        ]
    },
    {
        id: 13,
        name: "Hand Pallet Low 1.5T 685 x 1220 PU",
        model: "PRHPP1568L",
        category: "pallet-trucks",
        image: "🚚",
        capacity: "1500 kg",
        material: "Steel",
        totalLiftHeight: "140 mm",
        forkDimensions: "38 / 150 / 1220 mm",
        wheelDiameter: "Ø 50 x 93 mm",
        dimensions: "1620 x 685 x 1248 mm",
        weight: "80 kg",
        features: [
            "Low-profile pallet truck",
            "Steel fork roller",
            "1500kg capacity lowered fork height 52mm"
        ]
    },

    // HAND PALLET SCALE
    {
        id: 14,
        name: "Hand Pallet Scale 2.5T 685 x 1150mm",
        model: "PRHPPS2568P",
        category: "pallet-trucks",
        image: "⚖️",
        capacity: "2500 kg",
        material: "Steel",
        totalLiftHeight: "185 mm",
        forkDimensions: "45 x 160 x 1150 mm",
        wheelDiameter: "80 x 70 mm",
        dimensions: "1500 x 700 x 1210 mm",
        weight: "92 kg",
        features: [
            "Battery rechargeable",
            "Display LED, including print",
            "Low battery warning, auto shut off function after 3 minutes"
        ]
    },

    // MANUAL STACKERS
    {
        id: 15,
        name: "Hydraulic Hand Stacker 1T x 1.6m",
        model: "PRSM1016",
        category: "stackers",
        image: "📈",
        capacity: "1000 kg",
        loadCenter: "500 mm",
        liftingHeight: "1600 mm",
        forkDimension: "60 / 142 / 1070 mm",
        dimensions: "1680 x 955 x 2090 mm",
        weight: "240 kg",
        features: [
            "Light and simple mechanical and hydraulic system",
            "Heavy duty design with quality mast construction",
            "Straddle leg design suitable for two faces or low pallet"
        ]
    },
    {
        id: 16,
        name: "Hydraulic Hand Stacker 2T x 1.5m",
        model: "PRSM2015",
        category: "stackers",
        image: "📈",
        capacity: "2000 kg",
        loadCenter: "400 mm",
        liftingHeight: "1500 mm",
        forkDimension: "60 / 166 / 900 mm",
        dimensions: "1425 x 830 x 2085 mm",
        weight: "260 kg",
        features: [
            "Heavy duty stacker for 2T loads",
            "Compact design",
            "Quality hydraulic system"
        ]
    },

    // SEMI ELECTRIC STACKERS
    {
        id: 17,
        name: "Semi Electric Stacker 1.5T x 3m",
        model: "PPSSF1530",
        category: "stackers",
        image: "⚡",
        capacity: "1500 kg",
        loadCenter: "600 mm",
        liftingHeight: "3000 mm",
        forkDimension: "60 / 180 / 1100 mm",
        liftingSpeed: "0.15 m/s (empty), 0.07 m/s (full)",
        dimensions: "1720 x 844 x 2080 mm",
        weight: "550 kg",
        features: [
            "Light and simple mechanical and hydraulic system",
            "Heavy duty design with quality mast construction",
            "Straddle leg design suitable for two faces or low pallet"
        ]
    },
    {
        id: 18,
        name: "Semi Electric Stacker 1.0T x 3m",
        model: "PPSSS1030",
        category: "stackers",
        image: "⚡",
        capacity: "1000 kg",
        loadCenter: "600 mm",
        liftingHeight: "3000 mm",
        forkDimension: "60 / 160 / 1100 mm",
        dimensions: "1470 x 1170-1475 x 2080 mm",
        weight: "535 kg",
        features: [
            "Straddle leg design",
            "Battery operated",
            "Quality construction"
        ]
    },

    // ELECTRIC STACKERS
    {
        id: 19,
        name: "Electric Stacker 1.2T x 2.7M",
        model: "ESA121-27LI",
        category: "stackers",
        image: "⚡",
        capacity: "1200 kg",
        liftingHeight: "2700 mm",
        forkDimension: "60x170x1150 mm",
        wheelType: "Polyurethane",
        battery: "24 / 100 Ah Lithium",
        dimensions: "1760 x 826 x 1845 mm",
        weight: "N/A",
        features: [
            "Improved mast offering stable operation and good visibility",
            "Maintenance-free battery with integrated charger",
            "Higher lifting and lowering performance"
        ]
    },
    {
        id: 20,
        name: "Electric Stacker 1.6T x 3.2m",
        model: "WSA161-32LI",
        category: "stackers",
        image: "⚡",
        capacity: "1600 kg",
        liftingHeight: "3200 mm",
        forkDimension: "65 x 170 x1 150 mm",
        battery: "24 / 100 Ah Lithium",
        dimensions: "1924 x 810 x 2115 mm",
        weight: "N/A",
        features: [
            "Heavy duty stacker designed around Li-ion battery",
            "Height efficiency thanks to the fast lifting and lowering speeds",
            "Fast and flexible charging thanks to the integrated charger"
        ]
    },

    // FORKLIFTS
    {
        id: 21,
        name: "Electric Forklift 2.5T x 3m",
        model: "EFL253",
        category: "forklifts",
        image: "🏗️",
        capacity: "2500 kg",
        liftingHeight: "3000 mm",
        mastStage: "2",
        forkDimension: "40 x 122 x 1070 mm",
        battery: "80 / 280 Ah",
        dimensions: "3600 x 1054 x 2165 mm",
        weight: "N/A",
        features: [
            "Equipped with overhead guard for full cabin usage",
            "More options of high capacity battery",
            "Higher performance for productivity boost"
        ]
    },
    {
        id: 22,
        name: "Electric Forklift 2.5T x 4.5m",
        model: "EFL253",
        category: "forklifts",
        image: "🏗️",
        capacity: "2500 kg",
        liftingHeight: "4500 mm",
        mastStage: "3",
        forkDimension: "40 x 122 x 1070 mm",
        battery: "80 / 410 Ah",
        dimensions: "3600 x 1054 x 2165 mm",
        weight: "N/A",
        features: [
            "High lift capacity for tall racking",
            "Lithium ion battery options",
            "Smart IoT for productivity monitoring"
        ]
    },
    {
        id: 23,
        name: "Electric Forklift 3T x 3m",
        model: "EFL303",
        category: "forklifts",
        image: "🏗️",
        capacity: "3000 kg",
        liftingHeight: "3000 mm",
        mastStage: "2",
        forkDimension: "45 x 122 x 1070 mm",
        battery: "80 / 280 Ah",
        dimensions: "3610 x 1210 x 2180 mm",
        weight: "N/A",
        features: [
            "Heavy duty 3T capacity",
            "Overhead guard for safety",
            "Lithium battery technology"
        ]
    },
    {
        id: 24,
        name: "Electric Forklift 3.5T x 3m",
        model: "EFL35",
        category: "forklifts",
        image: "🏗️",
        capacity: "3500 kg",
        liftingHeight: "3000 mm",
        mastStage: "2",
        forkDimension: "45 x 122 x 1070 mm",
        battery: "80 / 410 Ah",
        dimensions: "3610 x 1210 x 2180 mm",
        weight: "N/A",
        features: [
            "Highest capacity 3.5T model",
            "Full cabin protection",
            "Smart IoT monitoring system"
        ]
    },

    // REACH TRUCKS
    {
        id: 25,
        name: "Electric Reach Stacker 1.2T x 3.5m",
        model: "PPRS1235LI",
        category: "reach-trucks",
        image: "🎯",
        capacity: "1200 kg",
        liftingHeight: "3500 mm",
        freeReach: "415 mm",
        battery: "24 / 205 Ah Lithium",
        dimensions: "2389 x 988 x 1735 mm",
        weight: "1880 kg",
        features: [
            "Universal for various size of pallets",
            "Proportional lifting system offering utmost precision",
            "Electronic Power steering (EPS)"
        ]
    },
    {
        id: 26,
        name: "Electric Reach Stacker 1.5T x 4.5m",
        model: "PPRS1545LI",
        category: "reach-trucks",
        image: "🎯",
        capacity: "1500 kg",
        liftingHeight: "4500 mm",
        freeReach: "535 mm",
        battery: "24 / 205 Ah Lithium",
        dimensions: "2413 x 1018 x 2065 mm",
        weight: "2150 kg",
        features: [
            "Advanced reach capability",
            "Lithium battery for longer runtime",
            "Multi lifting limit protection"
        ]
    },

    // ELECTRIC PALLET MOVERS
    {
        id: 27,
        name: "Electric Pallet Mover 1.5T 560 x 1150mm",
        model: "PT15EZ",
        category: "pallet-trucks",
        image: "⚡",
        capacity: "1500 kg",
        liftingHeight: "105 mm",
        forkDimension: "55 x 150 x 1150 mm",
        battery: "24/20 Ah Lithium",
        dimensions: "1550 x 560 x 1190 mm",
        weight: "115 kg",
        features: [
            "Stable performance on ramps",
            "Durable all-metal chassis",
            "Removable Li-ion Battery"
        ]
    },
    {
        id: 28,
        name: "Electric Pallet Mover 2.0T 560 x 1150mm",
        model: "EPT20EZ",
        category: "pallet-trucks",
        image: "⚡",
        capacity: "2000 kg",
        liftingHeight: "105 mm",
        forkDimension: "50 x 150 x 1220 mm",
        battery: "48/10 Ah Lithium",
        dimensions: "1580 x 560 x 1190 mm",
        weight: "129 kg",
        features: [
            "Higher capacity 2T model",
            "All-metal construction",
            "Quick charging capability"
        ]
    },

    // CONVEYORS & LOAD HANDLING
    {
        id: 29,
        name: "Load Conveyor W60 H250 HD50kg",
        model: "PPCL6025A",
        category: "conveyors",
        image: "⚙️",
        capacity: "50 kg/m",
        beltWidth: "600 mm",
        adjustableSpeed: "10-20 m/min",
        liftingMotor: "2.2 kW",
        dimensions: "N/A",
        weight: "650 kg",
        features: [
            "High grip PVC belt material",
            "Height adjustable by screw motor",
            "6\" heavy duty caster, with brake"
        ]
    },
    {
        id: 30,
        name: "Telescopic Belt Conveyor",
        model: "PPTC90100",
        category: "conveyors",
        image: "⚙️",
        capacity: "50 kg/m",
        beltWidth: "900 mm",
        baseLength: "4060 mm",
        extensionLength: "10000 mm",
        adjustableSpeed: "15-30 m/min",
        weight: "N/A",
        features: [
            "Expandable conveyor system",
            "High grip PVC belt",
            "Variable speed control"
        ]
    }
];
