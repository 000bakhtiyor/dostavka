export type NewsItem = {
  title: string
  summary: string
  dateLabel: string
  badge: string
}

export const newsItems: NewsItem[] = [
  {
    title: "Ammamning pishiriqlari dostavkamizga qo'shildi",
    summary:
      "Endi uy sharoitida tayyorlangan pishiriqlarni ham dostavka orqali buyurtma qilish mumkin. Kundalik choyga mos yangi assortiment qo'shildi.",
    dateLabel: 'Bugungi yangilik',
    badge: 'Yangi hamkor'
  },
  {
    title: "Sherali akaning go'sht do'koni ham qo'shildi",
    summary:
      "Yangi go'sht mahsulotlari va ishonchli mahalliy savdo nuqtasi endi bizning dostavka tizimimiz orqali mijozlarga yetkaziladi.",
    dateLabel: 'Bugungi yangilik',
    badge: 'Assortiment kengaydi'
  }
]
