import { Link } from 'wouter';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="bg-gray-50 border-b border-gray-200 py-3">
      <div className="container">
        <ol className="flex items-center gap-2 text-sm">
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              {item.href ? (
                <Link href={item.href} className="text-[#5b9bd5] hover:text-[#3d7ab8] transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-gray-600">{item.label}</span>
              )}
              {index < items.length - 1 && (
                <ChevronRight size={16} className="text-gray-400" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
