/**
 * Mock Data for SourceCentral MVP
 * This file contains realistic sample data for products, suppliers, and tariff information
 * Replace with live API data once backend is ready
 */

export const mockProducts = [
  {
    id: '1',
    hs_code: '6205.20.00',
    product_name: 'Cotton Shirts',
    raw_materials: ['Cotton Yarn', 'Buttons', 'Thread', 'Dyes'],
    market_cap_billion: 23.5,
    top_exporter: 'Vietnam',
    top_importer: 'USA',
    tariff_from_india: 12.5,
    tariff_from_china: 25.0,
  },
  {
    id: '2',
    hs_code: '6104.62.20',
    product_name: 'Denim Jeans',
    raw_materials: ['Denim Fabric', 'Zippers', 'Rivets', 'Thread'],
    market_cap_billion: 56.8,
    top_exporter: 'China',
    top_importer: 'USA',
    tariff_from_india: 14.0,
    tariff_from_china: 28.5,
  },
  {
    id: '3',
    hs_code: '7007.19.90',
    product_name: 'Ceramic Tiles',
    raw_materials: ['Clay', 'Silica', 'Feldspar', 'Glazes'],
    market_cap_billion: 34.2,
    top_exporter: 'China',
    top_importer: 'USA',
    tariff_from_india: 8.5,
    tariff_from_china: 18.0,
  },
  {
    id: '4',
    hs_code: '8704.31.00',
    product_name: 'Auto Parts (Gears)',
    raw_materials: ['Steel', 'Iron', 'Precision Tools'],
    market_cap_billion: 78.3,
    top_exporter: 'Germany',
    top_importer: 'USA',
    tariff_from_india: 5.0,
    tariff_from_china: 22.0,
  },
  {
    id: '5',
    hs_code: '6203.42.40',
    product_name: 'Men\'s Trousers',
    raw_materials: ['Cotton-Polyester Blend', 'Zippers', 'Buttons'],
    market_cap_billion: 18.5,
    top_exporter: 'Bangladesh',
    top_importer: 'USA',
    tariff_from_india: 11.0,
    tariff_from_china: 26.0,
  },
  {
    id: '6',
    hs_code: '6404.11.40',
    product_name: 'Leather Shoes',
    raw_materials: ['Leather', 'Rubber', 'Stitching Thread', 'Adhesives'],
    market_cap_billion: 41.2,
    top_exporter: 'Vietnam',
    top_importer: 'USA',
    tariff_from_india: 15.5,
    tariff_from_china: 30.0,
  },
  {
    id: '7',
    hs_code: '6802.21.00',
    product_name: 'Granite Slabs',
    raw_materials: ['Granite Stone', 'Cutting Equipment'],
    market_cap_billion: 12.3,
    top_exporter: 'India',
    top_importer: 'USA',
    tariff_from_india: 2.0,
    tariff_from_china: 15.0,
  },
  {
    id: '8',
    hs_code: '7326.90.99',
    product_name: 'Metal Fasteners',
    raw_materials: ['Steel Wire', 'Zinc', 'Electroplating Chemicals'],
    market_cap_billion: 28.4,
    top_exporter: 'China',
    top_importer: 'USA',
    tariff_from_india: 6.5,
    tariff_from_china: 20.0,
  },
  {
    id: '9',
    hs_code: '5208.21.00',
    product_name: 'Cotton Fabric',
    raw_materials: ['Raw Cotton', 'Dyes', 'Chemicals'],
    market_cap_billion: 45.6,
    top_exporter: 'India',
    top_importer: 'USA',
    tariff_from_india: 7.5,
    tariff_from_china: 19.0,
  },
  {
    id: '10',
    hs_code: '6909.11.20',
    product_name: 'Ceramic Insulators',
    raw_materials: ['Porcelain', 'Glazes', 'Special Clays'],
    market_cap_billion: 8.7,
    top_exporter: 'China',
    top_importer: 'USA',
    tariff_from_india: 10.0,
    tariff_from_china: 21.5,
  },
]

