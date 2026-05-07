// ── Component data for the Custom Build page ──

export interface ComponentOption {
  id: string
  name: string
  manufacturer: string
  specs: Record<string, string>
  price: number       // DT
  power: number       // W
}

export interface ComponentCategory {
  key: keyof BuildConfig
  label: string
  icon: string
  options: ComponentOption[]
}

export interface BuildConfig {
  case: ComponentOption | null
  motherboard: ComponentOption | null
  cpu: ComponentOption | null
  ram: ComponentOption | null
  storage: ComponentOption | null
  psu: ComponentOption | null
  gpu: ComponentOption | null
  cooling: ComponentOption | null
}

export const componentCategories: ComponentCategory[] = [
  {
    key: 'case',
    label: 'Case',
    icon: '🖥️',
    options: [
      {
        id: 'case-1',
        name: 'Spirit of GamerDeathmatch 7 RGB',
        manufacturer: 'Spirit of Gamer',
        specs: { 'Form Factor': 'Mid Tower', 'Material': 'Steel + Tempered Glass', 'Fans': '3x RGB 120mm' },
        price: 380,
        power: 0,
      },
      {
        id: 'case-2',
        name: 'Zalman Z9 Neo Plus',
        manufacturer: 'Zalman',
        specs: { 'Form Factor': 'Mid Tower', 'Material': 'Steel', 'Fans': '3x 120mm' },
        price: 220,
        power: 0,
      },
      {
        id: 'case-3',
        name: 'Fractal Design Meshify C',
        manufacturer: 'Fractal Design',
        specs: { 'Form Factor': 'Compact Mid Tower', 'Material': 'Steel', 'Fans': '2x 120mm' },
        price: 450,
        power: 0,
      },
    ],
  },
  {
    key: 'motherboard',
    label: 'Motherboard',
    icon: '🔌',
    options: [
      {
        id: 'mb-1',
        name: 'AfoxIH61-MA',
        manufacturer: 'AFOX',
        specs: { 'Form Factor': 'Micro-ATX', 'Socket': 'LGA 1155', 'Chipset': 'H61', 'Max Memory': '16 GB' },
        price: 130,
        power: 25,
      },
      {
        id: 'mb-2',
        name: 'AfoxIH81-MA2',
        manufacturer: 'AFOX',
        specs: { 'Form Factor': 'Micro-ATX', 'Socket': 'LGA 1150', 'Chipset': 'H81', 'Max Memory': '16 GB' },
        price: 160,
        power: 25,
      },
      {
        id: 'mb-3',
        name: 'MSIH110M Pro-D',
        manufacturer: 'MSI',
        specs: { 'Form Factor': 'Micro-ATX', 'Socket': 'LGA 1151', 'Chipset': 'H110', 'Max Memory': '32 GB' },
        price: 180,
        power: 30,
      },
      {
        id: 'mb-4',
        name: 'AsusH110M K',
        manufacturer: 'ASUS',
        specs: { 'Form Factor': 'Micro-ATX', 'Socket': 'LGA 1151', 'Chipset': 'H110', 'Max Memory': '32 GB' },
        price: 195,
        power: 30,
      },
      {
        id: 'mb-5',
        name: 'MSIH310M Pro-VD',
        manufacturer: 'MSI',
        specs: { 'Form Factor': 'Micro-ATX', 'Socket': 'LGA 1151v2', 'Chipset': 'H310', 'Max Memory': '32 GB' },
        price: 215,
        power: 30,
      },
      {
        id: 'mb-6',
        name: 'AsusPrime H310M K',
        manufacturer: 'ASUS',
        specs: { 'Form Factor': 'Micro-ATX', 'Socket': 'LGA 1151v2', 'Chipset': 'H310', 'Max Memory': '32 GB' },
        price: 220,
        power: 30,
      },
      {
        id: 'mb-7',
        name: 'MSIB250M Bazooka',
        manufacturer: 'MSI',
        specs: { 'Form Factor': 'Micro-ATX', 'Socket': 'LGA 1151', 'Chipset': 'B250', 'Max Memory': '64 GB' },
        price: 250,
        power: 35,
      },
    ],
  },
  {
    key: 'cpu',
    label: 'CPU',
    icon: '⚙️',
    options: [
      {
        id: 'cpu-1',
        name: 'Intel Core i3-10100F',
        manufacturer: 'Intel',
        specs: { 'Cores': '4C / 8T', 'Base Clock': '3.6 GHz', 'Boost': '4.3 GHz', 'TDP': '65W' },
        price: 220,
        power: 65,
      },
      {
        id: 'cpu-2',
        name: 'Intel Core i5-12400F',
        manufacturer: 'Intel',
        specs: { 'Cores': '6C / 12T', 'Base Clock': '2.5 GHz', 'Boost': '4.4 GHz', 'TDP': '65W' },
        price: 380,
        power: 65,
      },
      {
        id: 'cpu-3',
        name: 'AMD Ryzen 5 5600X',
        manufacturer: 'AMD',
        specs: { 'Cores': '6C / 12T', 'Base Clock': '3.7 GHz', 'Boost': '4.6 GHz', 'TDP': '65W' },
        price: 420,
        power: 65,
      },
      {
        id: 'cpu-4',
        name: 'Intel Core i7-12700F',
        manufacturer: 'Intel',
        specs: { 'Cores': '12C / 20T', 'Base Clock': '2.1 GHz', 'Boost': '4.9 GHz', 'TDP': '125W' },
        price: 680,
        power: 125,
      },
    ],
  },
  {
    key: 'ram',
    label: 'RAM',
    icon: '💾',
    options: [
      {
        id: 'ram-1',
        name: 'Team Group 8GB DDR4',
        manufacturer: 'Team Group',
        specs: { 'Capacity': '8 GB', 'Speed': 'DDR4-3200', 'Latency': 'CL16', 'Voltage': '1.35V' },
        price: 95,
        power: 5,
      },
      {
        id: 'ram-2',
        name: 'Kingston Fury 16GB DDR4',
        manufacturer: 'Kingston',
        specs: { 'Capacity': '16 GB', 'Speed': 'DDR4-3600', 'Latency': 'CL18', 'Voltage': '1.35V' },
        price: 185,
        power: 8,
      },
      {
        id: 'ram-3',
        name: 'Corsair Vengeance 32GB DDR4',
        manufacturer: 'Corsair',
        specs: { 'Capacity': '32 GB', 'Speed': 'DDR4-3200', 'Latency': 'CL16', 'Voltage': '1.35V' },
        price: 350,
        power: 12,
      },
    ],
  },
  {
    key: 'storage',
    label: 'Storage',
    icon: '💿',
    options: [
      {
        id: 'st-1',
        name: 'WD Blue SN570 500GB NVMe',
        manufacturer: 'Western Digital',
        specs: { 'Type': 'NVMe SSD', 'Capacity': '500 GB', 'Read': '3500 MB/s', 'Write': '2300 MB/s' },
        price: 140,
        power: 4,
      },
      {
        id: 'st-2',
        name: 'Samsung 980 1TB NVMe',
        manufacturer: 'Samsung',
        specs: { 'Type': 'NVMe SSD', 'Capacity': '1 TB', 'Read': '3500 MB/s', 'Write': '3000 MB/s' },
        price: 240,
        power: 5,
      },
      {
        id: 'st-3',
        name: 'Seagate Barracuda 2TB HDD',
        manufacturer: 'Seagate',
        specs: { 'Type': 'HDD', 'Capacity': '2 TB', 'Speed': '7200 RPM', 'Cache': '256 MB' },
        price: 150,
        power: 8,
      },
    ],
  },
  {
    key: 'psu',
    label: 'Power Supply',
    icon: '⚡',
    options: [
      {
        id: 'psu-1',
        name: 'Corsair CV450 450W',
        manufacturer: 'Corsair',
        specs: { 'Wattage': '450W', 'Efficiency': '80+ Bronze', 'Modular': 'Non-modular' },
        price: 160,
        power: 0,
      },
      {
        id: 'psu-2',
        name: 'be quiet! System Power 650W',
        manufacturer: 'be quiet!',
        specs: { 'Wattage': '650W', 'Efficiency': '80+ Bronze', 'Modular': 'Non-modular' },
        price: 220,
        power: 0,
      },
      {
        id: 'psu-3',
        name: 'Seasonic Focus GX 750W',
        manufacturer: 'Seasonic',
        specs: { 'Wattage': '750W', 'Efficiency': '80+ Gold', 'Modular': 'Fully modular' },
        price: 380,
        power: 0,
      },
    ],
  },
  {
    key: 'gpu',
    label: 'Graphics Card',
    icon: '🎮',
    options: [
      {
        id: 'gpu-1',
        name: 'NVIDIA GTX 1650 4GB',
        manufacturer: 'NVIDIA',
        specs: { 'VRAM': '4 GB GDDR6', 'TDP': '75W', 'Display': 'DP, HDMI, DVI' },
        price: 480,
        power: 75,
      },
      {
        id: 'gpu-2',
        name: 'NVIDIA RTX 3060 12GB',
        manufacturer: 'NVIDIA',
        specs: { 'VRAM': '12 GB GDDR6', 'TDP': '170W', 'Display': 'HDMI 2.1, 3x DP' },
        price: 920,
        power: 170,
      },
      {
        id: 'gpu-3',
        name: 'AMD RX 6700 XT 12GB',
        manufacturer: 'AMD',
        specs: { 'VRAM': '12 GB GDDR6', 'TDP': '230W', 'Display': 'HDMI 2.1, 2x DP' },
        price: 1050,
        power: 230,
      },
    ],
  },
  {
    key: 'cooling',
    label: 'Cooling',
    icon: '❄️',
    options: [
      {
        id: 'cool-1',
        name: 'DeepCool Gammaxx 400',
        manufacturer: 'DeepCool',
        specs: { 'Type': 'Air Cooler', 'TDP': '130W', 'Fan': '120mm PWM' },
        price: 85,
        power: 5,
      },
      {
        id: 'cool-2',
        name: 'Noctua NH-D15',
        manufacturer: 'Noctua',
        specs: { 'Type': 'Dual Tower Air', 'TDP': '250W', 'Fans': '2x 140mm' },
        price: 280,
        power: 6,
      },
      {
        id: 'cool-3',
        name: 'Corsair H100i AIO 240mm',
        manufacturer: 'Corsair',
        specs: { 'Type': 'Liquid AIO', 'Radiator': '240mm', 'Fans': '2x 120mm' },
        price: 350,
        power: 8,
      },
    ],
  },
]

