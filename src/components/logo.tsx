import Image from "next/image";

export const Logo = () => (
    <a href="#home" className="flex items-center gap-2 text-xl font-bold text-foreground transition-colors hover:text-primary">
      <Image
        src="https://ik.imagekit.io/rgqefde41/Design%20sem%20nome.png?updatedAt=1755102987558"
        alt="Google-Profi Logo"
        width={72}
        height={72}
        priority
        className="object-contain"
      />
    </a>
  );
