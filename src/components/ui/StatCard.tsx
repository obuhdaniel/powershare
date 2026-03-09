import Image from 'next/image';

interface StatCardProps {
  image: string;
  stat: string;
  description: string;
}

export default function StatCard({ image, stat, description }: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={description}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-6 text-center">
        <p className="text-4xl md:text-5xl font-bold text-leaf-600 mb-2">{stat}</p>
        <p className="text-slate-600 text-sm md:text-base">{description}</p>
      </div>
    </div>
  );
}