// ── Prebuilt systems ──

export interface PrebuiltSystem {
  id: string
  name: string
  subtitle: string
  badge: string
  badgeColor: string
  price: number   // DT
  specs: {
    cpu: string
    gpu: string
    ram: string
    storage: string
    case: string
    psu: string
  }
  highlights: string[]
  power: number   // W
}

export const prebuiltSystems: PrebuiltSystem[] = [
  {
    id: 'gaming-starter',
    name: 'GOLA GAMING STARTER',
    subtitle: 'Perfect entry point for 1080p gaming',
    badge: 'GAMING',
    badgeColor: '#C8102E',
    price: 1890,
    specs: {
      cpu: 'Intel Core i3-10100F',
      gpu: 'NVIDIA GTX 1650 4GB',
      ram: '8GB DDR4 3200MHz',
      storage: '500GB NVMe SSD',
      case: 'Zalman Z9 Neo Plus',
      psu: 'Corsair CV450 450W',
    },
    highlights: ['60 FPS on popular titles', '1080p ready', 'Quiet operation'],
    power: 310,
  },
  {
    id: 'gaming-pro',
    name: 'GOLA GAMING PRO',
    subtitle: 'Dominate at 1440p with ultra settings',
    badge: 'GAMING',
    badgeColor: '#C8102E',
    price: 3290,
    specs: {
      cpu: 'Intel Core i5-12400F',
      gpu: 'NVIDIA RTX 3060 12GB',
      ram: '16GB DDR4 3600MHz',
      storage: '1TB Samsung 980 NVMe',
      case: 'Spirit of Gamer Deathmatch 7 RGB',
      psu: 'be quiet! System Power 650W',
    },
    highlights: ['Ray tracing capable', '1440p ultra', 'RGB aesthetics'],
    power: 450,
  },
  {
    id: 'hydro-ultra',
    name: 'GOLA HYDRO ULTRA',
    subtitle: 'Liquid-cooled powerhouse for creators & gamers',
    badge: 'HYDRO',
    badgeColor: '#1565C0',
    price: 4850,
    specs: {
      cpu: 'AMD Ryzen 5 5600X',
      gpu: 'AMD RX 6700 XT 12GB',
      ram: '32GB DDR4 3200MHz',
      storage: '1TB NVMe + 2TB HDD',
      case: 'Fractal Design Meshify C',
      psu: 'Seasonic Focus GX 750W',
    },
    highlights: ['Liquid AIO cooling', '4K gaming ready', 'Streaming optimized'],
    power: 550,
  },
  {
    id: 'office-pro',
    name: 'GOLA OFFICE PRO',
    subtitle: 'Silent productivity powerhouse for professionals',
    badge: 'OFFICE',
    badgeColor: '#2E7D32',
    price: 1290,
    specs: {
      cpu: 'Intel Core i3-10100F',
      gpu: 'Integrated UHD 630',
      ram: '8GB DDR4 3200MHz',
      storage: '500GB NVMe SSD',
      case: 'Zalman Z9 Neo Plus',
      psu: 'Corsair CV450 450W',
    },
    highlights: ['Silent operation', 'Energy efficient', '5-year warranty'],
    power: 120,
  },
]
