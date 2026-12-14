// Dati di contatto e social. Candidati a diventare un record "singleton" su DatoCMS.

export const site = {
  name: 'Angolo Fiorito',
  address: 'Via Paolo Vidau 22, Civitavecchia',
  /** Indirizzo e posizione per i dati strutturati (src/lib/structuredData.ts) */
  postalAddress: {
    streetAddress: 'Via Paolo Vidau 22',
    postalCode: '00053',
    addressLocality: 'Civitavecchia',
    addressRegion: 'RM',
    addressCountry: 'IT',
  },
  geo: { latitude: 42.0919562, longitude: 11.8117716 },
  mapsUrl: 'https://goo.gl/maps/xVVmehBLRK6ms2GU9',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2418.7877575657635!2d11.810095260329524!3d42.091926169355816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1328a4b1803175fb%3A0xb98d81aedc7cfbf7!2sB%26B%20Angolo%20Fiorito!5e0!3m2!1sit!2sit!4v1636887344099!5m2!1sit!2sit',
  phone: '+39 333 4156541',
  email: 'bnbangolofiorito@gmail.com',
  social: {
    facebook: 'https://www.facebook.com/BnBAngoloFiorito',
    airbnb: 'https://www.airbnb.it/rooms/1671707',
    tripadvisor:
      'https://www.tripadvisor.it/Hotel_Review-g194743-d7335435-Reviews-Bed_and_Breakfast_Angolo_Fiorito-Civitavecchia_Province_of_Rome_Lazio.html',
    booking: 'http://www.booking.com/Share-uB5a5e',
    whatsapp: 'https://wa.me/393334156541',
  },
};
