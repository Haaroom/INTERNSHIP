import { useMousePosition } from '../../hooks/useMousePosition';

export default function MouseGlow() {
  const { x, y } = useMousePosition();

  return (
    <div
      className="fixed pointer-events-none"
      style={{
        left: x - 200,
        top: y - 200,
        width: 400,
        height: 400,
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        zIndex: 2,
        transition: 'left 0.1s ease-out, top 0.1s ease-out',
      }}
    />
  );
}
