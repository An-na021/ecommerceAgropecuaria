const street = "Rua Augusto Wunderwald, 2400";
const locality = "Centenário, São Bento do Sul - SC";
const destination = encodeURIComponent(`Agropecuária Centenário, ${street}, ${locality}, Brasil`);

export const storeLocation = {
  street,
  locality,
  phone: "(47) 3626-2769",
  phoneUrl: "tel:+554736262769",
  openingHours: "Segunda a sexta, 8h às 18h30",
  saturdayHours: "Sábado, 8h às 12h",
  mapsUrl: "https://maps.app.goo.gl/sdzR6sewk61WJrpJ9",
  mapEmbedUrl: `https://maps.google.com/maps?q=${destination}&z=16&output=embed`,
};
