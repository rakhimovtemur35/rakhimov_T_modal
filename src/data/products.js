export const TECH_PRODUCTS = [
  // Laptops (7 ta)
  { id: 1, name: 'Quantum Book Pro 16', price: 2499, category: 'Laptops', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=60', rating: 4.9, desc: 'M4 Ultra chip, 64GB RAM, 2TB SSD, Holographic Display' },
  { id: 2, name: 'Razer Blade Cyber', price: 2999, category: 'Laptops', image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&auto=format&fit=crop&q=60', rating: 5.0, desc: 'RTX 5090, 240Hz OLED Matrix, Liquid Cooling' },
  { id: 3, name: 'ZenBook Infinity S', price: 1899, category: 'Laptops', image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&auto=format&fit=crop&q=60', rating: 4.7, desc: 'Dual Screen Touch, Air-thin Titanium Body' },
  { id: 4, name: 'MacBook Air Cosmic', price: 1299, category: 'Laptops', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=60', rating: 4.8, desc: 'M3 Elite, Silent Architecture, 24h Battery' },
  { id: 5, name: 'Alienware X18 Super', price: 3499, category: 'Laptops', image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&auto=format&fit=crop&q=60', rating: 4.9, desc: 'Desktop replacement, Cryo-Tech cooling v4' },
  { id: 6, name: 'ThinkPad X1 Carbon Neo', price: 2100, category: 'Laptops', image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&auto=format&fit=crop&q=60', rating: 4.6, desc: 'Carbon fiber armored, Ultimate Business AI' },
  { id: 7, name: 'Surface Laptop Studio 3', price: 2299, category: 'Laptops', image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&auto=format&fit=crop&q=60', rating: 4.7, desc: 'Flexible Hinge Display, Studio Digital Canvas pen' },

  // Phones (7 ta)
  { id: 8, name: 'Neural Phone X Pro', price: 1299, category: 'Phones', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60', rating: 4.9, desc: 'Quantum Bionic chip, 200MP Satellite Camera' },
  { id: 9, name: 'Galaxy Z Fold Quantum', price: 1799, category: 'Phones', image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=60', rating: 4.8, desc: 'Tri-Fold Flex screen, Zero-crease Graphene hinge' },
  { id: 10, name: 'iPhone 18 Pro Max', price: 1499, category: 'Phones', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&auto=format&fit=crop&q=60', rating: 5.0, desc: 'Under-display FaceID, Solid State Buttons, Titanium' },
  { id: 11, name: 'Nothing Phone Neo 3', price: 799, category: 'Phones', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60', rating: 4.5, desc: 'Full Holographic Glyph Interface, Recycled tech' },
  { id: 12, name: 'ROG Phone 9 Extreme', price: 1199, category: 'Phones', image: 'https://images.unsplash.com/photo-1565630916779-e303be97b6f5?w=500&auto=format&fit=crop&q=60', rating: 4.9, desc: 'Built-in Cooler, 300Hz Refresh Rate Trigger keys' },
  { id: 13, name: 'Pixel 11 Pro AI', price: 999, category: 'Phones', image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&auto=format&fit=crop&q=60', rating: 4.7, desc: 'Total Android core AI, Perfect Astro-photography' },
  { id: 14, name: 'Sony Xperia Vision 1', price: 1399, category: 'Phones', image: 'https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?w=500&auto=format&fit=crop&q=60', rating: 4.6, desc: '8K Cinema Recording, Professional Audio DAC' },

  // Audio (7 ta)
  { id: 15, name: 'Cyber Audio Max v4', price: 549, category: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60', rating: 5.0, desc: 'Absolute ANC, Titanium Drivers, Lossless Wireless' },
  { id: 16, name: 'Sonic Buds Quantum', price: 299, category: 'Audio', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60', rating: 4.8, desc: 'In-ear Neuro Sync, Adaptive Sound Stage' },
  { id: 17, name: 'Beats Studio Pro Cyber', price: 399, category: 'Audio', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&auto=format&fit=crop&q=60', rating: 4.7, desc: 'Spatial Sound Matrix, Ultra Bass Multi-Core' },
  { id: 18, name: 'Sony WH-Ultra ANC', price: 449, category: 'Audio', image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&auto=format&fit=crop&q=60', rating: 4.9, desc: 'Industry leading noise cancelling, 60h Battery' },
  { id: 19, name: 'Sennheiser Matrix Pro', price: 699, category: 'Audio', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&auto=format&fit=crop&q=60', rating: 5.0, desc: 'Audiophile grade studio acoustics, Gold connectors' },
  { id: 20, name: 'JBL Boombox Cyber Pulse', price: 499, category: 'Audio', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&auto=format&fit=crop&q=60', rating: 4.8, desc: 'Waterproof IPX9, RGB Bass Radiators, 120W Power' },
  { id: 21, name: 'Bang & Olufsen Aero', price: 999, category: 'Audio', image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500&auto=format&fit=crop&q=60', rating: 4.9, desc: 'Luxury aircraft-grade aluminum casing, Pure sound' },

  // Gaming (7 ta)
  { id: 22, name: 'GigaStation 5 Slim Neo', price: 699, category: 'Gaming', image: 'https://images.unsplash.com/photo-1486401899868-0e435e09d38a?w=500&auto=format&fit=crop&q=60', rating: 4.9, desc: '8K Real-time Raytracing, 2TB High-Speed SSD v2' },
  { id: 23, name: 'Xbox Series X Cyberpunk', price: 599, category: 'Gaming', image: 'https://images.unsplash.com/photo-1621259182978-f09e5e2bc09a?w=500&auto=format&fit=crop&q=60', rating: 4.8, desc: 'Limited Cyber Edition, 120FPS Stable, GamePass integrated' },
  { id: 24, name: 'Steam Deck Matrix OLED', price: 649, category: 'Gaming', image: 'https://images.unsplash.com/photo-1585620385456-4759f9b5c7d9?w=500&auto=format&fit=crop&q=60', rating: 4.7, desc: 'Handheld PC gaming, 1TB NVMe, HDR Touchscreen' },
  { id: 25, name: 'ASUS ROG Ally Pro X', price: 799, category: 'Gaming', image: 'https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=500&auto=format&fit=crop&q=60', rating: 4.8, desc: 'Ryzen Z1 Extreme v2, Fluid Motion Frames enabled' },
  { id: 26, name: 'Cyber Desktop PC Omega', price: 3999, category: 'Gaming', image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500&auto=format&fit=crop&q=60', rating: 5.0, desc: 'RTX 5090 Ti, Core i9-16900K, Custom Water Loop RGB' },
  { id: 27, name: 'MSI Titan Gaming Monitor', price: 1199, category: 'Gaming', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=60', rating: 4.9, desc: '49-inch Curved QD-OLED, 360Hz Ultra-wide Matrix' },
  { id: 28, name: 'Razer Huntsman Cyber Keyboard', price: 249, category: 'Gaming', image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&auto=format&fit=crop&q=60', rating: 4.7, desc: 'Analog Optical Switches, Infinite Chroma RGB Underglow' },

  // Gadgets (7 ta)
  { id: 29, name: 'Vision VR Glass Alpha', price: 1500, category: 'Gadgets', image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=500&auto=format&fit=crop&q=60', rating: 4.9, desc: 'Retina Matrix projection, Full spatial hands tracking' },
  { id: 30, name: 'Apex Chrono Watch 4', price: 399, category: 'Gadgets', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60', rating: 4.8, desc: 'Biometric life sync, Holographic UI widgets, 30 Days' },
  { id: 31, name: 'Cyber DJI Drone Mavic Pro', price: 1999, category: 'Gadgets', image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=500&auto=format&fit=crop&q=60', rating: 5.0, desc: '12K Camera, AI Autopilot Avoidance, 15km Range' },
  { id: 32, name: 'Insta360 Titan Cam', price: 499, category: 'Gadgets', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&auto=format&fit=crop&q=60', rating: 4.6, desc: '360-degree pocket cinema camera, FlowState Stabilizer' },
  { id: 33, name: 'Smart Ring Helix', price: 299, category: 'Gadgets', image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500&auto=format&fit=crop&q=60', rating: 4.7, desc: 'Titanium Smart Ring, Sleep & NFC Payment tracking' },
  { id: 34, name: 'AeroBoard Hover Hovercraft', price: 1200, category: 'Gadgets', image: 'https://images.unsplash.com/photo-1572195577046-2f25894c06f6?w=500&auto=format&fit=crop&q=60', rating: 4.8, desc: 'Electric balance board, neon pulse lighting, 30km/h' },
  { id: 35, name: 'Ray-Ban Meta Cyber Glasses', price: 429, category: 'Gadgets', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop&q=60', rating: 4.9, desc: 'Live stream directly to cloud, AI Voice HUD assistant' },

  // Accessories (7 ta)
  { id: 36, name: 'Anker PowerStation Massive', price: 349, category: 'Accessories', image: 'https://images.unsplash.com/photo-1624996379697-f01d168b1a52?w=500&auto=format&fit=crop&q=60', rating: 4.8, desc: '50000mAh Laptop portable bank, 140W PD charging' },
  { id: 37, name: 'Razer Viper Cyber Mouse', price: 159, category: 'Accessories', image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=60', rating: 4.9, desc: 'Signature magnesium chassis, 30K Optical Sensor' },
  { id: 38, name: 'Elgato Stream Deck Studio', price: 299, category: 'Accessories', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=60', rating: 4.7, desc: 'LCD Dynamic Keys, Ultimate macro control panel' },
  { id: 39, name: 'Nomad Cyber Leather Mat', price: 99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1632292224971-0d45778b3af0?w=500&auto=format&fit=crop&q=60', rating: 4.6, desc: 'Horween leather desk mat, integrated dual wireless charger' },
  { id: 40, name: 'Keychron Q1 Pro Custom', price: 199, category: 'Accessories', image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&auto=format&fit=crop&q=60', rating: 4.9, desc: 'Full Aluminum mechanical keyboard, Wireless Hot-swap' },
  { id: 41, name: 'LaCie Rugged Cyber SSD 4TB', price: 399, category: 'Accessories', image: 'https://images.unsplash.com/photo-1601524909162-be87252be298?w=500&auto=format&fit=crop&q=60', rating: 4.8, desc: 'Thunderbolt 4 speed, Armored drop-proof chassis' },
  { id: 42, name: 'Logitech CyberStream 4K Web', price: 199, category: 'Accessories', image: 'https://images.unsplash.com/photo-1603162589842-ad6e2979ab65?w=500&auto=format&fit=crop&q=60', rating: 4.7, desc: '4K 60FPS HDR webcam, AI auto-framing microphone' }
];