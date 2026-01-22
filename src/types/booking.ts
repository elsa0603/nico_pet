export interface Booking {
  id?: string;
  c_name: string;
  phone: string;
  pet_type: '貓' | '狗';
  pet_name: string;
  time: string;
  status: 'yes' | 'no';
  msg?: string;
}

export interface BookingFormData {
  c_name: string;
  phone: string;
  pet_type: '貓' | '狗';
  pet_name: string;
  time: string;
  msg: string;
}
