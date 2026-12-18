import { redirect } from 'next/navigation';

// La raíz no tiene pantalla propia: entra a Inicio, que redirige a Acceso sin sesión (F0-15).
export default function RootPage(): never {
  redirect('/home');
}
