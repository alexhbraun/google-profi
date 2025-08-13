import Image from "next/image";

export const Logo = () => (
    <a href="#home" className="flex items-center gap-2 text-xl font-bold text-foreground transition-colors hover:text-primary">
      <Image
        src="https://ik.imagekit.io/rgqefde41/ChatGPT%20Image%2013%20de%20ago.%20de%202025,%2010_13_53.png?updatedAt=1755094267891"
        alt="Google-Profi Logo"
        width={120}
        height={28}
        priority
        className="object-contain"
      />
    </a>
  );
