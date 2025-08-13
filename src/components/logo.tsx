import Image from "next/image";

export const Logo = () => (
    <a href="#home" className="flex items-center gap-2 text-xl font-bold text-foreground transition-colors hover:text-primary">
      <Image
        src="https://ik.imagekit.io/rgqefde41/Header%20Photo.webp?updatedAt=1755106845499"
        alt="Google-Profi Logo"
        width={180}
        height={50}
        priority
        className="object-contain"
      />
    </a>
  );
