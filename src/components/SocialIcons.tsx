import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type SocialIconName = 'instagram' | 'youtube' | 'email' | 'phone' | 'text';

/** Simple line icons on a 24×24 grid, drawn in a single color. */
export function SocialIcon({ name, size = 22, color }: { name: SocialIconName; size?: number; color: string }) {
  const stroke = { stroke: color, strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === 'instagram' && (
        <>
          <Rect x="3" y="3" width="18" height="18" rx="5" {...stroke} />
          <Circle cx="12" cy="12" r="4.2" {...stroke} />
          <Circle cx="17.3" cy="6.7" r="1.1" fill={color} />
        </>
      )}
      {name === 'youtube' && (
        <>
          <Rect x="2.5" y="5.5" width="19" height="13" rx="4" {...stroke} />
          <Path d="M10 9.2v5.6l4.8-2.8z" fill={color} />
        </>
      )}
      {name === 'email' && (
        <>
          <Rect x="3" y="5" width="18" height="14" rx="2.5" {...stroke} />
          <Path d="M3.5 6.5l8.5 6.5 8.5-6.5" {...stroke} />
        </>
      )}
      {name === 'phone' && (
        <Path
          d="M21 16.4v2.8a1.9 1.9 0 0 1-2.1 1.9 18.8 18.8 0 0 1-8.2-2.9 18.5 18.5 0 0 1-5.7-5.7A18.8 18.8 0 0 1 2.1 4.2 1.9 1.9 0 0 1 4 2.1h2.8a1.9 1.9 0 0 1 1.9 1.6c.1.9.4 1.8.7 2.7a1.9 1.9 0 0 1-.4 2L7.8 9.6a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.4c.9.3 1.8.6 2.7.7a1.9 1.9 0 0 1 1.6 2z"
          {...stroke}
        />
      )}
      {name === 'text' && (
        <Path
          d="M20.5 11.6a8.1 8.1 0 0 1-11.8 7.2L3.5 20.5l1.7-5A8.1 8.1 0 1 1 20.5 11.6z"
          {...stroke}
        />
      )}
    </Svg>
  );
}
