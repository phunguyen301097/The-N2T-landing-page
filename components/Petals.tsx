// Hoa mai vàng rơi trong phần mở đầu. Vị trí cố định để HTML render ở server luôn giống nhau.
export function Petals({ count = 14 }: { count?: number }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <img
          key={i}
          src="/images/cophong/hoa-mai.webp"
          alt=""
          width={22}
          height={21}
          className="petal"
          style={{
            left: `${(i * 37) % 100}%`,
            animationDuration: `${9 + ((i * 7) % 8)}s`,
            animationDelay: `${-(i * 1.3).toFixed(1)}s`,
          }}
        />
      ))}
    </div>
  );
}
