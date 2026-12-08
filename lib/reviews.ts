export interface Review {
  author: string;
  text: string;
}

// Recenzije sa Google profila (prevod na srpski sa Google prevoda).
export const REVIEWS: Review[] = [
  {
    author: "Tamara P.",
    text: "Moj omiljeni doktor, kojem već godinama poveravam brigu o svojim zubima. Ne bih je menjala ni za koga. Uvek je nasmejana i pažljiva, a što je najvažnije, odlična je u svom poslu. Sve preporuke od srca!",
  },
  {
    author: "Teodora S.",
    text: "Strpljiva, nežna, ljubazna, profesionalna! Sve preporuke za Dunju 😊",
  },
  {
    author: "Goran L.",
    text: "Veoma sam zadovoljan uslugom, veoma profesionalan, nežan i prijatan doktor... Toplo preporučujem!!!!!",
  },
];
