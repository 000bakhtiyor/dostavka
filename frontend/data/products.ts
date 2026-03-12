export type ProductItem = {
  name: string
  price: string
  unit: string
  badge?: string
  imageLabel: string
  imageClass: string
}

export type ProductCategory = {
  name: string
  description: string
  items: ProductItem[]
}

export const productCategories: ProductCategory[] = [
  {
    name: 'Oziq-ovqat',
    description: "Har kuni olinadigan asosiy mahsulotlar.",
    items: [
      { name: 'Un', price: '78 000 som', unit: '10 kg', badge: 'Ko‘p olinadi', imageLabel: 'UN', imageClass: 'product-thumb-wheat' },
      { name: 'Shakar', price: '18 500 som', unit: '1 kg', imageLabel: 'SH', imageClass: 'product-thumb-sugar' },
      { name: 'Guruch', price: '21 000 som', unit: '1 kg', imageLabel: 'GU', imageClass: 'product-thumb-rice' },
      { name: "Kungaboqar yog'i", price: '24 000 som', unit: '1 l', imageLabel: 'YO', imageClass: 'product-thumb-oil' }
    ]
  },
  {
    name: 'Ichimliklar',
    description: 'Sovuq va issiq ichimliklar assortimenti.',
    items: [
      { name: 'Ichimlik suvi', price: '3 500 som', unit: '1.5 l', imageLabel: 'SU', imageClass: 'product-thumb-water' },
      { name: 'Sharbat', price: '12 000 som', unit: '1 l', imageLabel: 'SH', imageClass: 'product-thumb-juice' },
      { name: 'Gazli ichimlik', price: '9 000 som', unit: '1 l', imageLabel: 'GA', imageClass: 'product-thumb-soda' },
      { name: 'Qora choy', price: '14 000 som', unit: '200 g', imageLabel: 'CH', imageClass: 'product-thumb-tea' }
    ]
  },
  {
    name: "Uy-ro'zg'or",
    description: 'Kundalik tozalik va ro‘zg‘or buyumlari.',
    items: [
      { name: 'Kir yuvish kukuni', price: '22 000 som', unit: '400 g', imageLabel: 'KY', imageClass: 'product-thumb-detergent' },
      { name: 'Sovun', price: '5 000 som', unit: '1 dona', imageLabel: 'SO', imageClass: 'product-thumb-soap' },
      { name: 'Salfetka', price: '8 000 som', unit: '1 o‘ram', imageLabel: 'SA', imageClass: 'product-thumb-napkin' },
      { name: 'Axlat paketi', price: '11 000 som', unit: '1 o‘ram', imageLabel: 'AP', imageClass: 'product-thumb-bag' }
    ]
  },
  {
    name: 'Tez talabdagi mahsulotlar',
    description: 'Dostavkada eng ko‘p so‘raladigan pozitsiyalar.',
    items: [
      { name: 'Non', price: '4 000 som', unit: '1 dona', badge: 'Tez yetkaziladi', imageLabel: 'NO', imageClass: 'product-thumb-bread' },
      { name: 'Tuxum', price: '17 000 som', unit: '10 dona', imageLabel: 'TU', imageClass: 'product-thumb-eggs' },
      { name: 'Sut', price: '11 000 som', unit: '1 l', imageLabel: 'ST', imageClass: 'product-thumb-milk' },
      { name: 'Kolbasa', price: '28 000 som', unit: '1 dona', imageLabel: 'KO', imageClass: 'product-thumb-sausage' }
    ]
  }
]
