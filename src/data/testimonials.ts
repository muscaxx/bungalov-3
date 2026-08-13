export interface Testimonial {
  name: string;
  city: string;
  rating: number;
  text: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Elif Kaya",
    city: "İstanbul",
    rating: 5,
    text: "Eşimle yıl dönümümüzü Premium 2'de kutladık, tam bir masal gibiydi. Özel havuz ve jakuzi beklentimizin çok üzerindeydi. Kesinlikle tekrar geleceğiz.",
    avatar: "https://i.pravatar.cc/150?img=32",
  },
  {
    name: "Mert Yılmaz",
    city: "Ankara",
    rating: 5,
    text: "Ailecek King Suit 4'te kaldık, çocuklar açık hava sinemasına bayıldı. Şömine sayesinde akşamları çok keyifliydi. Personel son derece ilgiliydi.",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Zeynep Demir",
    city: "Samsun",
    rating: 5,
    text: "Şehir içinden kaçmak için ideal bir yer. Standart 2'de kaldık, fiyatına göre inanılmaz konforluydu. Kahvaltı da çok lezzetliydi.",
    avatar: "https://i.pravatar.cc/150?img=45",
  },
  {
    name: "Can Öztürk",
    city: "Bursa",
    rating: 5,
    text: "Barbekü köşesinde arkadaşlarımla harika bir akşam geçirdik. Jakuzi ve havuzun temizliği takdire şayandı. Rezervasyon süreci de WhatsApp'tan çok kolaydı.",
    avatar: "https://i.pravatar.cc/150?img=51",
  },
  {
    name: "Aslı Şahin",
    city: "İzmir",
    rating: 5,
    text: "Premium 1'de tek başıma kaldım, tam ihtiyacım olan huzuru buldum. Doğayla iç içe, sessiz ve bakımlı bir tesis. Herkese tavsiye ederim.",
    avatar: "https://i.pravatar.cc/150?img=25",
  },
];
