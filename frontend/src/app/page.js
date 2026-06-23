// Home page — redirects to login
// Users who are logged in will be redirected to /dashboard by the (app) layout
import { redirect } from 'next/navigation';

export default function HomePage() {
  redirect('/login');
}
