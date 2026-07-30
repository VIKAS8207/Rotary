// src/app/rules/page.tsx
import { Rules } from '@/components/layout/Rules';

export default function RulesPage() {
  return (
    <main className="min-h-screen bg-[#FFF9F2] pt-20">
      {/* The pt-20 ensures the content isn't hidden behind your fixed Navbar */}
      <Rules />
    </main>
  );
}