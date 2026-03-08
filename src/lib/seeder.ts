import { Product } from './db';

export const techGadgets: Product[] = [
    {
        id: "gp-001",
        name: "Apple Vision Pro",
        description: "The era of spatial computing is here. A revolutionary spatial computer that transforms how you work, collaborate, connect, and enjoy entertainment.",
        price: 3499.00,
        originalPrice: 3599.00,
        category: "Spatial Computing",
        image: "https://images.unsplash.com/photo-1707231406856-1f1987541e24?auto=format&fit=crop&q=80&w=800",
        stock: 12,
        features: ["Dual-chip design", "23 million pixels", "Spatial Audio", "visionOS"]
    },
    {
        id: "gp-002",
        name: "Nothing Phone (2a)",
        description: "Purely power. A unique design that combines technical transparency with premium performance. Engineered for those who dare to be different.",
        price: 349.00,
        category: "Mobile",
        image: "https://images.unsplash.com/photo-1695653422718-97d25c1abc0b?auto=format&fit=crop&q=80&w=800",
        stock: 45,
        features: ["Glyph Interface", "Dimensity 7200 Pro", "50 MP Dual Camera", "Nothing OS 2.5"]
    },
    {
        id: "gp-003",
        name: "Teenage Engineering OP-1 Field",
        description: "The evolution of a legend. A portable synthesizer, sampler, and controller that fits in your pocket but powers your studio.",
        price: 1999.00,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800",
        stock: 5,
        features: ["100 new features", "Stereo throughout", "Bluetooth MIDI", "24-hour battery"]
    },
    {
        id: "gp-004",
        name: "Keychron Q1 Pro",
        description: "The ultimate wireless mechanical keyboard. Fully customizable, CNC aluminum body, and designed for peak tactile performance.",
        price: 199.00,
        category: "Peripherals",
        image: "https://images.unsplash.com/photo-1626539401217-ec3fd4e3391d?auto=format&fit=crop&q=80&w=800",
        stock: 28,
        features: ["Full Aluminum", "QMK/VIA Support", "Double-Gasket", "Hot-swappable"]
    },
    {
        id: "gp-005",
        name: "Sony WH-1000XM5",
        description: "Industry-leading noise cancellation. Two processors control 8 microphones for unprecedented silence and sound clarity.",
        price: 399.00,
        originalPrice: 449.00,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1618366712214-8c0779c6f219?auto=format&fit=crop&q=80&w=800",
        stock: 60,
        features: ["Auto NC Optimizer", "8 Microphones", "30-hour battery", "Crystal clear calls"]
    },
    {
        id: "gp-006",
        name: "ASUS ROG Ally",
        description: "Play your way. A powerful handheld gaming computer that lets you take your entire library anywhere with fluid performance.",
        price: 699.00,
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1684345233158-b6348f93630f?auto=format&fit=crop&q=80&w=800",
        stock: 15,
        features: ["Ryzen Z1 Extreme", "120Hz FH Display", "Dual Fans", "Armoury Crate SE"]
    },
    {
        id: "gp-007",
        name: "Razer Viper V3 Pro",
        description: "For the Pro. Engineered for esports with a focus on weight, speed, and precision. The lightest Pro mouse ever built.",
        price: 159.00,
        category: "Peripherals",
        image: "https://images.unsplash.com/photo-1615663248861-27d24d209e73?auto=format&fit=crop&q=80&w=800",
        stock: 32,
        features: ["Focus Pro 30K", "Optical Switches Gen-3", "8KHz Polling", "54g Ultra-light"]
    },
    {
        id: "gp-008",
        name: "Samsung Odyssey G9",
        description: "The curve of the future. A massive 49-inch curved gaming monitor that immerses you in your digital world like never before.",
        price: 1299.00,
        originalPrice: 1499.00,
        category: "Peripherals",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
        stock: 8,
        features: ["240Hz Refresh", "1ms Response", "G-Sync Compatible", "QLED Technology"]
    }
];
