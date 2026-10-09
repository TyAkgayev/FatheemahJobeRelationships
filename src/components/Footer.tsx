import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, type Href } from 'expo-router';
import { colors, fonts, MAX_WIDTH, useBreakpoint } from '@/theme';
import { contact } from '@/content';
import { openHref } from './Button';
import { SocialIcon, type SocialIconName } from './SocialIcons';

const ACCOUNTS: { icon: SocialIconName; label: string; value: string; href: string }[] = [
  { icon: 'instagram', label: 'Instagram', value: `@${contact.instagramHandle}`, href: contact.instagramHref },
  { icon: 'youtube', label: 'YouTube', value: contact.youtubeName, href: contact.youtubeHref },
  { icon: 'email', label: 'Email', value: contact.email, href: contact.emailHref },
  { icon: 'phone', label: 'Call', value: `Call ${contact.phoneDisplay}`, href: contact.phoneHref },
  { icon: 'text', label: 'Text', value: `Text ${contact.phoneDisplay}`, href: contact.smsHref },
];

const NAV: { label: string; href: Href }[] = [
  { label: 'Home', href: '/' },
  { label: 'About Me', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];

/** Round icon buttons for every account. */
function SocialRow({ center }: { center?: boolean }) {
  return (
    <View style={[styles.socialRow, center && { justifyContent: 'center' }]}>
      {ACCOUNTS.map((a) => (
        <Pressable
          key={a.label}
          accessibilityRole="link"
          accessibilityLabel={`${a.label}: ${a.value}`}
          onPress={() => openHref(a.href)}
          style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [
            styles.socialBtn,
            (pressed || hovered) && styles.socialBtnActive,
          ]}
        >
          {({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => (
            <SocialIcon name={a.icon} color={pressed || hovered ? colors.indigo : colors.white} />
          )}
        </Pressable>
      ))}
    </View>
  );
}

export function Footer() {
  const { isPhone } = useBreakpoint();
  const center = isPhone ? ({ textAlign: 'center' } as const) : null;

  return (
    <View style={styles.footer}>
      <View style={[styles.inner, { flexDirection: isPhone ? 'column' : 'row' }, isPhone && { alignItems: 'center' }]}>
        {/* Brand + social icons */}
        <View style={[{ flex: isPhone ? undefined : 1.2, gap: 6 }, isPhone && { alignItems: 'center' }]}>
          <Text style={[styles.brand, center]}>
            24/7 <Text style={styles.script}>Relations</Text>
          </Text>
          <Text style={[styles.muted, center]}>Mrs. Fateemah Jobe · The Relationship Builder</Text>
          <Text style={[styles.muted, center]}>Telehealth therapy for individuals, couples & families.</Text>
          <SocialRow center={isPhone} />
        </View>

        {/* Site links */}
        <View style={[{ flex: isPhone ? undefined : 0.8, gap: 8 }, isPhone && { alignItems: 'center' }]}>
          <Text style={[styles.heading, center]}>Explore</Text>
          <View style={isPhone ? styles.navInline : { gap: 8 }}>
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} style={styles.link}>
                {n.label}
              </Link>
            ))}
          </View>
        </View>

        {/* Every account, spelled out */}
        <View style={[{ flex: isPhone ? undefined : 1.4, gap: 10 }, isPhone && { alignItems: 'center' }]}>
          <Text style={[styles.heading, center]}>Connect</Text>
          {ACCOUNTS.map((a) => (
            <Pressable key={a.label} accessibilityRole="link" onPress={() => openHref(a.href)} style={styles.accountRow}>
              <SocialIcon name={a.icon} size={18} color={colors.marigold} />
              <Text style={styles.link}>{a.value}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.bottom}>
        <Text style={styles.fine}>
          If you are in crisis or thinking about harming yourself, call or text 988 (Suicide & Crisis Lifeline) or dial 911.
        </Text>
        <Text style={styles.fine}>© {new Date().getFullYear()} 24/7 Relations. All rights reserved.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { backgroundColor: colors.indigo },
  inner: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 44, gap: 36 },
  brand: { fontFamily: fonts.black, color: colors.white, fontSize: 20 },
  script: { fontFamily: fonts.script, color: colors.marigold, fontSize: 32 },
  heading: { fontFamily: fonts.bold, color: colors.marigold, fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4 },
  link: { fontFamily: fonts.medium, color: colors.white, fontSize: 15, lineHeight: 22 },
  muted: { fontFamily: fonts.regular, color: 'rgba(255,255,255,0.75)', fontSize: 14, lineHeight: 21 },
  navInline: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: 22, rowGap: 8 },
  socialRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14 },
  socialBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialBtnActive: { backgroundColor: colors.marigold, borderColor: colors.marigold },
  accountRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bottom: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 18,
    paddingHorizontal: 20,
    gap: 6,
    alignItems: 'center',
  },
  fine: { fontFamily: fonts.regular, color: 'rgba(255,255,255,0.65)', fontSize: 12, textAlign: 'center', lineHeight: 18 },
});
