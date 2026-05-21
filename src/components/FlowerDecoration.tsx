import flowerImg from "../assets/flower.png";

type FlowerDecorationProps = {
  className?: string;
  flip?: boolean;
};

export function FlowerDecoration({
  className = "",
  flip = false,
}: FlowerDecorationProps) {
  return (
    <img
      src={flowerImg}
      alt=""
      aria-hidden="true"
      className={`page__flower ${className}`.trim()}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    />
  );
}
