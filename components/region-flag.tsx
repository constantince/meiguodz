import type { AddressRegion } from "@/lib/address-data";
import {
  getFlagCdnRasterSources,
  type FlagCdnHeight,
} from "@/lib/flagcdn";
import { cn } from "@/lib/utils";

type RegionFlagProps = {
  region: AddressRegion;
  /** FlagCDN 按高度档位，如 h20 */
  height?: FlagCdnHeight;
  className?: string;
  /** 装饰性图标传空字符串；需读屏说明时传入地区名 */
  alt?: string;
};

export const RegionFlag = ({
  region,
  height = 20,
  className,
  alt = "",
}: RegionFlagProps) => {
  const { src, srcSet } = getFlagCdnRasterSources(region, height);

  return (
    // FlagCDN 为外链栅格图，Next Image 无必要优化
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet}
      alt={alt}
      width={Math.round((height * 4) / 3)}
      height={height}
      className={cn(
        "inline-block w-auto max-w-none shrink-0 rounded-[2px] border border-border/60 object-cover shadow-sm",
        height <= 20 && "h-4",
        height > 20 && height <= 24 && "h-6",
        height > 24 && height <= 40 && "h-7 sm:h-8",
        height > 40 && "h-10",
        className
      )}
      loading="lazy"
      decoding="async"
    />
  );
};