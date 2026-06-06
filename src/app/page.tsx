import { redirect } from 'next/navigation';

export default function Home() {
  // The demo centers on the laptops catalog, so land visitors there directly.
  redirect('/laptops');
}
