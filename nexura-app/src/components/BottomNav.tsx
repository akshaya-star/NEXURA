'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Map, Code, Mic, User } from 'lucide-react';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/roadmap', icon: Map, label: 'Roadmap' },
  { href: '/practice', icon: Code, label: 'Practice' },
  { href: '/interview', icon: Mic, label: 'Interview' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-14 flex items-center justify-around bg-[var(--color-surface-1)] border-t border-[var(--color-border)] safe-area-inset-bottom z-50">
      {navItems.map(({ href, icon: Icon, label }) => {
        const isActive = pathname === href || pathname.startsWith(href + '/');
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center gap-1 py-2 px-4 rounded-2xl transition-colors ${
              isActive
                ? 'bg-[rgba(26,86,219,0.15)] text-[var(--color-brand-blue)]'
                : 'text-[var(--color-text-disabled)] hover:text-[var(--color-text-secondary)]'
            }`}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
