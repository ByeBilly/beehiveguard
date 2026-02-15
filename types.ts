
export interface ProductInfo {
  id: string;
  name: string;
  price: number;
  description: string;
  quantity: number;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export interface OrderFormData {
  fullName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
}
