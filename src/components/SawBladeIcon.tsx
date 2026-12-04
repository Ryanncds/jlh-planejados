import Image from "next/image";

interface SawBladeIconProps {
  className?: string;
  idPrefix?: string;
}

export function SawBladeIcon({
  className = "h-10 w-10",
  idPrefix: _idPrefix,
}: SawBladeIconProps) {
  void _idPrefix;
  return (
    <Image
      src="/images/saw-blade.svg"
      alt=""
      width={64}
      height={64}
      unoptimized
      aria-hidden="true"
      draggable={false}
      className={className}
      style={{ filter: "drop-shadow(0 0 10px rgba(197, 164, 126, 0.35))" }}
    />
  );
}
