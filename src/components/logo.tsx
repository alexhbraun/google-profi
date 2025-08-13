import Image from "next/image";

export const Logo = () => (
    <a href="#home" className="flex items-center gap-2 text-xl font-bold text-foreground transition-colors hover:text-primary">
      <Image
        src="https://ik.imagekit.io/rgqefde41/Google%20Profi?updatedAt=1755102529396"
        alt="Google-Profi Logo"
        width={120}
        height={28}
        priority
        className="object-contain"
      />
    </a>
  );
