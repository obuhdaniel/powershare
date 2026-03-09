import Image from 'next/image';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  image: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function FeatureCard({ image, icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative h-40 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="bg-leaf-50 p-2 rounded-lg">
            <Icon className="w-5 h-5 text-leaf-600" />
          </div>
          <h3 className="font-bold text-slate-900">{title}</h3>
        </div>
        <p className="text-slate-600 text-sm">{description}</p>
      </div>
    </div>
  );
}
