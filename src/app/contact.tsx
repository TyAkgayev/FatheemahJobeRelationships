import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, useBreakpoint } from '@/theme';
import { contact } from '@/content';
import { Button, ButtonRow, openHref } from '@/components/Button';
import { Body, Eyebrow, H1, Page, PhoneCentered, Section } from '@/components/Layout';

const METHODS = [
  { label: 'Call', value: contact.phoneDisplay, href: contact.phoneHref },
  { label: 'Text', value: contact.phoneDisplay, href: contact.smsHref },
  { label: 'Email', value: contact.email, href: contact.emailHref },
  { label: 'Instagram', value: `@${contact.instagramHandle}`, href: contact.instagramHref },
  { label: 'YouTube', value: contact.youtubeName, href: contact.youtubeHref },
];

export default function Contact() {
  const { isPhone } = useBreakpoint();

  return (
    <Page>
      <Section background={colors.blush}>
        <PhoneCentered style={{ maxWidth: 760, gap: 16 }}>
          <Eyebrow>Contact</Eyebrow>
          <H1>Let&apos;s get to work.</H1>
          <Body>
            Have you ever had a therapist available 24/7? Call or text me at {contact.phoneDisplay} to get
            started, or reach out any way that feels comfortable.
          </Body>
          <ButtonRow style={{ marginTop: 8 }}>
            <Button label={`Call ${contact.phoneDisplay}`} href={contact.phoneHref} size="lg" />
            <Button label={`Text ${contact.phoneDisplay}`} href={contact.smsHref} variant="outline" size="lg" />
          </ButtonRow>
        </PhoneCentered>
      </Section>

      <Section>
        <View style={[styles.grid, isPhone ? { flexDirection: 'column' } : { flexDirection: 'row', flexWrap: 'wrap' }]}>
          {METHODS.map((m) => (
            <Pressable
              key={m.label}
              accessibilityRole="link"
              onPress={() => openHref(m.href)}
              style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [
                styles.card,
                isPhone ? { alignItems: 'center' } : { width: '31.5%' },
                (pressed || hovered) && { borderColor: colors.magenta },
              ]}
            >
              <Text style={styles.cardLabel}>{m.label}</Text>
              <Text style={[styles.cardValue, isPhone && { fontSize: 15, textAlign: 'center' }]}>{m.value}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.note, isPhone && { textAlign: 'center' }]}>
          Telehealth sessions for individuals, couples, and families. If you are in crisis, call or text 988 or
          dial 911.
        </Text>
      </Section>
    </Page>
  );
}

const styles = StyleSheet.create({
  grid: { gap: 16 },
  card: {
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 22,
    gap: 6,
    borderWidth: 2,
    borderColor: colors.line,
  },
  cardLabel: { fontFamily: fonts.bold, color: colors.terracotta, fontSize: 13, letterSpacing: 2, textTransform: 'uppercase' },
  cardValue: { fontFamily: fonts.bold, color: colors.indigo, fontSize: 18 },
  note: { fontFamily: fonts.regular, color: colors.indigoSoft, fontSize: 14, marginTop: 28, lineHeight: 21 },
});
