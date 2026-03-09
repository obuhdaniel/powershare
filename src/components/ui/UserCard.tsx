import Image from 'next/image';

interface UserCardProps {
  image: string;
  name: string;
  role: string;
  benefit: string;
}

export default function UserCard({ image, name, role, benefit }: UserCardProps) {
  return (
    <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:rotate-1">
      <div className="relative h-72 w-full">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-leaf-100 text-leaf-700 px-3 py-1 rounded-full text-xs font-medium">
            {role}
          </span>
        </div>
        <p className="text-slate-600 text-sm">{benefit}</p>
      </div>
    </div>
  );
}
