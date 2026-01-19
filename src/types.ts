export interface FAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: string | number;
  nombre: string;
  precio: number;
  imagen_url: string;
  descripcion: string;
  faqs: FAQ[];
}