export const mockSuppliers = [
  {
    id: '1',
    business_name: 'Rajesh Textiles Ltd',
    location: 'Tiruppur, Tamil Nadu',
    verified: true,
    products_dealt: ['Cotton Shirts', 'Denim Jeans', 'Cotton Fabric'],
    rating: 4.7,
    employees: '50-100',
    certifications: ['GOTS', 'OEKO-TEX'],
  },
  {
    id: '2',
    business_name: 'Green Valley Ceramics',
    location: 'Morbi, Gujarat',
    verified: true,
    products_dealt: ['Ceramic Tiles', 'Ceramic Insulators'],
    rating: 4.5,
    employees: '100-200',
    certifications: ['ISO 9001', 'CE Mark'],
  },
  {
    id: '3',
    business_name: 'Sharma Auto Components',
    location: 'Faridabad, Haryana',
    verified: true,
    products_dealt: ['Auto Parts (Gears)', 'Metal Fasteners'],
    rating: 4.6,
    employees: '200-500',
    certifications: ['ISO/TS 16949', 'IATF'],
  },
  {
    id: '4',
    business_name: 'Luxury Leather Works',
    location: 'Chennai, Tamil Nadu',
    verified: true,
    products_dealt: ['Leather Shoes', 'Leather Goods'],
    rating: 4.4,
    employees: '30-50',
    certifications: ['Leather Working Group Gold'],
  },
  {
    id: '5',
    business_name: 'Mumbai Stone Exports',
    location: 'Mumbai, Maharashtra',
    verified: true,
    products_dealt: ['Granite Slabs'],
    rating: 4.3,
    employees: '50-100',
    certifications: ['ISO 14001'],
  },
  {
    id: '6',
    business_name: 'Punjab Fashion Hub',
    location: 'Ludhiana, Punjab',
    verified: false,
    products_dealt: ['Men\'s Trousers', 'Cotton Shirts'],
    rating: 4.1,
    employees: '20-50',
    certifications: ['ISO 9001'],
  },
  {
    id: '7',
    business_name: 'Hyderabad Tech Industries',
    location: 'Hyderabad, Telangana',
    verified: true,
    products_dealt: ['Auto Parts (Gears)'],
    rating: 4.8,
    employees: '100-200',
    certifications: ['ISO/TS 16949', 'IATF 16949'],
  },
  {
    id: '8',
    business_name: 'Delhi Fastener Corp',
    location: 'Delhi',
    verified: true,
    products_dealt: ['Metal Fasteners'],
    rating: 4.2,
    employees: '50-100',
    certifications: ['ISO 9001', 'ISO 14001'],
  },
  {
    id: '9',
    business_name: 'Bangalore Textile Mills',
    location: 'Bangalore, Karnataka',
    verified: true,
    products_dealt: ['Cotton Fabric', 'Cotton Shirts'],
    rating: 4.6,
    employees: '200-500',
    certifications: ['GOTS', 'ISO 9001'],
  },
  {
    id: '10',
    business_name: 'Ahmedabad Ceramics Co',
    location: 'Ahmedabad, Gujarat',
    verified: true,
    products_dealt: ['Ceramic Tiles', 'Ceramic Insulators'],
    rating: 4.4,
    employees: '100-200',
    certifications: ['ISO 9001', 'CE Mark'],
  },
  {
    id: '11',
    business_name: 'Jaipur Garment Exports',
    location: 'Jaipur, Rajasthan',
    verified: false,
    products_dealt: ['Denim Jeans', 'Men\'s Trousers'],
    rating: 3.9,
    employees: '50-100',
    certifications: [],
  },
  {
    id: '12',
    business_name: 'Kolkata Fashion Factory',
    location: 'Kolkata, West Bengal',
    verified: true,
    products_dealt: ['Cotton Shirts', 'Men\'s Trousers'],
    rating: 4.3,
    employees: '100-200',
    certifications: ['ISO 9001'],
  },
  {
    id: '13',
    business_name: 'Pune Engineering Solutions',
    location: 'Pune, Maharashtra',
    verified: true,
    products_dealt: ['Auto Parts (Gears)', 'Metal Fasteners'],
    rating: 4.7,
    employees: '150-300',
    certifications: ['ISO/TS 16949', 'ISO 9001'],
  },
  {
    id: '14',
    business_name: 'Indore Leather Industries',
    location: 'Indore, Madhya Pradesh',
    verified: true,
    products_dealt: ['Leather Shoes'],
    rating: 4.5,
    employees: '50-100',
    certifications: ['Leather Working Group Silver'],
  },
  {
    id: '15',
    business_name: 'Surat Fabric House',
    location: 'Surat, Gujarat',
    verified: true,
    products_dealt: ['Cotton Fabric', 'Denim Jeans'],
    rating: 4.6,
    employees: '200-500',
    certifications: ['ISO 9001', 'GOTS'],
  },
  {
    id: '16',
    business_name: 'Vadodara Stone Works',
    location: 'Vadodara, Gujarat',
    verified: true,
    products_dealt: ['Granite Slabs'],
    rating: 4.2,
    employees: '50-100',
    certifications: ['ISO 14001', 'ISO 9001'],
  },
  {
    id: '17',
    business_name: 'Coimbatore Engineering',
    location: 'Coimbatore, Tamil Nadu',
    verified: true,
    products_dealt: ['Auto Parts (Gears)', 'Metal Fasteners'],
    rating: 4.4,
    employees: '100-200',
    certifications: ['ISO/TS 16949'],
  },
  {
    id: '18',
    business_name: 'Ernakulam Export Group',
    location: 'Kochi, Kerala',
    verified: false,
    products_dealt: ['Leather Shoes', 'Cotton Fabric'],
    rating: 3.8,
    employees: '30-50',
    certifications: [],
  },
  {
    id: '19',
    business_name: 'Vishakapatnam Industries',
    location: 'Visakhapatnam, Andhra Pradesh',
    verified: true,
    products_dealt: ['Ceramic Tiles', 'Metal Fasteners'],
    rating: 4.3,
    employees: '100-200',
    certifications: ['ISO 9001'],
  },
  {
    id: '20',
    business_name: 'Chandigarh Apparel Corp',
    location: 'Chandigarh',
    verified: true,
    products_dealt: ['Denim Jeans', 'Cotton Shirts'],
    rating: 4.5,
    employees: '150-300',
    certifications: ['ISO 9001', 'GOTS'],
  },
]

/**
 * Helper function to find suppliers by product keyword
 */
export function findSuppliersByProduct(productKeyword: string) {
  const keyword = productKeyword.toLowerCase()
  return mockSuppliers.filter(supplier =>
    supplier.products_dealt.some(product =>
      product.toLowerCase().includes(keyword)
    )
  )
}

/**
 * Helper function to find product by name or HS code
 */
export function findProductByName(name: string) {
  const searchTerm = name.toLowerCase()
  return mockProducts.find(
    product =>
      product.product_name.toLowerCase().includes(searchTerm) ||
      product.hs_code.includes(searchTerm)
  )
}

/**
 * Helper function to get all products
 */
export function getAllProducts() {
  return mockProducts
}

/**
 * Helper function to get all suppliers
 */
export function getAllSuppliers() {
  return mockSuppliers
}
