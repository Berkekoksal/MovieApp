export const inputs = [
  {
    name: "title",
    label: "Başlık",
    type: "text",
  },
  {
    name: "description",
    label: "Açıklama",
    type: "text",
  },
  {
    name: "rating",
    label: "Puan",
    type: "number",
    min: 1,
    max: 10,
  },
  {
    name: "genre",
    label: "Tür",
    type: "text",
  },
  {
    name: "year",
    label: "Yıl",
    type: "number",
    min: 1800,
    max: new Date().getFullYear(),
  },
  {
    name: "director",
    label: "Yönetmen",
    type: "text",
  },
  {
    name: "duration",
    label: "Süre",
    type: "text",
  },
  {
    name: "language",
    label: "Dil",
    type: "text",
  },
  {
    name: "cast",
    label: "Oyuncular",
    type: "text",
  },
];
