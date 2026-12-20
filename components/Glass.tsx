import { Image, Platform, StyleSheet, View } from 'react-native';
import { darkTheme, type Theme } from '../lib/theme';

// Keep text and plate graphics above the material on both platforms.
export function GlassReflection({ radius = 22 }: { radius?: number }) {
  if (Platform.OS !== 'android') return null;
  return (
    <View pointerEvents="none" style={[styles.clip, { borderRadius: radius }]}>
      <Image accessible={false} source={require('../assets/offer-glass.png')}
        fadeDuration={0} resizeMode="stretch" style={styles.reflection} />
    </View>
  );
}

const styles = StyleSheet.create({
  clip: { ...StyleSheet.absoluteFillObject, overflow: 'hidden' },
  reflection: { width: '100%', height: '100%' },
});

export function glassStyles(theme: Theme) {
  const dark = theme.background === darkTheme.background;
  const web = Platform.OS === 'web';
  const rim = dark ? '#e5ecff38' : '#ffffffea';
  const shine = dark ? '#f0f6ff80' : '#ffffff';
  const edge = dark ? '#a9bcff54' : '#a6b0d675';
  const shadow = dark ? '#02051e47' : '#34387822';
  const panel = {
    backgroundColor: dark ? '#22263cc9' : '#f8faffc9',
    borderWidth: 1, borderRadius: 22, borderColor: rim, borderTopColor: shine, borderBottomColor: edge,
    ...(web && {
      backgroundImage: 'radial-gradient(ellipse at 0% 0%, #e1eaff1f, transparent 56%), linear-gradient(132deg, #ffffff0e, transparent 47%, #a9bdff14)',
      backdropFilter: 'blur(22px) saturate(155%)',
      WebkitBackdropFilter: 'blur(22px) saturate(155%)',
      boxShadow: `inset 0 1px 2px #ffffff38, inset 0 -2px 6px #9ca9ed17, 0 12px 30px -12px ${shadow}`,
    }),
  };
  const control = {
    backgroundColor: dark ? '#d9e3ff12' : '#ffffff95',
    borderColor: dark ? '#e1e9ff35' : '#aeb9d874', borderWidth: 1, borderTopColor: shine,
    ...(web && {
      backgroundImage: 'linear-gradient(150deg, #ffffff12, transparent 65%)',
      boxShadow: `inset 0 1px 1px #ffffff16, 0 3px 7px -4px ${shadow}`,
    }),
  };
  const primary = {
    backgroundColor: '#5948c9', borderColor: '#9282f2', borderWidth: 1, borderTopColor: '#c4bbff',
    ...(web && {
      backgroundImage: 'linear-gradient(116deg, #7861dc, #5845c7 52%, #455eca)',
      boxShadow: 'inset 0 1px 2px #ffffff55, 0 5px 15px -6px #4334ad98',
    }),
  };
  return {
    panel, control, primary,
    modal: { ...panel, backgroundColor: dark ? '#24283df5' : '#f7f9fff5' },
    bar: { ...panel, backgroundColor: dark ? '#1e2339ed' : '#f8faffed' },
    inset: { ...control, backgroundColor: dark ? '#11162788' : '#ffffffba' },
    selected: { ...control, backgroundColor: dark ? '#b5c5ff20' : '#e5e9ffb5' },
  };
}
